# 洛克王国炫丑炫彩榜

原生微信小程序 V1，前端位于 `miniprogram/`，云函数位于 `cloudfunctions/`。

## 本地打开
1. 用微信开发者工具导入仓库根目录。
2. 将 `project.config.json` 里的 `appid` 改成你自己的小程序 AppID。
3. 将 [cloudbaserc.json](/d:/project/locke-pet-vote/cloudbaserc.json:1) 和 [miniprogram/utils/cloudbase.js](/d:/project/locke-pet-vote/miniprogram/utils/cloudbase.js:1) 中的环境 ID 改为你的 CloudBase 环境。
4. 在云开发控制台创建 `lock_post`、`lock_vote`、`lock_report` 集合，并按 [DATABASE.md](/d:/project/locke-pet-vote/DATABASE.md:1) 建索引。
5. 在开发者工具中上传并部署 `cloudfunctions/` 下 9 个云函数。

## 人工审核
- `lock_post.status = 0` 表示待审核。
- 管理员在 CloudBase 控制台将通过作品改为 `1`，拒绝改为 `2`。
- 举报记录写入 `lock_report`，核查后可直接下架违规作品。
