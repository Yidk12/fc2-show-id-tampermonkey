# FC2 Content - 番号显示 / Show Video ID

![Version](https://img.shields.io/badge/version-1.4-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Tampermonkey-red)

在 FC2 Content Market 卖家页面，自动为每个视频卡片显示番号（如 `FC2-PPV-1234567`），方便快速识别和搜索。

---

## 效果

每个视频卡片的作者名后方会出现红色番号标签：

```
by 卖家名称  [FC2-PPV-1234567]
```

支持列表和图标两种排序模式，动态加载内容也能自动处理。

---

## 安装

1. 先安装浏览器扩展 [Tampermonkey](https://www.tampermonkey.net/)
2. 点击下方链接一键安装脚本：

**[点击安装 / Install Script](https://raw.githubusercontent.com/Yidk12/fc2-show-id-tampermonkey/main/fc2-show-id-tampermonkey.user.js)**

---

## 适用页面

| 页面 | 支持 |
|------|------|
| 卖家搜索页 `search/?author_id=xxx` | ✅ |
| 列表排序模式 | ✅ |
| 图标排序模式 | ✅ |
| 动态加载（无限滚动） | ✅ |

---

## 权限说明

- 无需任何额外权限（`@grant none`）
- 不收集任何数据，不发送任何请求

---

## 版本历史

| 版本 | 说明 |
|------|------|
| v1.4 | 修复图标排序模式下番号被裁剪不显示的问题 |
| v1.3 | 修复番号注入位置，改为正确的作者名元素 |
| v1.2 | 改用 MutationObserver 支持动态加载内容 |
| v1.1 | 修复选择器匹配问题 |
| v1.0 | 初始版本 |

---

## License

MIT
