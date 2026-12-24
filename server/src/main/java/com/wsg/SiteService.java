package com.wsg;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

// 收录项与分类的数据访问服务（JdbcTemplate，无 ORM 依赖）
@Service
public class SiteService {

    private final JdbcTemplate jdbc;

    public SiteService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    // 行映射：数据库列 → Site（tags 逗号串转列表，时间转字符串）
    private static final RowMapper<Site> MAPPER = (rs, i) -> {
        Site s = new Site();
        s.id = rs.getString("id");
        s.categoryId = rs.getString("category_id");
        s.type = rs.getString("type");
        s.name = rs.getString("name");
        s.desc = rs.getString("description");
        s.url = rs.getString("url");
        s.coverUrl = rs.getString("cover_url");
        String tags = rs.getString("tags");
        s.tags = (tags == null || tags.isBlank()) ? List.of() : Arrays.asList(tags.split(","));
        s.html = rs.getString("html_content");
        s.status = rs.getInt("status");
        s.deleted = rs.getInt("deleted");
        s.sortOrder = rs.getInt("sort_order");
        Timestamp c = rs.getTimestamp("created_at");
        Timestamp u = rs.getTimestamp("updated_at");
        s.createdAt = c == null ? null : c.toLocalDateTime().toString().replace('T', ' ');
        s.updatedAt = u == null ? null : u.toLocalDateTime().toString().replace('T', ' ');
        return s;
    };

    // 分类列表：形状与前端约定一致（desc + palette 嵌套）
    public List<Map<String, Object>> categories() {
        return jdbc.query("SELECT * FROM category ORDER BY sort_order", (rs, i) -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", rs.getString("id"));
            m.put("name", rs.getString("name"));
            m.put("en", rs.getString("en"));
            m.put("desc", rs.getString("description"));
            Map<String, String> p = new LinkedHashMap<>();
            p.put("from", rs.getString("palette_from"));
            p.put("to", rs.getString("palette_to"));
            p.put("text", rs.getString("palette_text"));
            m.put("palette", p);
            return m;
        });
    }

    public boolean categoryExists(String id) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM category WHERE id=?", Integer.class, id);
        return n != null && n > 0;
    }

    // 公开列表：仅上架且未删除，支持分类/类型/关键词过滤
    public List<Site> publicList(String categoryId, String type, String q) {
        StringBuilder sql = new StringBuilder("SELECT * FROM site WHERE deleted=0 AND status=1");
        List<Object> args = new ArrayList<>();
        appendFilters(sql, args, categoryId, type, q);
        sql.append(" ORDER BY sort_order, created_at DESC");
        return jdbc.query(sql.toString(), MAPPER, args.toArray());
    }

    // 管理列表：含下架、不含已删除；sort 支持 newest / name / category
    public List<Site> adminList(String q, String categoryId, String type, String status, String sort) {
        StringBuilder sql = new StringBuilder("SELECT * FROM site WHERE deleted=0");
        List<Object> args = new ArrayList<>();
        appendFilters(sql, args, categoryId, type, q);
        if ("0".equals(status) || "1".equals(status)) {
            sql.append(" AND status=?");
            args.add(Integer.parseInt(status));
        }
        switch (sort == null ? "newest" : sort) {
            case "name" -> sql.append(" ORDER BY name");
            case "category" -> sql.append(" ORDER BY category_id, sort_order");
            default -> sql.append(" ORDER BY created_at DESC");
        }
        return jdbc.query(sql.toString(), MAPPER, args.toArray());
    }

    // 公共过滤条件拼接
    private void appendFilters(StringBuilder sql, List<Object> args, String categoryId, String type, String q) {
        if (categoryId != null && !categoryId.isBlank()) {
            sql.append(" AND category_id=?");
            args.add(categoryId);
        }
        if (type != null && !type.isBlank()) {
            sql.append(" AND type=?");
            args.add(type);
        }
        if (q != null && !q.isBlank()) {
            sql.append(" AND (name LIKE ? OR description LIKE ? OR tags LIKE ?)");
            String like = "%" + q.trim() + "%";
            args.add(like);
            args.add(like);
            args.add(like);
        }
    }

    public Site get(String id) {
        List<Site> list = jdbc.query("SELECT * FROM site WHERE id=?", MAPPER, id);
        return list.isEmpty() ? null : list.get(0);
    }

    // 校验必填字段与取值
    public void validate(Site s) {
        if (s.name == null || s.name.isBlank()) throw new IllegalArgumentException("名称不能为空");
        if (s.categoryId == null || !categoryExists(s.categoryId)) throw new IllegalArgumentException("分类不存在");
        if (!"external".equals(s.type) && !"ai".equals(s.type)) throw new IllegalArgumentException("类型必须是 external 或 ai");
        if ("external".equals(s.type) && (s.url == null || s.url.isBlank())) throw new IllegalArgumentException("外部网页必须填写链接");
    }

    // 按 id upsert（种子脚本幂等导入用）；不覆盖 deleted 标记
    public Site upsert(Site s) {
        validate(s);
        jdbc.update("""
                INSERT INTO site (id, category_id, type, name, description, url, cover_url, tags, html_content, status, deleted, sort_order)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) AS new
                ON DUPLICATE KEY UPDATE
                  category_id=new.category_id, type=new.type, name=new.name, description=new.description,
                  url=new.url, cover_url=new.cover_url, tags=new.tags, html_content=new.html_content,
                  status=new.status, sort_order=new.sort_order
                """,
                s.id, s.categoryId, s.type, s.name.trim(), nz(s.desc), nz(s.url), nz(s.coverUrl),
                String.join(",", s.tags == null ? List.of() : s.tags), s.html, s.status, s.deleted, s.sortOrder);
        return get(s.id);
    }

    public void setStatus(String id, int status) {
        jdbc.update("UPDATE site SET status=? WHERE id=? AND deleted=0", status, id);
    }

    // 软删除（可撤销）
    public void softDelete(String id) {
        jdbc.update("UPDATE site SET deleted=1 WHERE id=?", id);
    }

    public void restore(String id) {
        jdbc.update("UPDATE site SET deleted=0 WHERE id=?", id);
    }

    private static String nz(String v) {
        return v == null ? "" : v;
    }
}
