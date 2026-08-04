# Utoopack CSS entry leak reproduction

这是 [utooland/utoo#3275](https://github.com/utooland/utoo/issues/3275) 的独立最小复现应用。

## 场景

- `page-a` 导入 `page-a.module.css` 和 `shared.css`。
- `page-b` 只导入 `shared.css`。
- `page-a.module.css` 包含 `:global(body) { overflow: hidden }`。
- 如果发生问题，Utoopack 会把这两个样式合并为 `page-b` 也会加载的 CSS chunk。

## 复现

```bash
npm install
npm run repro
```

出现下面的信息且命令以状态码 1 退出，表示成功复现了 bug：

```text
BUG REPRODUCED: page-b includes CSS imported only by page-a.
```

也可以测试 graph 模式：

```bash
CSS_CHUNKING=graph npm run repro
```

## 浏览器观察

先构建，再启动本地静态服务器：

```bash
npm run build
npm run preview
```

访问：

- Page B（问题页）：<http://127.0.0.1:4173/page-b.html>
- Page A（对照页）：<http://127.0.0.1:4173/page-a.html>

Page B 生成了足够长的内容，本应可以滚动。若泄漏存在，虽然 Page B 没有导入 CSS Module，仍会受到 Page A 的 `overflow: hidden` 影响。
