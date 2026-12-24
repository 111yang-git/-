package com.wsg;

import java.util.List;

// 收录项模型：公开字段直接参与 JSON 序列化，字段名与前端约定一致
public class Site {
    public String id;
    public String categoryId;
    public String type;          // external | ai
    public String name;
    public String desc;
    public String url;
    public String coverUrl;
    public List<String> tags;
    public String html;          // AI 示例单文件 HTML
    public int status = 1;       // 1上架 0下架
    public int deleted = 0;      // 软删除标记
    public int sortOrder = 0;
    public String createdAt;
    public String updatedAt;
}
