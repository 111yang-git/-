package com.wsg;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

// AI 服务：流式代理 DeepSeek 聊天补全，提示词优化 + 网页生成 + 生成记录入库
@Service
public class AiService {

    private final JdbcTemplate jdbc;
    private final ObjectMapper om = new ObjectMapper();
    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(20)).build();

    @Value("${wsg.ai.base-url}") private String baseUrl;
    @Value("${wsg.ai.model}") private String model;
    @Value("${wsg.ai.api-key}") private String apiKey;
    @Value("${wsg.ai.mock}") private String mock;
    @Value("${wsg.ai.timeout-seconds}") private long timeoutSeconds;

    public AiService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public boolean mockOn() { return "1".equals(mock); }
    public boolean configured() { return mockOn() || (apiKey != null && !apiKey.isBlank()); }

    public Map<String, Object> status() {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("configured", configured());
        m.put("model", model);
        m.put("mock", mockOn());
        return m;
    }

    // ---------- 系统提示词 ----------
    private static final String OPT_SYSTEM = """
            你是资深网页设计顾问与提示词工程师。把用户的网页构想和给定参数，改写成一段结构化、可直接交给代码生成模型的中文提示词。要求：
            1. 明确页面类型与目标受众；
            2. 指定视觉风格、主色与辅助色（HEX）、字体气质、圆角与线宽倾向；
            3. 指定大格子栅格方案：栏数（4/6/12）、格子跨度组合、每格对应的模块名；
            4. 说明动效强度与深色/浅色模式；
            5. 规定技术约束：单个 HTML 文件、内联 CSS 与 JS、响应式、不引用任何外部图片/字体/CDN（图形一律用 CSS 色块与几何图形）；
            6. 页面属于「风格骨架」：每格只用中性模块名（如 主视觉 / 分类 / 列表 / 数据 / 表单 / 页脚）与骨架条占位，
               不要编造营销文案、不要写夸张宣言、不要使用渐变药丸标签。
            只输出提示词本身，不要解释、不要标题、不要 markdown。""";

    private static final String GEN_SYSTEM = """
            你是资深前端工程师兼视觉设计师，负责产出「风格骨架页」——只表达版式、配色与组件语言，不堆砌文案。
            根据提示词输出一个完整的 HTML 文件，要求：
            1. 以 <!doctype html> 开头，内联全部 CSS 与 JS，移动端自适应，不引用任何外部图片、字体或 CDN；
            2. 版面用大格子栅格（小米式模块拼图）：固定栏数 + 明确的格子跨度，每格承载一个模块，栅格纵向铺满首屏；
            3. 每个格子的内容用中性模块名（主视觉 / 分类 / 列表 / 数据 / 表单 / 页脚 等）加骨架占位块（色条、色块、柱形）表达，
               允许 1 行以内的中性标签，不写营销口号、不编造产品文案、不写长段落；
            4. 全页只用 2–3 个主色加一支强调色；圆角、线宽、阴影按风格统一；图形只能用 CSS 几何形状；
            5. 格子有克制的悬停反馈（描边或位移），动效强度遵循提示词；
            6. 严禁：大面积模糊渐变、渐变药丸标签、居中大标题加三张卖点卡的模板写法。
            只输出 HTML 源码本身，不要 markdown 代码围栏、不要任何解释文字。""";

    // 把前端参数拼成用户消息
    private String ideaMessage(Map<String, Object> p) {
        return "网页构想：" + str(p.get("idea"))
                + "\n参数：页面类型=" + str(p.get("pageType"))
                + "；风格=" + str(p.get("style"))
                + "；主色=" + str(p.get("color"))
                + "；板块数量=" + str(p.get("sections"))
                + "；动效强度=" + str(p.get("motion"))
                + "；深色模式=" + (Boolean.TRUE.equals(p.get("dark")) ? "是" : "否")
                + "；文案语言=" + str(p.get("lang"));
    }

    // ---------- 提示词优化 ----------
    public void optimize(Map<String, Object> p, Consumer<String> delta) throws Exception {
        if (mockOn()) { mockStream(MOCK_PROMPT, delta); return; }
        requireKey();
        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(msg("system", OPT_SYSTEM));
        messages.add(msg("user", ideaMessage(p)));
        stream(messages, delta);
    }

    // ---------- 网页生成（支持基于上一版继续修改），返回生成记录 id ----------
    public long generate(Map<String, Object> p, String prompt, String previousHtml, String feedback, Consumer<String> delta) throws Exception {
        String refUrl = str(p.get("refUrl")).trim();
        // 参考克隆：确保输出页标注风格来源，且不复制参考页内容
        String finalPrompt = ensureAttribution(prompt, refUrl);
        String full;
        if (mockOn()) {
            StringBuilder sb = new StringBuilder();
            mockStream(MOCK_HTML, c -> { sb.append(c); delta.accept(c); });
            full = sb.toString();
        } else {
            requireKey();
            StringBuilder sb = new StringBuilder();
            List<Map<String, String>> messages = new ArrayList<>();
            messages.add(msg("system", GEN_SYSTEM));
            if (previousHtml != null && !previousHtml.isBlank()) {
                messages.add(msg("user", "现有网页 HTML：\n" + previousHtml + "\n\n修改要求：" + str(feedback)
                        + "\n请在现有基础上修改，输出修改后的完整单文件 HTML。"
                        + (refUrl.isBlank() ? "" : "\n" + attributionNote(refUrl))));
            } else {
                messages.add(msg("user", "按以下提示词生成网页：\n" + finalPrompt));
            }
            stream(messages, c -> { sb.append(c); delta.accept(c); });
            full = stripFences(sb.toString());
        }
        jdbc.update("INSERT INTO generation (ref_url, user_prompt, optimized_prompt, result_html) VALUES (?, ?, ?, ?)",
                refUrl, str(p.get("idea")), str(prompt), full);
        Long id = jdbc.queryForObject("SELECT LAST_INSERT_ID()", Long.class);
        return id == null ? 0 : id;
    }

    // 参考克隆的署名约束：提示词里没有来源标注时自动补上
    private static String ensureAttribution(String prompt, String refUrl) {
        if (refUrl.isBlank() || prompt.contains("风格参考自")) return prompt;
        return prompt + "\n" + attributionNote(refUrl);
    }

    private static String attributionNote(String refUrl) {
        return "注意：在页脚注明「风格参考自 " + hostOf(refUrl) + "」，不得复制参考页的品牌名、文案、图片或代码。";
    }

    private static String hostOf(String url) {
        try {
            String h = java.net.URI.create(url).getHost();
            return h == null ? url : h;
        } catch (Exception e) {
            return url;
        }
    }

    // ---------- 生成记录 ----------
    public List<Map<String, Object>> history() {
        return jdbc.query("SELECT id, ref_url, user_prompt, optimized_prompt, created_at FROM generation ORDER BY id DESC LIMIT 50",
                (rs, i) -> {
                    Map<String, Object> m = new LinkedHashMap<>();
                    m.put("id", rs.getLong("id"));
                    m.put("refUrl", rs.getString("ref_url"));
                    m.put("idea", rs.getString("user_prompt"));
                    m.put("prompt", rs.getString("optimized_prompt"));
                    m.put("createdAt", rs.getTimestamp("created_at").toLocalDateTime().toString().replace('T', ' '));
                    return m;
                });
    }

    public Map<String, Object> historyItem(long id) {
        List<Map<String, Object>> list = jdbc.query("SELECT * FROM generation WHERE id=?", (rs, i) -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", rs.getLong("id"));
            m.put("refUrl", rs.getString("ref_url"));
            m.put("idea", rs.getString("user_prompt"));
            m.put("prompt", rs.getString("optimized_prompt"));
            m.put("html", rs.getString("result_html"));
            m.put("createdAt", rs.getTimestamp("created_at").toLocalDateTime().toString().replace('T', ' '));
            return m;
        }, id);
        return list.isEmpty() ? null : list.get(0);
    }

    public void deleteHistory(long id) {
        jdbc.update("DELETE FROM generation WHERE id=?", id);
    }

    // ---------- DeepSeek 流式调用 ----------
    private void stream(List<Map<String, String>> messages, Consumer<String> delta) throws Exception {
        ObjectNode body = om.createObjectNode();
        body.put("model", model);
        body.put("stream", true);
        // 关闭思考模式：降低首字延迟，内容直接流式输出
        body.set("thinking", om.createObjectNode().put("type", "disabled"));
        ArrayNode arr = body.putArray("messages");
        for (Map<String, String> m : messages) {
            ObjectNode n = arr.addObject();
            n.put("role", m.get("role"));
            n.put("content", m.get("content"));
        }
        HttpRequest req = HttpRequest.newBuilder(URI.create(baseUrl + "/chat/completions"))
                .timeout(Duration.ofSeconds(timeoutSeconds))
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(om.writeValueAsString(body), StandardCharsets.UTF_8))
                .build();
        HttpResponse<InputStream> resp = http.send(req, HttpResponse.BodyHandlers.ofInputStream());
        if (resp.statusCode() != 200) {
            String err = new String(resp.body().readAllBytes(), StandardCharsets.UTF_8);
            throw new IllegalStateException("DeepSeek 返回 " + resp.statusCode() + "：" + err);
        }
        try (BufferedReader br = new BufferedReader(new InputStreamReader(resp.body(), StandardCharsets.UTF_8))) {
            String line;
            while ((line = br.readLine()) != null) {
                if (!line.startsWith("data:")) continue;
                String data = line.substring(5).trim();
                if ("[DONE]".equals(data)) break;
                JsonNode node = om.readTree(data);
                JsonNode content = node.path("choices").path(0).path("delta").path("content");
                if (!content.isMissingNode() && !content.isNull() && !content.asText().isEmpty()) {
                    delta.accept(content.asText());
                }
            }
        }
    }

    private void requireKey() {
        if (!configured()) throw new IllegalStateException("未配置 DEEPSEEK_API_KEY 环境变量，请先设置后重启后端");
    }

    private static Map<String, String> msg(String role, String content) {
        return Map.of("role", role, "content", content);
    }

    private static String str(Object o) { return o == null ? "" : String.valueOf(o); }

    // 去掉模型可能包裹的 markdown 代码围栏
    static String stripFences(String s) {
        String t = s.trim();
        if (t.startsWith("```")) {
            int nl = t.indexOf('\n');
            if (nl > 0) t = t.substring(nl + 1);
            if (t.endsWith("```")) t = t.substring(0, t.length() - 3);
        }
        return t.trim();
    }

    // ---------- 测试专用 mock（仅 WSG_AI_MOCK=1 时启用） ----------
    private void mockStream(String text, Consumer<String> delta) throws InterruptedException {
        for (int i = 0; i < text.length(); i += 6) {
            delta.accept(text.substring(i, Math.min(i + 6, text.length())));
            Thread.sleep(10);
        }
    }

    private static final String MOCK_PROMPT = """
            为「晨间咖啡」精品咖啡品牌设计一个落地页，目标受众是城市年轻上班族。
            视觉：温暖治愈的插画风，主色 #f2a93b（琥珀），辅助色 #5c3a12（深咖）与 #fff7e6（奶油底），圆润字体气质。
            板块（4 个）：1) 首屏品牌标语与招牌饮品视觉；2) 三款招牌饮品卡片；3) 品牌故事短文；4) 门店信息与营业时间。
            动效：轻微（卡片悬停上浮、首屏元素淡入）。浅色模式。文案语言：中文。
            技术：单个 HTML 文件，内联 CSS 与 JS，响应式，不引用外部图片/字体/CDN，图像用 CSS 渐变与图形表现，文案真实可信。""";

    private static final String MOCK_HTML = """
            <!doctype html>
            <html lang="zh-CN">
            <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>晨间咖啡 · 唤醒每一天</title>
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; background: #fff7e6; color: #5c3a12; }
              .wrap { max-width: 920px; margin: 0 auto; padding: 0 24px; }
              header { display: flex; justify-content: space-between; align-items: center; padding: 22px 0; }
              .logo { font-weight: 800; font-size: 18px; letter-spacing: 2px; }
              .logo b { color: #f2a93b; }
              nav a { margin-left: 22px; color: #5c3a12; text-decoration: none; font-size: 14px; }
              .hero { text-align: center; padding: 70px 0 50px; animation: fade .8s ease both; }
              @keyframes fade { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
              .hero .cup { width: 96px; height: 96px; margin: 0 auto 22px; border-radius: 0 0 48px 48px; background: linear-gradient(160deg, #f2a93b, #c97b1e); position: relative; box-shadow: 0 16px 34px rgba(242,169,59,.35); }
              .hero .cup::after { content: ""; position: absolute; right: -26px; top: 18px; width: 30px; height: 40px; border: 8px solid #c97b1e; border-left: none; border-radius: 0 20px 20px 0; }
              .hero h1 { font-size: 40px; letter-spacing: 3px; margin-bottom: 12px; }
              .hero p { color: #a3772c; font-size: 15px; }
              .menu { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 20px 0 50px; }
              .card { background: #fffdf4; border-radius: 22px; padding: 24px; text-align: center; transition: transform .3s, box-shadow .3s; box-shadow: 0 8px 20px rgba(242,169,59,.12); }
              .card:hover { transform: translateY(-6px); box-shadow: 0 18px 36px rgba(242,169,59,.24); }
              .card .dot { width: 52px; height: 52px; margin: 0 auto 14px; border-radius: 50%; }
              .card h3 { font-size: 16px; margin-bottom: 6px; }
              .card p { font-size: 13px; color: #a3772c; }
              .story { background: #fffdf4; border-radius: 22px; padding: 30px; margin-bottom: 40px; line-height: 1.9; font-size: 14px; }
              .story h2 { font-size: 20px; margin-bottom: 10px; }
              footer { text-align: center; padding: 30px 0 50px; color: #a3772c; font-size: 13px; }
              @media (max-width: 720px) { .menu { grid-template-columns: 1fr; } .hero h1 { font-size: 30px; } }
            </style>
            </head>
            <body>
            <div class="wrap">
              <header><div class="logo">晨间<b>咖啡</b></div><nav><a href="#">菜单</a><a href="#">故事</a><a href="#">门店</a></nav></header>
              <section class="hero"><div class="cup"></div><h1>唤醒每一天</h1><p>一杯手冲的时间，让城市慢下来。</p></section>
              <section class="menu">
                <div class="card"><div class="dot" style="background:#f2a93b"></div><h3>琥珀拿铁</h3><p>焦糖与坚果的尾韵</p></div>
                <div class="card"><div class="dot" style="background:#c97b1e"></div><h3>深烘美式</h3><p>清醒而克制</p></div>
                <div class="card"><div class="dot" style="background:#ffd98e"></div><h3>燕麦Dirty</h3><p>冰与火的层次</p></div>
              </section>
              <section class="story"><h2>我们的故事</h2><p>晨间咖啡始于 2021 年的一台二手烘豆机。我们相信，好咖啡不该匆忙——从选豆、烘焙到冲煮，每一步都留给时间。每天清晨七点，第一炉豆子准时出炉，香气是这条街最早的闹钟。</p></section>
              <footer>营业时间 07:00 — 20:00 · 城市中心梧桐路 12 号 · © 2026 晨间咖啡</footer>
            </div>
            </body>
            </html>""";
}
