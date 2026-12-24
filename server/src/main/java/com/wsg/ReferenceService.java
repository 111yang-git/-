package com.wsg;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

// 参考克隆（M4）：服务端抓取参考网页 → 抽取配色/字体/板块/动效等设计特征 → 生成「只借鉴风格」的提示词
@Service
public class ReferenceService {

    @Value("${wsg.ai.mock}")
    private String mock;

    private final HttpClient http = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .followRedirects(HttpClient.Redirect.NORMAL)
            .build();

    // 单页抓取上限，避免超大页面拖慢分析与占用内存
    private static final int MAX_BYTES = 1_500_000;
    private static final String UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
            + "(KHTML, like Gecko) Chrome/120.0 Safari/537.36 WSG-Reference/1.0";

    private static final Pattern P_TITLE = Pattern.compile("<title[^>]*>(.*?)</title>", Pattern.CASE_INSENSITIVE | Pattern.DOTALL);
    private static final Pattern P_HEADING = Pattern.compile("<h([12])[^>]*>(.*?)</h\\1>", Pattern.CASE_INSENSITIVE | Pattern.DOTALL);
    private static final Pattern P_STYLE = Pattern.compile("<style[^>]*>(.*?)</style>", Pattern.CASE_INSENSITIVE | Pattern.DOTALL);
    private static final Pattern P_INLINE_STYLE = Pattern.compile("style\\s*=\\s*[\"']([^\"']*)[\"']", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_TAGS = Pattern.compile("<[^>]+>");
    private static final Pattern P_HEX = Pattern.compile("#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b");
    private static final Pattern P_RGB = Pattern.compile("rgba?\\(\\s*(\\d{1,3})[\\s,]+(\\d{1,3})[\\s,]+(\\d{1,3})", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_BG = Pattern.compile("background(?:-color)?\\s*:\\s*([^;}{}\"']+)", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_FG = Pattern.compile("(?<![\\w-])color\\s*:\\s*([^;}{}\"']+)", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_FONT = Pattern.compile("font-family\\s*:\\s*([^;}{}\"']+)", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_RADIUS = Pattern.compile("border-radius\\s*:\\s*([^;}{}\"']+)", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_SECTION = Pattern.compile("<(?:section|article|aside)\\b", Pattern.CASE_INSENSITIVE);
    private static final Pattern P_NAV = Pattern.compile("<nav\\b", Pattern.CASE_INSENSITIVE);

    // ---------- 对外入口 ----------
    public Map<String, Object> analyze(Map<String, Object> body) {
        URI uri = validate(str(body.get("url")));
        String url = uri.toString();
        String host = uri.getHost().toLowerCase(Locale.ROOT);
        boolean mockOn = mockOn();

        String html;
        try {
            html = mockOn ? MOCK_HTML : fetch(uri);
        } catch (Exception e) {
            // 抓取失败降级：前端提示可仅用文字描述继续生成
            Map<String, Object> fail = new LinkedHashMap<>();
            fail.put("ok", false);
            fail.put("degraded", true);
            fail.put("url", url);
            fail.put("host", host);
            fail.put("reason", friendlyError(e));
            fail.put("features", Map.of());
            fail.put("summary", "");
            fail.put("prompt", "");
            fail.put("mock", mockOn);
            return fail;
        }

        Map<String, Object> features = extract(html, host);
        String summary = summary(features);
        String prompt = buildPrompt(features, body);

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("ok", true);
        res.put("degraded", false);
        res.put("url", url);
        res.put("host", host);
        res.put("title", features.get("title"));
        res.put("features", features);
        res.put("summary", summary);
        res.put("prompt", prompt);
        res.put("mock", mockOn);
        return res;
    }

    // ---------- 地址校验（仅 http/https，拒绝内网与本机，规避 SSRF） ----------
    private URI validate(String raw) {
        String s = raw == null ? "" : raw.trim();
        if (s.isEmpty()) throw new IllegalArgumentException("请填写参考网页地址");
        if (s.length() > 512) throw new IllegalArgumentException("参考网页地址过长");
        if (!s.matches("(?i)^https?://.*")) {
            if (s.matches("(?i)^[a-z][a-z0-9+.\\-]*://.*")) throw new IllegalArgumentException("只支持 http/https 链接");
            s = "https://" + s;
        }
        URI uri;
        try {
            uri = URI.create(s);
        } catch (Exception e) {
            throw new IllegalArgumentException("参考网页地址格式不正确");
        }
        String scheme = uri.getScheme();
        String host = uri.getHost();
        if (scheme == null || host == null || host.isBlank()) throw new IllegalArgumentException("参考网页地址格式不正确");
        if (!"http".equalsIgnoreCase(scheme) && !"https".equalsIgnoreCase(scheme)) {
            throw new IllegalArgumentException("只支持 http/https 链接");
        }
        if (isInternal(host)) throw new IllegalArgumentException("不支持抓取内网或本机地址");
        return uri;
    }

    private static boolean isInternal(String host) {
        String h = host.toLowerCase(Locale.ROOT);
        if ("localhost".equals(h) || h.endsWith(".local") || h.endsWith(".internal")) return true;
        if (h.startsWith("[")) h = h.substring(1, h.length() - 1);
        if (h.contains(":")) {
            return "::1".equals(h) || h.startsWith("fc") || h.startsWith("fd") || h.startsWith("fe80");
        }
        String[] p = h.split("\\.");
        if (p.length != 4) return h.chars().allMatch(Character::isDigit); // 纯数字主机名一律拒绝
        try {
            int a = Integer.parseInt(p[0]);
            int b = Integer.parseInt(p[1]);
            return a == 0 || a == 10 || a == 127 || (a == 169 && b == 254)
                    || (a == 172 && b >= 16 && b <= 31) || (a == 192 && b == 168);
        } catch (NumberFormatException e) {
            return false;
        }
    }

    // ---------- 抓取 ----------
    private String fetch(URI uri) throws Exception {
        HttpRequest req = HttpRequest.newBuilder(uri)
                .timeout(Duration.ofSeconds(15))
                .header("User-Agent", UA)
                .header("Accept", "text/html,application/xhtml+xml")
                .header("Accept-Language", "zh-CN,zh;q=0.9,en;q=0.6")
                .GET()
                .build();
        HttpResponse<InputStream> resp = http.send(req, HttpResponse.BodyHandlers.ofInputStream());
        int code = resp.statusCode();
        if (code >= 400 || code < 200) {
            resp.body().close();
            throw new IllegalStateException("参考页返回 " + code);
        }
        String ct = resp.headers().firstValue("content-type").orElse("");
        if (!ct.isBlank() && !ct.toLowerCase(Locale.ROOT).contains("html")) {
            resp.body().close();
            throw new IllegalStateException("参考链接不是 HTML 页面");
        }
        try (InputStream in = resp.body()) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            int total = 0;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                total += n;
                if (total >= MAX_BYTES) break;
            }
            return new String(out.toByteArray(), charsetOf(ct));
        }
    }

    private static Charset charsetOf(String contentType) {
        Matcher m = Pattern.compile("charset=([\\w\\-]+)", Pattern.CASE_INSENSITIVE).matcher(contentType);
        if (m.find()) {
            try {
                return Charset.forName(m.group(1));
            } catch (Exception ignored) {
            }
        }
        return StandardCharsets.UTF_8;
    }

    private static String friendlyError(Exception e) {
        Throwable t = e;
        while (t.getCause() != null && t.getCause() != t) t = t.getCause();
        String msg = t.getMessage() == null ? "" : t.getMessage();
        String name = t.getClass().getSimpleName();
        if (name.contains("Unresolved") || name.contains("UnknownHost")) return "无法解析该域名，请检查链接是否正确";
        if (name.toLowerCase(Locale.ROOT).contains("ssl")) return "参考页 HTTPS 证书校验失败，无法抓取";
        if (name.contains("Timeout")) return "抓取超时，部分页面禁止外部访问";
        if (name.contains("Connect") || name.contains("NoRoute")) return "连接参考页失败，可能被反爬拦截";
        if (msg.startsWith("参考页") || msg.startsWith("参考链接")) return msg;
        return "抓取参考页失败" + (msg.isBlank() ? "" : "：" + msg);
    }

    // ---------- 设计特征抽取 ----------
    private Map<String, Object> extract(String html, String host) {
        String clean = html
                .replaceAll("(?is)<script[^>]*>.*?</script>", " ")
                .replaceAll("(?is)<noscript[^>]*>.*?</noscript>", " ")
                .replaceAll("(?s)<!--.*?-->", " ");

        String title = clip(cleanText(first(P_TITLE, html)), 80);
        String desc = clip(metaContent(html, "description"), 120);
        String siteName = clip(metaContent(html, "og:site_name"), 40);

        List<String> headings = new ArrayList<>();
        Matcher hm = P_HEADING.matcher(clean);
        while (hm.find() && headings.size() < 6) {
            String t = clip(cleanText(hm.group(2)), 46);
            if (!t.isEmpty() && !headings.contains(t)) headings.add(t);
        }

        // 汇总内联样式的 CSS 片段用于特征统计
        StringBuilder css = new StringBuilder();
        Matcher sm = P_STYLE.matcher(clean);
        while (sm.find()) {
            if (css.length() > 400_000) break;
            css.append(sm.group(1)).append('\n');
        }
        Matcher im = P_INLINE_STYLE.matcher(clean);
        while (im.find() && css.length() < 400_000) css.append(im.group(1)).append(";\n");
        String cssText = css.toString();

        Map<String, Integer> colors = countColors(cssText);
        String bg = dominantColor(cssText, P_BG);
        String fg = dominantColor(cssText, P_FG);
        // 强调色 = 除背景/文字色外出现最多的颜色；palette 保留全部供前端展示
        List<String> accents = new ArrayList<>(topKeys(colors, 8));
        accents.remove(bg);
        accents.remove(fg);
        if (accents.size() > 4) accents = accents.subList(0, 4);
        String primary = accents.isEmpty() ? (fg.isBlank() ? (bg.isBlank() ? "" : bg) : fg) : accents.get(0);
        List<String> secondary = new ArrayList<>();
        for (String c : accents) if (!c.equals(primary) && secondary.size() < 3) secondary.add(c);
        if (secondary.isEmpty() && !fg.isBlank() && !fg.equals(primary)) secondary.add(fg);
        if (secondary.size() < 2 && !bg.isBlank() && !bg.equals(primary) && !secondary.contains(bg)) secondary.add(bg);
        List<String> palette = new ArrayList<>(accents);
        if (!bg.isBlank() && !palette.contains(bg)) palette.add(bg);
        if (!fg.isBlank() && !palette.contains(fg)) palette.add(fg);
        if (palette.size() > 6) palette = palette.subList(0, 6);

        List<String> fonts = fonts(cssText);
        int sections = count(P_SECTION, clean);
        if (sections == 0) sections = Math.max(1, Math.min(6, headings.size()));
        String motion = motion(cssText);
        boolean dark = luminance(bg) < 0.5 && !bg.isBlank();
        boolean rounded = rounded(cssText);

        Map<String, Object> f = new LinkedHashMap<>();
        f.put("title", title);
        f.put("description", desc);
        f.put("siteName", siteName);
        f.put("host", host);
        f.put("palette", palette);
        f.put("primary", primary);
        f.put("secondary", secondary);
        f.put("background", bg);
        f.put("textColor", fg);
        f.put("fonts", fonts);
        f.put("headings", headings);
        f.put("sections", sections);
        f.put("motion", motion);
        f.put("dark", dark);
        f.put("rounded", rounded);
        f.put("hasNav", P_NAV.matcher(clean).find());
        f.put("sizeKb", Math.round(html.length() / 102.4) / 10.0);
        return f;
    }

    // 统计颜色出现次数（hex 与 rgb 统一归一成小写六位 hex）
    private static Map<String, Integer> countColors(String css) {
        Map<String, Integer> map = new LinkedHashMap<>();
        Matcher hm = P_HEX.matcher(css);
        while (hm.find()) bump(map, normalizeHex(hm.group(1)));
        Matcher rm = P_RGB.matcher(css);
        while (rm.find()) bump(map, String.format("#%02x%02x%02x",
                clamp255(rm.group(1)), clamp255(rm.group(2)), clamp255(rm.group(3))));
        return map;
    }

    private static void bump(Map<String, Integer> map, String key) {
        if (key == null || key.length() != 7) return;
        map.merge(key, 1, Integer::sum);
    }

    private static String normalizeHex(String h) {
        String s = h.toLowerCase(Locale.ROOT);
        if (s.length() == 3) {
            s = "" + s.charAt(0) + s.charAt(0) + s.charAt(1) + s.charAt(1) + s.charAt(2) + s.charAt(2);
        }
        return "#" + s;
    }

    private static int clamp255(String v) {
        try {
            int n = Integer.parseInt(v);
            return Math.max(0, Math.min(255, n));
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    // 取某条 CSS 声明里出现最多的颜色
    private static String dominantColor(String css, Pattern decl) {
        Map<String, Integer> local = new LinkedHashMap<>();
        Matcher m = decl.matcher(css);
        while (m.find()) {
            String v = m.group(1);
            Matcher hm = P_HEX.matcher(v);
            if (hm.find()) bump(local, normalizeHex(hm.group(1)));
            else {
                Matcher rm = P_RGB.matcher(v);
                if (rm.find()) bump(local, String.format("#%02x%02x%02x",
                        clamp255(rm.group(1)), clamp255(rm.group(2)), clamp255(rm.group(3))));
            }
        }
        List<String> top = topKeys(local, 1);
        return top.isEmpty() ? "" : top.get(0);
    }

    private static List<String> topKeys(Map<String, Integer> map, int n) {
        List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());
        list.sort((a, b) -> b.getValue() - a.getValue());
        List<String> out = new ArrayList<>();
        for (Map.Entry<String, Integer> e : list) {
            if (out.size() >= n) break;
            out.add(e.getKey());
        }
        return out;
    }

    private static List<String> fonts(String css) {
        Map<String, Integer> map = new LinkedHashMap<>();
        Matcher m = P_FONT.matcher(css);
        while (m.find()) {
            String first = m.group(1).split(",")[0].trim().replaceAll("[\"']", "").trim();
            if (first.isEmpty() || first.startsWith("var(") || first.startsWith("-")) continue;
            if (first.length() > 40) continue;
            map.merge(first, 1, Integer::sum);
        }
        return topKeys(map, 3);
    }

    private static String motion(String css) {
        String low = css.toLowerCase(Locale.ROOT);
        int keyframes = low.split("@keyframes", -1).length - 1;
        int animations = low.split("animation:", -1).length - 1;
        int transitions = low.split("transition:", -1).length - 1;
        if (keyframes > 0 || animations >= 2) return "丰富";
        if (transitions > 0 || animations > 0) return "轻微";
        return "无";
    }

    private static boolean rounded(String css) {
        Matcher m = P_RADIUS.matcher(css);
        while (m.find()) {
            Matcher num = Pattern.compile("(\\d+(?:\\.\\d+)?)(px|rem|em)").matcher(m.group(1));
            while (num.find()) {
                double v = Double.parseDouble(num.group(1));
                if ("rem".equals(num.group(2)) || "em".equals(num.group(2))) v *= 16;
                if (v >= 8) return true;
            }
            if (m.group(1).contains("%")) return true;
        }
        return false;
    }

    // 相对亮度（sRGB 近似），用于判断深浅色主题
    private static double luminance(String hex) {
        if (hex == null || hex.length() != 7) return 1;
        try {
            int r = Integer.parseInt(hex.substring(1, 3), 16);
            int g = Integer.parseInt(hex.substring(3, 5), 16);
            int b = Integer.parseInt(hex.substring(5, 7), 16);
            return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255.0;
        } catch (NumberFormatException e) {
            return 1;
        }
    }

    private static int count(Pattern p, String s) {
        Matcher m = p.matcher(s);
        int n = 0;
        while (m.find()) n++;
        return n;
    }

    private static String first(Pattern p, String s) {
        Matcher m = p.matcher(s);
        return m.find() ? m.group(1) : "";
    }

    // meta 标签两种书写顺序都兼容
    private static String metaContent(String html, String key) {
        String k = Pattern.quote(key);
        Pattern a = Pattern.compile("<meta[^>]+(?:name|property)=[\"']" + k + "[\"'][^>]+content=[\"']([^\"']*)[\"']", Pattern.CASE_INSENSITIVE);
        Pattern b = Pattern.compile("<meta[^>]+content=[\"']([^\"']*)[\"'][^>]+(?:name|property)=[\"']" + k + "[\"']", Pattern.CASE_INSENSITIVE);
        String v = first(a, html);
        return v.isBlank() ? first(b, html) : v;
    }

    private static String cleanText(String s) {
        String t = P_TAGS.matcher(s).replaceAll(" ");
        return decode(t).replaceAll("\\s+", " ").trim();
    }

    private static String decode(String s) {
        return s.replace("&nbsp;", " ").replace("&amp;", "&").replace("&lt;", "<")
                .replace("&gt;", ">").replace("&quot;", "\"").replace("&#39;", "'")
                .replace("&apos;", "'");
    }

    private static String clip(String s, int max) {
        String t = s == null ? "" : s.trim();
        return t.length() <= max ? t : t.substring(0, max - 1) + "…";
    }

    // ---------- 中文摘要 ----------
    private String summary(Map<String, Object> f) {
        String title = str(f.get("title"));
        String bg = str(f.get("background"));
        String primary = str(f.get("primary"));
        List<String> secondary = castList(f.get("secondary"));
        List<String> fonts = castList(f.get("fonts"));
        boolean dark = Boolean.TRUE.equals(f.get("dark"));
        boolean rounded = Boolean.TRUE.equals(f.get("rounded"));
        StringBuilder sb = new StringBuilder("参考页");
        if (!title.isBlank()) sb.append("《").append(clip(title, 28)).append("》");
        sb.append("整体为").append(dark ? "深色" : "浅色").append("基调");
        if (!bg.isBlank()) sb.append("，背景 ").append(bg);
        if (!primary.isBlank()) {
            sb.append("，主色 ").append(primary);
            if (!secondary.isEmpty()) sb.append("，辅助色 ").append(secondary.get(0));
        }
        if (!fonts.isEmpty()) sb.append("，字体气质接近 ").append(fonts.get(0));
        sb.append("，约 ").append(f.get("sections")).append(" 个板块，动效").append(f.get("motion"));
        sb.append(rounded ? "，以圆角卡片为主。" : "，以利落直角排版为主。");
        return sb.toString();
    }

    // ---------- 生成结构化提示词 ----------
    private String buildPrompt(Map<String, Object> f, Map<String, Object> opts) {
        String host = str(opts.get("host"));
        if (host.isBlank()) host = str(f.get("host"));
        String idea = str(opts.get("idea")).trim();
        String pageType = str(opts.get("pageType")).trim();
        if (pageType.isBlank()) pageType = "落地页";
        int sections = 4;
        try {
            sections = Integer.parseInt(str(opts.get("sections")));
        } catch (Exception ignored) {
        }
        sections = Math.max(1, Math.min(8, sections));
        String motion = str(opts.get("motion"));
        if (motion.isBlank()) motion = str(f.get("motion"));
        String lang = str(opts.get("lang"));
        if (lang.isBlank()) lang = "中文";
        boolean dark = opts.get("dark") instanceof Boolean ? (Boolean) opts.get("dark") : Boolean.TRUE.equals(f.get("dark"));
        boolean rounded = !Boolean.FALSE.equals(f.get("rounded"));
        List<String> fonts = castList(f.get("fonts"));
        List<String> headings = castList(f.get("headings"));
        String title = str(f.get("title"));

        String bg = str(f.get("background"));
        String primary = str(f.get("primary"));
        List<String> secondary = castList(f.get("secondary"));

        StringBuilder sb = new StringBuilder();
        sb.append("设计并生成一个全新的单文件网页，只借鉴参考页的风格（配色、版式、氛围），")
                .append("不复制其文案、图片或代码。\n");
        sb.append("参考对象：").append(title.isBlank() ? host : "《" + clip(title, 40) + "》（" + host + "）").append('\n');
        sb.append("页面类型：").append(pageType).append("；目标：做出同风格但内容全新的页面\n");
        sb.append("视觉风格：").append(dark ? "深色主题" : "浅色主题").append("，")
                .append(rounded ? "圆角卡片、柔和层次" : "直角网格、利落边界").append("，留白克制、层级清晰");
        if (!bg.isBlank()) sb.append("；背景色 ").append(bg);
        if (!primary.isBlank()) sb.append("；主色 ").append(primary);
        if (!secondary.isEmpty()) sb.append("；辅助色 ").append(String.join("、", secondary));
        if (!fonts.isEmpty()) sb.append("；字体气质接近 ").append(String.join("、", fonts));
        sb.append('\n');
        sb.append("板块（").append(sections).append(" 个）：按").append(pageType)
                .append("自拟，建议包含首屏主视觉与标语、核心内容/作品区、特色说明、联系方式与页脚。\n");
        if (!headings.isEmpty()) {
            sb.append("参考页的板块标题（仅参考结构，不要照抄文字）：").append(String.join("；", headings)).append('\n');
        }
        sb.append("动效：").append(motion).append('\n');
        sb.append("技术约束：单个 HTML 文件、内联 CSS 与 JS、移动端自适应，")
                .append("不引用任何外部图片/字体/CDN（图像用 CSS 渐变、图形或内联 SVG 表现），")
                .append("文案真实可信，语言：").append(lang).append("。\n");
        sb.append("署名：在页脚注明「风格参考自 ").append(host).append("」。\n");
        if (!idea.isBlank()) sb.append("用户补充描述：").append(idea).append('\n');
        sb.append("注意：不得出现参考页的品牌名、原始文案与图片，避免任何抄袭嫌疑。");
        return sb.toString();
    }

    // ---------- 工具 ----------
    private boolean mockOn() {
        return "1".equals(mock);
    }

    private static String str(Object o) {
        return o == null ? "" : String.valueOf(o);
    }

    @SuppressWarnings("unchecked")
    private static List<String> castList(Object o) {
        if (o instanceof List<?> l) {
            List<String> out = new ArrayList<>();
            for (Object x : l) if (x != null) out.add(String.valueOf(x));
            return out;
        }
        return List.of();
    }

    // 回归测试用样本页（WSG_AI_MOCK=1）：与真实页面走同一套抽取逻辑
    private static final String MOCK_HTML = """
            <!doctype html>
            <html lang="zh-CN">
            <head>
              <title>午后书店 · 城市里的慢阅读</title>
              <meta name="description" content="一家藏在老街的独立书店，提供咖啡、选书与阅读空间。" />
              <meta property="og:site_name" content="午后书店" />
              <style>
                body { background: #f5efe3; color: #2f2a24; font-family: Georgia, "Songti SC", serif; }
                .hero { background: linear-gradient(160deg, #f5efe3, #e7dcc8); padding: 80px 0; }
                .hero h1 { color: #2f2a24; }
                .accent { color: #b0613a; }
                .card { background: #fffaf0; border-radius: 14px; transition: transform .3s; }
                .card:hover { transform: translateY(-4px); }
                @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
              </style>
            </head>
            <body>
              <nav><a href="#">选书</a><a href="#">咖啡</a><a href="#">关于</a></nav>
              <section class="hero"><h1>把时间留给一本书</h1><h2>老街深处的独立书店</h2></section>
              <section><h2>本周选书</h2><article class="card"><h3>《漫长的午后》</h3></article></section>
              <section><h2>咖啡与阅读</h2><article class="card"><h3>手冲单品的三种风味</h3></article></section>
              <section><h2>到店信息</h2><article class="card"><h3>梧桐路 27 号</h3></article></section>
              <footer>© 2026 午后书店</footer>
            </body>
            </html>""";
}
