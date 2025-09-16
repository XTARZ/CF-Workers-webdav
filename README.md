# WebDAV 服务器实现

使用 Cloudflare Workers 和 R2 存储（兼容 S3）实现一个 WebDAV 服务器。

## 功能
- 支持 WebDAV 协议（GET、PUT、DELETE、PROPFIND）。
- 通过 R2 存储桶管理文件。
- 兼容 S3 协议的其他存储服务。

## 配置
1. 在 `wrangler.toml` 中配置 R2 存储桶和 S3 兼容服务的参数。
2. 部署到 Cloudflare Workers。

## 部署
运行以下命令部署：
```bash
wrangler deploy
```