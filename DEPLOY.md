# SBTI 站点部署说明

## 目录说明

- `index.html`
- `main.css`
- `main.js`

这 3 个文件就是前端完整运行所需文件。

## 方案一：Nginx（推荐）

1. 把这 3 个文件上传到服务器目录，例如 `/var/www/sbti`。
2. 新建 Nginx 配置（可参考 `nginx.sbti.conf`）。
3. 启用站点并重载 Nginx。

常用命令：

```bash
sudo mkdir -p /var/www/sbti
sudo cp index.html main.css main.js /var/www/sbti/
sudo cp nginx.sbti.conf /etc/nginx/conf.d/sbti.conf
sudo nginx -t
sudo systemctl reload nginx
```

## 方案二：直接静态服务器（临时）

在目录下运行：

```bash
python3 -m http.server 8080
```

然后访问：

`http://你的服务器IP:8080`

## 注意

- 页面里所有逻辑都在前端 `main.js`，不依赖后端接口。
- 如果你用 CDN，请确保 `index.html/main.css/main.js` 同步更新。
