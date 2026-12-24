package com.wsg;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

// AI 接口：SSE 流式推送优化/生成过程，生成记录读取
@RestController
public class AiController {

    private final AiService ai;
    private final ReferenceService ref;
    private final ExecutorService pool = Executors.newCachedThreadPool();

    public AiController(AiService ai, ReferenceService ref) {
        this.ai = ai;
        this.ref = ref;
    }

    // 配置状态（不暴露密钥）
    @GetMapping("/api/ai/status")
    public Map<String, Object> status() {
        return ai.status();
    }

    // 参考克隆：抓取参考页并抽取设计特征，同步返回摘要与结构化提示词
    @PostMapping("/api/ai/reference")
    public Map<String, Object> reference(@RequestBody Map<String, Object> body) {
        return ref.analyze(body);
    }

    // 提示词优化（流式）
    @PostMapping("/api/ai/optimize")
    public SseEmitter optimize(@RequestBody Map<String, Object> body) {
        SseEmitter em = new SseEmitter(120_000L);
        pool.submit(() -> {
            try {
                StringBuilder sb = new StringBuilder();
                ai.optimize(body, c -> {
                    sb.append(c);
                    send(em, "delta", c, MediaType.TEXT_PLAIN);
                });
                send(em, "done", Map.of("text", sb.toString()), MediaType.APPLICATION_JSON);
                em.complete();
            } catch (Exception e) {
                send(em, "error", Map.of("message", rootMessage(e)), MediaType.APPLICATION_JSON);
                em.complete();
            }
        });
        return em;
    }

    // 网页生成（流式），完成后入库并回传记录 id
    @PostMapping("/api/ai/generate")
    public SseEmitter generate(@RequestBody Map<String, Object> body) {
        SseEmitter em = new SseEmitter(180_000L);
        pool.submit(() -> {
            try {
                String prompt = String.valueOf(body.getOrDefault("prompt", ""));
                String previousHtml = body.get("previousHtml") == null ? null : String.valueOf(body.get("previousHtml"));
                String feedback = body.get("feedback") == null ? null : String.valueOf(body.get("feedback"));
                StringBuilder sb = new StringBuilder();
                long id = ai.generate(body, prompt, previousHtml, feedback, c -> {
                    sb.append(c);
                    send(em, "delta", c, MediaType.TEXT_PLAIN);
                });
                send(em, "done", Map.of("text", AiService.stripFences(sb.toString()), "id", id), MediaType.APPLICATION_JSON);
                em.complete();
            } catch (Exception e) {
                send(em, "error", Map.of("message", rootMessage(e)), MediaType.APPLICATION_JSON);
                em.complete();
            }
        });
        return em;
    }

    // 生成记录列表
    @GetMapping("/api/ai/history")
    public List<Map<String, Object>> history() {
        return ai.history();
    }

    // 单条记录（含 HTML）
    @GetMapping("/api/ai/history/{id}")
    public ResponseEntity<Map<String, Object>> historyItem(@PathVariable long id) {
        Map<String, Object> item = ai.historyItem(id);
        return item == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(item);
    }

    // 删除记录
    @DeleteMapping("/api/ai/history/{id}")
    public Map<String, Object> deleteHistory(@PathVariable long id) {
        ai.deleteHistory(id);
        return Map.of("ok", true);
    }

    // 发送 SSE 事件（客户端断开时忽略）
    private void send(SseEmitter em, String event, Object data, MediaType type) {
        try {
            em.send(SseEmitter.event().name(event).data(data, type));
        } catch (Exception ignored) {
        }
    }

    // 取异常链最内层的有效信息
    private static String rootMessage(Throwable e) {
        Throwable t = e;
        while (t.getCause() != null && t.getCause() != t) t = t.getCause();
        return t.getMessage() == null ? "服务异常" : t.getMessage();
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> badRequest(IllegalArgumentException e) {
        return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
    }
}
