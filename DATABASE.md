# CloudBase 数据初始化

## 集合
- `lock_post`
- `lock_vote`
- `lock_report`

## 推荐索引
- `lock_post`: `type + status + likeCount(desc) + createTime(desc)`
- `lock_post`: `type + status + createTime(desc)`
- `lock_post`: `openid + createTime(desc)`
- `lock_vote`: `openid + postId` 联合唯一
- `lock_vote`: `openid + voteTime(desc)`
- `lock_report`: `postId + createTime(desc)`

## 字段说明
### lock_post
- `_id`: 自动生成
- `image`: 云存储文件 ID
- `content`: 10-30 字介绍
- `type`: `1=炫丑` `2=炫彩`
- `likeCount`: 点赞数
- `openid`: 上传者 openid
- `status`: `0=待审核` `1=通过` `2=拒绝`
- `createTime`: 创建时间
- `authorNickname`: 作者昵称

### lock_vote
- `_id`: 自动生成
- `openid`: 投票者 openid
- `postId`: 作品 ID
- `voteTime`: 投票时间

### lock_report
- `_id`: 自动生成
- `postId`: 被举报作品 ID
- `openid`: 举报者 openid
- `reason`: 举报原因，V1 默认 `default`
- `createTime`: 举报时间
