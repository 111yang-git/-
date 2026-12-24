-- ============================================================
-- 网页风格集 · 数据库结构（幂等，可重复执行）
-- 所有字段带中文注释
-- ============================================================

-- 风格分类表
CREATE TABLE IF NOT EXISTS category (
  id           VARCHAR(32)  PRIMARY KEY COMMENT '分类标识',
  name         VARCHAR(32)  NOT NULL COMMENT '风格名称',
  en           VARCHAR(32)  NOT NULL COMMENT '英文名',
  description  VARCHAR(128) NOT NULL DEFAULT '' COMMENT '风格描述',
  palette_from VARCHAR(16)  NOT NULL DEFAULT '#eeeeee' COMMENT '封面渐变起始色',
  palette_to   VARCHAR(16)  NOT NULL DEFAULT '#dddddd' COMMENT '封面渐变结束色',
  palette_text VARCHAR(16)  NOT NULL DEFAULT '#333333' COMMENT '渐变上的文字色',
  sort_order   INT          NOT NULL DEFAULT 0 COMMENT '排序号'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='网页风格分类表';

-- 网页收录项表（外部网页 + AI 示例）
CREATE TABLE IF NOT EXISTS site (
  id           VARCHAR(64)  PRIMARY KEY COMMENT '收录项标识',
  category_id  VARCHAR(32)  NOT NULL COMMENT '所属分类标识',
  type         VARCHAR(16)  NOT NULL COMMENT '类型：external外部网页 / ai AI示例',
  name         VARCHAR(128) NOT NULL COMMENT '名称（AI示例为标题）',
  description  VARCHAR(512) NOT NULL DEFAULT '' COMMENT '简介',
  url          VARCHAR(512) NOT NULL DEFAULT '' COMMENT '外部网页链接',
  cover_url    VARCHAR(512) NOT NULL DEFAULT '' COMMENT '封面图地址（上传的截图）',
  tags         VARCHAR(255) NOT NULL DEFAULT '' COMMENT '标签，逗号分隔',
  html_content LONGTEXT     COMMENT 'AI示例的单文件HTML源码',
  status       TINYINT      NOT NULL DEFAULT 1 COMMENT '状态：1上架 0下架',
  deleted      TINYINT      NOT NULL DEFAULT 0 COMMENT '软删除：1已删除（可撤销）',
  sort_order   INT          NOT NULL DEFAULT 0 COMMENT '排序号',
  created_at   DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at   DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  INDEX idx_category (category_id),
  INDEX idx_visible (status, deleted)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='网页收录项表';

-- AI 生成记录表（M3 启用，先建表）
CREATE TABLE IF NOT EXISTS generation (
  id               BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '生成记录ID',
  ref_url          VARCHAR(512) NOT NULL DEFAULT '' COMMENT '参考网页URL',
  user_prompt      TEXT COMMENT '用户原始描述',
  optimized_prompt TEXT COMMENT 'AI优化后的提示词',
  result_html      LONGTEXT COMMENT '生成的网页HTML',
  created_at       DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='AI生成记录表';

-- 内置 8 个风格分类（幂等种子）
INSERT IGNORE INTO category (id, name, en, description, palette_from, palette_to, palette_text, sort_order) VALUES
('minimal',      '简约风', 'Minimal',      '留白多、克制的配色与排版',   '#f5f4f0', '#d5d1c7', '#3f3d38', 1),
('fashion',      '时尚风', 'Fashion',      '杂志感、大图、高级感',       '#e8d5c4', '#b98e6e', '#3c2a1c', 2),
('tech',         '科技风', 'Tech',         '深色、渐变、动效、数据感',   '#0f1726', '#2b4a75', '#cfe0ff', 3),
('retro',        '复古风', 'Retro',        '复古配色、胶片与怀旧质感',   '#e9d3a3', '#b0723a', '#43290f', 4),
('cute',         '可爱风', 'Cute',         '圆角、插画、明亮色彩',       '#ffd9e3', '#ff9db8', '#702f47', 5),
('business',     '商务风', 'Business',     '稳重、专业、企业官网感',     '#e3e9f1', '#94acc9', '#26344a', 6),
('dark',         '暗黑风', 'Dark',         '暗色主题、氛围感强',         '#17171c', '#3d2f4d', '#d8cfe4', 7),
('illustration', '插画风', 'Illustration', '大量插画与图形元素',         '#ffedb8', '#f8a94f', '#5c3a12', 8);
