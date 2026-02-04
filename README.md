<div align="center">
  <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

  <h1>POLYNEXUS</h1>
  <p>Polymarket 链上数据可视化 DApp · 大户追踪器 & 市场情绪雷达</p>
  <p>
    <strong>定位</strong>：展示“聪明钱在押注什么”与“哪些事件正在剧烈变化”
  </p>
</div>

---

## 亮点功能

- **大户追踪器**：实时拉取大额交易（阈值可切换），展示买卖方向、金额、市场、钱包地址。
- **市场情绪雷达**：基于 24H 价格变化，筛选涨幅最大 / 跌幅最大 / 波动最大市场。
- **详情面板**：沉浸式侧边信息面板，一键跳转 Polymarket。
- **本地偏好**：按钱包地址隔离偏好（关注钱包、标记聪明钱、关注市场）。

## 页面结构

1. **大户追踪器**
   - 顶部筛选：金额阈值 / 时间范围 / 方向
   - 自动刷新 + 手动刷新
   - 交易列表 + 详情面板

2. **市场情绪雷达**
   - 模式切换：涨幅最大 / 跌幅最大 / 波动最大
   - 市场卡片网格 + 详情面板

## 技术栈

- React 19 + Vite 6
- Tailwind CDN (design system embedded in `index.html`)
- Polymarket Data API / Gamma API
- Vercel 部署（已准备 `vercel.json`）

---

## 本地运行

**环境要求**：Node.js 18+

```bash
npm install
npm run dev -- --host
```

开发默认端口：`http://localhost:3000`

### 代理（可选）

如果本地网络访问 Polymarket API 需要代理，可在 shell 中设置：

```bash
set POLY_PROXY=http://127.0.0.1:7897
```

> `POLY_PROXY` 仅用于本地开发的 Vite Proxy。

---

## Vercel 部署

1. 在 Vercel 中导入该仓库
2. Build Command：`npm run build`
3. Output Directory：`dist`
4. 直接部署即可（`vercel.json` 已包含 API 代理与 SPA 路由）

---

## 目录结构

```
.
├─ components/           # UI 组件
├─ hooks/                # 钱包连接逻辑
├─ lib/                  # 数据请求 / 格式化
├─ index.html            # Tailwind + 主题配置
├─ App.tsx               # 路由与页面入口
└─ vercel.json           # Vercel 代理 & SPA 重写
```

---

## 数据说明

- 交易数据：`https://data-api.polymarket.com/trades`
- 市场数据：`https://gamma-api.polymarket.com/markets`

本项目为展示型 DApp，**不构成投资建议**。

