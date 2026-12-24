package com.wsg;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

// 收录 REST API：/api 公开读取，/api/admin 管理写入（本地开发暂不鉴权）
@RestController
public class SiteController {

    private final SiteService svc;

    public SiteController(SiteService svc) {
        this.svc = svc;
    }

    // ---------- 公开接口 ----------

    @GetMapping("/api/categories")
    public List<Map<String, Object>> categories() {
        return svc.categories();
    }

    @GetMapping("/api/sites")
    public List<Site> sites(@RequestParam(required = false) String categoryId,
                            @RequestParam(required = false) String type,
                            @RequestParam(required = false) String q) {
        return svc.publicList(categoryId, type, q);
    }

    @GetMapping("/api/sites/{id}")
    public ResponseEntity<Site> one(@PathVariable String id) {
        Site s = svc.get(id);
        // 已删除或下架的收录项不对外可见
        if (s == null || s.deleted == 1 || s.status == 0) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(s);
    }

    // ---------- 管理接口 ----------

    @GetMapping("/api/admin/sites")
    public List<Site> adminList(@RequestParam(required = false) String q,
                                @RequestParam(required = false) String categoryId,
                                @RequestParam(required = false) String type,
                                @RequestParam(required = false) String status,
                                @RequestParam(required = false) String sort) {
        return svc.adminList(q, categoryId, type, status, sort);
    }

    // 新建（无 id 时自动生成）
    @PostMapping("/api/admin/sites")
    public Site create(@RequestBody Site s) {
        if (s.id == null || s.id.isBlank()) s.id = "s-" + UUID.randomUUID().toString().substring(0, 8);
        return svc.upsert(s);
    }

    // 更新（按路径 id）
    @PutMapping("/api/admin/sites/{id}")
    public Site update(@PathVariable String id, @RequestBody Site s) {
        s.id = id;
        return svc.upsert(s);
    }

    // 上架 / 下架
    @PatchMapping("/api/admin/sites/{id}/status")
    public Map<String, Object> status(@PathVariable String id, @RequestBody Map<String, Object> body) {
        int status = Integer.parseInt(String.valueOf(body.get("status")));
        if (status != 0 && status != 1) throw new IllegalArgumentException("status 只能是 0 或 1");
        svc.setStatus(id, status);
        return Map.of("ok", true, "status", status);
    }

    // 删除（软删除，可撤销）
    @DeleteMapping("/api/admin/sites/{id}")
    public Map<String, Object> delete(@PathVariable String id) {
        svc.softDelete(id);
        return Map.of("ok", true);
    }

    // 撤销删除
    @PostMapping("/api/admin/sites/{id}/restore")
    public Map<String, Object> restore(@PathVariable String id) {
        svc.restore(id);
        return Map.of("ok", true);
    }

    // 参数错误 → 400 + 中文提示
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> badRequest(IllegalArgumentException e) {
        return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
    }
}
