# SBTI 人格测试（课程复刻演示）

这是一个前端静态项目，用于课程练习与交互复刻演示。  
页面包含：

- 首页（引导进入测试）
- 测试页（31 题单选 + 进度）
- 结果页（类型展示 + 维度说明）

## 在线与本地

本项目可直接部署在静态托管平台（Netlify / Vercel / GitHub Pages）。  
本地运行也非常简单。

## 本地运行

### 方式 1：一键启动（Windows）

双击运行：

`start-local.bat`

浏览器打开：

`http://127.0.0.1:8080/index.html`

### 方式 2：命令行启动

```bash
cd d:/Github-RayShen520/sbti
python -m http.server 8080
```

## 项目结构

```text
index.html         # 页面主入口（首页/测试页/结果页）
main.css           # 样式文件
main.js            # 交互逻辑与题目计算
start-local.bat    # Windows 本地一键启动
DEPLOY.md          # 部署说明（Nginx 等）
```

## GitHub + Netlify 自动部署

1. 将代码推送到 GitHub 仓库
2. Netlify -> Add new site -> Import from Git
3. 选择本仓库
4. 构建配置：
   - Build command：留空
   - Publish directory：`.`
5. Deploy

之后每次 `git push`，Netlify 会自动重新部署。

## 致谢

- 原作者：B站蛆肉儿串儿
- 复刻致敬者：科技楼LAB604实验室

---

仅用于学习与课程演示。请勿将娱乐性测试结果作为医疗、心理诊断或重大决策依据。
