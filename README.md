# 滚圈那些事儿

中国摇滚圈人物关系知识图谱，包含 59 位人物、151 条关系、25 条年代故事，支持人物档案、节点照片、关系筛选、路径探索和年代年表。

第三版增加每个人物的点赞、评论、个人评论删除与人物链接分享。**同一浏览器的点赞可撤回，不制造虚假点赞或评论。**

## 公开上线（共享点赞与评论）

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2Fghj20031028%2Frock-scene-archive)

点击上面按钮，登录/注册 Cloudflare 并授权 GitHub。此流程可能复制一份仓库；选择新建 D1 数据库，绑定名保持为 **DB**。部署会自动应用初始化迁移并部署 Worker。首次设置完成后，在 Cloudflare 的 Workers & Pages 页面查看 Worker 的 **workers.dev** 地址，把该地址发给朋友即可。

若希望直接关联本仓库，在 [Cloudflare 控制台](https://dash.cloudflare.com/) 的 Workers & Pages 中创建 Worker 并连接 GitHub，选择此仓库。创建一个 D1 数据库，将其真实 UUID 填入 wrangler.jsonc 的 database_id（不要把占位 UUID 当作实际数据库），绑定保持 DB。构建命令 npm run build；部署命令 npm run deploy。部署前确保数据库迁移成功。

- 本项目没有需要上传到 GitHub 的访问令牌或账号凭据。
- 公共互动依赖服务器与 D1；匿名浏览器会收到随机身份 Cookie，点赞记录和评论会存储到数据库。清除 Cookie 后可能无法再删除以前的评论。
- 访问者在公开站点发表的昵称和评论对所有访客可见，请勿填写个人联系方式、隐私或传闻。管理员可在 Cloudflare D1 控制台删除不适当的评论。当前版本没有独立的管理员审核界面。
- 所有图片链接仍来自公开网页；部分源站可能拒绝加载。

## 本机或 GitHub Pages 预览

直接下载并用浏览器打开根目录 index.html。此模式的互动仅存储到当前浏览器，**不会与其他访客同步**。如果使用 GitHub Pages 托管此静态 HTML，也只能本机互动。公共评论必须使用 Worker + D1。

## 开发

web/ 下是网页、样式、人物数据和互动前端。worker/entry.mjs 是后台接口；scripts/build.mjs 把网页打包进 Worker。drizzle/0000_interactions.sql 是数据库初始化迁移。

本地构建：npm run build。服务器 API 测试：npm test（使用 Node.js 内置 SQLite 进行模拟测试）。

