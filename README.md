# 创佳模具钢材官网 · Chuang Jia Steel Website

越南同奈省创佳模具钢材有限公司（Công ty TNHH Thép Khuôn Mẫu Chuang Jia）官方网站，中文 / English / Tiếng Việt 三语，介绍公司主营业务（模具钢材、模胚模架、模具配件与耗材）、生产设备、厂区实景与联系方式。

线上地址：https://vcjsteel.com

---

## 中文

### 目录结构

```
.
├── index.html          中文首页
├── en/index.html       English
├── vi/index.html       Tiếng Việt
├── style.css           全站样式
├── app.js              导航、语言切换、图片查看等交互
├── assets/             厂区与设备照片、Logo
├── sitemap.xml
├── robots.txt
└── CNAME               GitHub Pages 自定义域名
```

### 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

### 修改指引

- 文案：分别改 `index.html`、`en/index.html`、`vi/index.html`，三种语言内容需同步。
- 样式：`style.css`；交互：`app.js`；图片放 `assets/`。
- 新增文件后如需刷新缓存，把三个页面里的 `?v=8` 递增。

### 部署

仓库已开启 GitHub Pages（`main` 分支根目录），`git push` 到 `main` 后自动发布，绑定域名 `vcjsteel.com`。

### 联系方式

- 龚经理：中国 +86 136 0650 7702 ／ 越南 +84 355 432 098
- 邮箱：Alangong@vcjsteel.com
- 地址：Tổ 2, Khu A, Ấp 5, Xã An Phước, Tỉnh Đồng Nai, Việt Nam

---

## English

Official website of Chuang Jia Mold Steel Co., Ltd. (Công ty TNHH Thép Khuôn Mẫu Chuang Jia) in Dong Nai, Vietnam. Trilingual — Chinese / English / Vietnamese — covering the company's products (mold steel, mold bases, mold components and consumables), equipment, factory photos and contact details.

Live at: https://vcjsteel.com

### Structure

```
.
├── index.html          Chinese home page
├── en/index.html       English
├── vi/index.html       Vietnamese
├── style.css           Site styles
├── app.js              Navigation, language switcher, photo viewer
├── assets/             Factory and equipment photos, logo
├── sitemap.xml
├── robots.txt
└── CNAME               GitHub Pages custom domain
```

### Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

### Editing

- Copy: edit `index.html`, `en/index.html` and `vi/index.html` — keep the three languages in sync.
- Styles in `style.css`, behaviour in `app.js`, images in `assets/`.
- Bump `?v=8` in the three pages when you need to bust the cache for changed assets.

### Deployment

GitHub Pages is enabled on the `main` branch (root). Pushing to `main` publishes the site automatically, served on the custom domain `vcjsteel.com`.

### Contact

- Manager Gong: China +86 136 0650 7702 / Vietnam +84 355 432 098
- Email: Alangong@vcjsteel.com
- Address: Tổ 2, Khu A, Ấp 5, Xã An Phước, Tỉnh Đồng Nai, Vietnam
