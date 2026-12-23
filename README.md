# 滚圈那些事儿

中国摇滚圈人物关系知识图谱，包含 59 位人物、151 条关系、25 条年代故事，支持人物档案、节点照片、关系筛选、路径探索和年代年表。

第三版增加每个人物的点赞、评论、个人评论删除与人物链接分享。**同一浏览器的点赞可撤回，不制造虚假点赞或评论。**

## 公开上线（共享点赞与评论）

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2Fghj20031028%2Frock-scene-archive)

点击上面按钮，登录/注册 Cloudflare 并授权 GitHub。Wrangler 会为 DB 自动创建或关联 D1 数据库；首次打开人物互动时，Worker 会自动建立点赞和评论数据表。部署成功后，在 Cloudflare 的 Workers & Pages 页面查看 Worker 的 **workers.dev** 地址，把该地址发给朋友即可。

直接关联本仓库时，构建命令保持 npm run build，部署命令保持 npx wrangler deploy。wrangler.jsonc 不包含占位 database_id，允许 Cloudflare 自动配置 D1。如果自动配置被权限限制，请在 D1 SQL database 中创建 rock-scene-archive-comments 数据库，将真实 UUID 填入 wrangler.jsonc 的 database_id，绑定名称保持 DB，再触发部署。

- 本项目没有需要上传到 GitHub 的访问令牌或账号凭据。
- 公共互动依赖服务器与 D1；匿名浏览器会收到随机身份 Cookie，点赞记录和评论会存储到数据库。清除 Cookie 后可能无法再删除以前的评论。
- 访问者在公开站点发表的昵称和评论对所有访客可见，请勿填写个人联系方式、隐私或传闻。管理员可在 Cloudflare D1 控制台删除不适当的评论。当前版本没有独立的管理员审核界面。
- 头像在构建阶段下载并转为小尺寸 WebP 数据 URI；访客浏览网页时不再向第三方图源发出头像请求。无法下载的照片仅显示姓名缩写，不使用外链兜底。构建日志会列出打包成功数量和缺失的 ID，来源清单仅供维护使用（不在人物档案中展示）。

## 本机或 GitHub Pages 预览

直接下载并用浏览器打开根目录 index.html。此模式的互动仅存储到当前浏览器，**不会与其他访客同步**。如果使用 GitHub Pages 托管此静态 HTML，也只能本机互动。公共评论必须使用 Worker + D1。

## 开发

web/ 下是网页、样式、人物数据和互动前端。worker/entry.mjs 是后台接口；scripts/build.mjs 把网页打包进 Worker。drizzle/0000_interactions.sql 是数据库初始化迁移。 首次运行会安全地初始化表结构，不覆盖已有的评论或点赞数据。

本地构建：npm run build（需要网络获取头像；可提前把合法授权的 WebP 头像放在 web/portraits/人物ID.webp）。服务器 API 测试：npm test（使用 Node.js 内置 SQLite 进行模拟测试）。

