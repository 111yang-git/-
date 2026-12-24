# 网页风格集 · WebStyleHub

按风格收录网页的图库站：外部优秀站点提供真实参照，站内另附 8 个「原生示例」——每种风格一份大格子骨架页，只表达版式与组件语言。

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前端 | React 18 + Vite 6（无 UI 框架，纯手写 CSS） |
| 后端 | Spring Boot 3.3.5 / Java 17，JPA + MyBatis 风格 REST API |
| 数据库 | MySQL 8（首次启动自动建库、自动执行 `schema.sql`） |
| AI | DeepSeek Chat API（可选，缺省不影响站点浏览） |

## 目录结构

```
web-style-gallery/
├─ src/                     前端源码
│  ├─ pages/                页面：首页 / 分类 / 搜索 / 预览 / 生成工坊 / 管理
│  ├─ components/           通用组件（风格列表、预览卡、骨架屏等）
│  ├─ data/aiPages/         8 个原生示例页（单文件 HTML 字符串）
│  └─ styles.css            全站样式（含网格底与按风格着色）
├─ scripts/seed.mjs         把内置示例数据写入数据库
├─ public/thumbs/           外部站点缩略图
├─ server/                  Spring Boot 后端
│  └─ src/main/resources/   application.yml、schema.sql
├─ index.html
└─ vite.config.js           开发代理：/api、/uploads → localhost:8090
```

## 环境要求

- Node.js 18+
- JDK 17+
- Maven 3.8+
- MySQL 8（本地默认 `127.0.0.1:3306`）

## 快速开始

### 1. 启动 MySQL

确保 MySQL 已运行，账号有建库权限即可（库名 `web_style_gallery` 会自动创建）。

### 2. 启动后端

```bash
cd server
# 可选：覆盖数据库账号（默认 root / 123456）
export MYSQL_USER=root
export MYSQL_PASSWORD=你的密码
mvn spring-boot:run
# 或打包后运行
mvn -DskipTests package && java -jar target/wsg-server-0.1.0.jar
```

后端监听 http://localhost:8090，可用 `GET /api/categories` 自检。

### 3. 导入示例数据

前端与后端都起来后，在项目根目录执行：

```bash
npm run seed
# 等价于 node scripts/seed.mjs
```

会写入 8 个分类、16 个外部站点、8 个原生示例（共 24 条）。

### 4. 启动前端

```bash
npm install
npm run dev
```

打开 http://localhost:5173 即可。生产构建：`npm run build`（产物在 `dist/`）。

## 环境变量

| 变量 | 作用 | 缺省 |
| --- | --- | --- |
| `MYSQL_USER` / `MYSQL_PASSWORD` | 数据库账号 | `root` / `123456` |
| `DEEPSEEK_API_KEY` | AI 生成网页所需密钥 | 空（不填则生成功能不可用） |
| `DEEPSEEK_MODEL` | 模型名 | `deepseek-flash` |
| `WSG_AI_MOCK` | 置 1 时用流式 mock 返回，便于本地联调 | `0` |

密钥只从环境变量读取，不落盘、不入日志。

## 页面与功能

- **首页**：一条 AI 生成入口 + 风格收录列表，背景为全站网格底纹，每个风格条目按自身画风着色
- **分类页**：单风格下的外部来源与原生示例分区展示
- **站内预览**：沙箱 iframe + 桌面/手机视口切换，可下载、复制、新窗口打开
- **生成工坊**：可选用参考站克隆或风格参数生成，流式输出 HTML
- **管理页**：收录项的增删改与封面上传
- **网页框架**（首页入口 → `#/frameworks`）：10 套结构互不相同的页面骨架 ——
  大卡栅格 / 通栏分段 / 左栏后台 / 杂志编辑 / 瀑布流 / 分屏图文 / 横滑轨道 / 窄栏阅读 / 表单转化 / 数据看板。
  点卡片在弹层预览，可切换桌面与手机视口；数据在 `src/data/frameworks.js`，只描述版式，不标注任何品牌

## 原生示例的版式约定

8 个示例页都遵循同一套规则，便于复制风格：

1. 大格子栅格（小米式模块拼图），固定栏数 + 明确跨度，纵向铺满首屏
2. 每格一个模块，用中性模块名（主视觉 / 分类 / 列表 / 数据 / 表单 / 页脚）
3. 全页 2–3 个主色 + 一支强调色；圆角、线宽、阴影按风格统一
4. 图形只用 CSS 几何形状，不引用任何外部图片、字体或 CDN
5. 悬停只做描边或微位移，不做夸张动效

这四条也写进了后端生成提示词（`AiService`），AI 产出同样遵循。

## 说明

- 缩略图仅为演示用，版权归各站点所有
- 未配置 `DEEPSEEK_API_KEY` 时，浏览与预览功能完全正常，仅生成功能不可用
