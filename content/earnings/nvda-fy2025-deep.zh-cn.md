---
title: "NVIDIA (NVDA) FY25 Q4 与全年财报分析：全年营收 1,305 亿增 114%，Blackwell 首季 110 亿"
date: 2025-02-27T00:00:00+08:00
ticker: "NVDA"
quarter: "FY2025 Q4"
logo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128"
color: "#76b900"
translationKey: "nvda-fy2025-deep"
summary: "FY25 Q4 营收 393 亿美元（+78%），数据中心 356 亿、Blackwell 首季贡献 110 亿，是公司史上最快的产品爬坡。全年营收 1,305 亿（+114%）、自由现金流 607 亿；但整机柜系统让 Q4 毛利率降到 73%，Q1 指引 430 亿、毛利率约 71%。"
tags: ["NVIDIA", "NVDA", "AI", "GPU", "数据中心", "Blackwell", "Hopper", "半导体"]
author: "Wongjai ⚡"
draft: false
---

<div class="kpi-grid">
<div class="kpi-card"><div class="label">Q4 营收</div><div class="value">US$393亿</div><div class="change up">▲78% YoY</div></div>
<div class="kpi-card"><div class="label">数据中心营收</div><div class="value">US$356亿</div><div class="change up">▲93% YoY</div></div>
<div class="kpi-card"><div class="label">Blackwell 营收</div><div class="value">US$110亿</div><div class="change up">首季量产</div></div>
<div class="kpi-card"><div class="label">Q4 GAAP 毛利率</div><div class="value">73.0%</div><div class="change dn">▼3.0pp YoY</div></div>
<div class="kpi-card"><div class="label">Q4 稀释 EPS</div><div class="value">US$0.89</div><div class="change up">▲82% YoY</div></div>
<div class="kpi-card"><div class="label">FY25 营收</div><div class="value">US$1,305億</div><div class="change up">▲114% YoY</div></div>
<div class="kpi-card"><div class="label">FY25 自由现金流</div><div class="value">US$607億</div><div class="change up">▲125% YoY</div></div>
<div class="kpi-card"><div class="label">Q1 营收指引</div><div class="value">US$430億</div><div class="change up">中位 +9% QoQ</div></div>
</div>

> 📌 **口径说明**：本文为 2026/11 依 v3.0 格式翻新的旧文（原“FY2025 深度分析 RAG 辅助版”），改写为 FY25 Q4 与全年分析，数字已用 NVIDIA 2025/2/26 提交的 SEC Form 8-K 新闻稿与 CFO Commentary（美国 GAAP，单位百万美元）重新核对；旧版“Rubin 接棒在即”等新闻稿没有的说法已删除。FY25 截至 2025/1/26，每股数字已按 2024/6 的 10 比 1 拆分调整。引述内容来自新闻稿，中文翻译由本文完成。股价取自 Yahoo Finance。

## 1. 📈 核心数据速览

### FY25 Q4 利润表摘要（US$ 百万）

<div class="sw"><table>
<thead><tr><th>指标</th><th>Q4 FY25</th><th>Q3 FY25</th><th>Q4 FY24</th><th>YoY</th><th>点评</th></tr></thead>
<tbody>
<tr><td><b>营收</b></td><td><b>39,331</b></td><td>35,082</td><td>22,103</td><td class="good">+78%</td><td class="good">🟢 环比增长 12%</td></tr>
<tr><td><b>GAAP 毛利率</b></td><td><b>73.0%</b></td><td>74.6%</td><td>76.0%</td><td class="bad">-3.0pp</td><td class="warn">🟡 整机柜系统成本高</td></tr>
<tr><td><b>Non-GAAP 毛利率</b></td><td><b>73.5%</b></td><td>75.0%</td><td>76.7%</td><td class="bad">-3.2pp</td><td>—</td></tr>
<tr><td><b>GAAP 营业费用</b></td><td><b>4,689</b></td><td>4,287</td><td>3,176</td><td class="warn">+48%</td><td>人力与新产品</td></tr>
<tr><td><b>营业利润</b></td><td><b>24,034</b></td><td>21,869</td><td>13,615</td><td class="good">+77%</td><td class="good">🟢 营业利润率 61.1%</td></tr>
<tr><td><b>净利润</b></td><td><b>22,091</b></td><td>19,309</td><td>12,285</td><td class="good">+80%</td><td>税率 12.4%</td></tr>
<tr><td><b>稀释 EPS（GAAP）</b></td><td><b>$0.89</b></td><td>$0.78</td><td>$0.49</td><td class="good">+82%</td><td class="good">🟢 环比增 14%</td></tr>
<tr><td><b>稀释 EPS（Non-GAAP）</b></td><td><b>$0.89</b></td><td>$0.81</td><td>$0.52</td><td class="good">+71%</td><td>—</td></tr>
</tbody></table></div>

> 📌 **其他重点**：Q4 利息收入 5.1 亿，非上市与上市持股净利得 7.3 亿，使 GAAP 与 Non-GAAP EPS 同为 0.89 美元。CFO Commentary 称毛利率环比下降是因数据中心转向更复杂、成本更高的系统（Blackwell 整机柜）。

---

### 营收结构拆解（US$ 百万）

<div class="sw"><table>
<thead><tr><th>平台</th><th>Q4 FY25</th><th>QoQ</th><th>YoY</th><th>FY25 全年</th><th>点评</th></tr></thead>
<tbody>
<tr><td><b>数据中心</b></td><td><b>35,580</b></td><td class="good">+16%</td><td class="good">+93%</td><td>115,186</td><td class="good">🟢 全年 +142%</td></tr>
<tr><td><b>　计算</b></td><td><b>32,556</b></td><td class="good">+18%</td><td class="good">+116%</td><td>102,196</td><td class="good">🟢 Blackwell 放量</td></tr>
<tr><td><b>　网络</b></td><td><b>3,024</b></td><td class="bad">-3%</td><td class="bad">-9%</td><td>12,990</td><td class="warn">🟡 架构转换</td></tr>
<tr><td><b>游戏</b></td><td><b>2,544</b></td><td class="bad">-22%</td><td class="bad">-11%</td><td>11,350</td><td class="warn">🟡 供给受限</td></tr>
<tr><td><b>专业可视化</b></td><td><b>511</b></td><td class="good">+5%</td><td class="good">+10%</td><td>1,878</td><td>—</td></tr>
<tr><td><b>汽车与机器人</b></td><td><b>570</b></td><td class="good">+27%</td><td class="good">+103%</td><td>1,694</td><td>自动驾驶平台</td></tr>
<tr><td><b>OEM 与其他</b></td><td><b>126</b></td><td class="good">+30%</td><td class="good">+40%</td><td>389</td><td>规模小</td></tr>
</tbody></table></div>

> 📌 五大平台 Q4 合计 35,580＋2,544＋511＋570＋126＝39,331；全年 115,186＋11,350＋1,878＋1,694＋389＝130,497。数据中心占全年营收 88%。网络环比降 3%，公司称正由 NVLink 8 加 InfiniBand 转向 NVLink 72 加 Spectrum-X。

---

### 资产负债与现金流摘要（US$ 百万）

<div class="sw"><table>
<thead><tr><th>指标</th><th>2025/01/26</th><th>2024/01/28</th><th>点评</th></tr></thead>
<tbody>
<tr><td><b>现金及有价证券</b></td><td><b>43,210</b></td><td>25,984</td><td class="good">🟢 同比增长 66%</td></tr>
<tr><td><b>应收账款</b></td><td><b>23,065</b></td><td>9,999</td><td class="warn">🟡 DSO 53 天</td></tr>
<tr><td><b>存货</b></td><td><b>10,080</b></td><td>5,282</td><td class="warn">🟡 DSI 86 天</td></tr>
<tr><td><b>长期债务</b></td><td><b>8,463</b></td><td>8,459</td><td>持平</td></tr>
<tr><td><b>股东权益</b></td><td><b>79,327</b></td><td>42,978</td><td class="good">🟢 同比增 85%</td></tr>
<tr><td><b>Q4 经营现金流</b></td><td><b>16,628</b></td><td>去年 11,499</td><td class="good">🟢 同比增长 45%</td></tr>
<tr><td><b>Q4 自由现金流</b></td><td><b>15,519</b></td><td>去年 11,217</td><td class="good">🟢 同比增长 38%</td></tr>
<tr><td><b>FY25 自由现金流</b></td><td><b>60,724</b></td><td>26,947</td><td class="good">🟢 同比增 125%</td></tr>
<tr><td><b>FY25 股东回报</b></td><td><b>34,540</b></td><td>回购 337 亿</td><td>股利 8.3 亿</td></tr>
</tbody></table></div>

> 📌 **财务质量**：存货与产能采购承诺 308 亿、预付款 51 亿，另有非存货采购承诺 143 亿（含多年期云端服务 109 亿）。存货由 Q3 的 77 亿增到 101 亿，公司称是为 Blackwell 爬坡备货；经营现金流环比下降，主因应收账款增加。全年经营现金流 640.9 亿。

---

## 2. 🔍 五大核心洞察与管理层表态

<div class="sb">
<h3>🎯 洞察一：Blackwell 首季 110 亿，史上最快爬坡</h3>
<p>CFO Commentary 称 Q4 交付 110 亿美元 Blackwell 营收，是<b>“公司史上最快的产品爬坡”</b>，由大型云厂商领头，云厂商约占数据中心营收 50%。执行官黄仁勋称公司已<b>“成功量产大规模 Blackwell AI 超级电脑，首季就达数十亿美元销售”</b>。</p>
</div>

<div class="sb">
<h3>🎯 洞察二：推理 AI 带来新的扩展定律</h3>
<p>黄仁勋表示：<b>“Blackwell 的需求惊人，因为推理 AI 又增加了一条扩展定律”</b>——训练用更多算力让模型更聪明，长时间思考用更多算力让答案更聪明。他也表示代理型 AI 与物理 AI 将掀起下一波 AI 浪潮。数据中心计算营收 326 亿、同比增长 116%。</p>
</div>

<div class="sb">
<h3>🎯 洞察三：全年营收 1,305 亿，数据中心占 88%</h3>
<p>FY25 营收 1,304.97 亿、同比增长 114%，数据中心 1,151.9 亿、同比增长 142%，占营收 88%。全年 GAAP 毛利率 75.0%、同比增 2.3pp，营业利润 814.5 亿、同比增长 147%，EPS 2.94 美元。游戏全年同比增长 9%，但 Q4 因 Blackwell 与 Ada 供给受限环比降 22%。</p>
</div>

<div class="sb">
<h3>🎯 洞察四：整机柜系统压低毛利率，Q1 降到约 71%</h3>
<p>Q4 GAAP 毛利率 73.0%，比 Q3 低 1.6pp、比去年低 3.0pp，公司称是转向更复杂、成本更高的信息中心系统。Q1 指引 GAAP 毛利率 70.6%、Non-GAAP 71.0%（±0.5pp），再降约 2.5pp；营业费用指引 GAAP 约 52 亿，环比增约 11%。</p>
</div>

<div class="sb">
<h3>🎯 洞察五：自由现金流 607 亿，回馈股东 345 亿</h3>
<p>全年经营现金流 640.9 亿、自由现金流 607.2 亿，均比去年多一倍以上；全年回购 337 亿、派息 8.3 亿，合计回馈 345 亿。现金与有价证券增加到 432 亿、只有 85 亿长期债务。应收账款与存货分别升到 231 亿与 101 亿，反映 Blackwell 季末出货与备货。</p>
</div>

---

## 3. 🛡️ 护城河与 Q1 指引展望

<div class="sb">
<h3>🏰 核心护城河：GPU、网络与软件的完整平台</h3>
<p>NVIDIA 提供 GPU、Grace CPU、NVLink 与 InfiniBand／Spectrum-X 网络，并以 CUDA 软件生态系绑定开发者。Blackwell 以整机柜系统交付，客户买的是完整 AI 工厂。庞大现金流让公司能预付产能、锁定供应链，形成竞争者难以复制的规模。</p>
</div>

### FY26 Q1 官方指引

<div class="sw"><table>
<thead><tr><th>指标</th><th>Q1 FY26 指引</th><th>Q4 FY25 实际</th><th>点评</th></tr></thead>
<tbody>
<tr><td><b>营收</b></td><td><b>$43.0B ±2%</b></td><td>$39.3B</td><td class="good">🟢 中位环比增 9%</td></tr>
<tr><td><b>营收区间</b></td><td><b>$42.1–43.9B</b></td><td>—</td><td>本文换算</td></tr>
<tr><td><b>GAAP 毛利率</b></td><td><b>70.6% ±0.5pp</b></td><td>73.0%</td><td class="warn">🟡 环比降 2.4pp</td></tr>
<tr><td><b>Non-GAAP 毛利率</b></td><td><b>71.0% ±0.5pp</b></td><td>73.5%</td><td class="warn">🟡 环比降 2.5pp</td></tr>
<tr><td><b>GAAP 营业费用</b></td><td><b>约 $5.2B</b></td><td>$4.7B</td><td class="warn">🟡 环比增约 11%</td></tr>
<tr><td><b>Non-GAAP 营业费用</b></td><td><b>约 $3.6B</b></td><td>$3.4B</td><td>—</td></tr>
<tr><td><b>营业外收支</b></td><td><b>约 +$0.4B</b></td><td>—</td><td>不含持股损益</td></tr>
<tr><td><b>税率</b></td><td><b>17.0% ±1%</b></td><td>12.4%</td><td>不含特殊项目</td></tr>
</tbody></table></div>

> 📌 营收区间为 430 亿 ±2% 换算。

---

## 4. ⚠️ 风险提示

<h3 class="risk-red">🔴 高风险（High Risk）</h3>
<div class="sb rh"><ul>
<li><b>毛利率下滑</b>：整机柜系统成本高，Q4 毛利率 73%、Q1 指引再降到约 71%。</li>
<li><b>客户集中</b>：云厂商约占数据中心营收一半，资本支出变化直接影响需求。</li>
</ul></div>

<h3 class="risk-gold">🟡 中风险（Medium Risk）</h3>
<div class="sb rm"><ul>
<li><b>营运资金</b>：存货环比增 31%、DSO 53 天，Q4 经营现金流环比降。</li>
<li><b>出口管制</b>：对中国的数据中心产品受美国出口规定限制，政策变动影响营收。</li>
<li><b>游戏供给</b>：Blackwell 与 Ada 供给受限，游戏 Q4 环比降 22%。</li>
</ul></div>

<h3 class="risk-green">🟢 低风险／潜在机会（Low Risk / Opportunity）</h3>
<div class="sb rl"><ul>
<li><b>推理 AI</b>：推理模型增加推理算力需求，延长 AI 投资周期。</li>
<li><b>现金充裕</b>：自由现金流 607 亿、现金 432 亿，持续大额回购。</li>
</ul></div>

---

## 5. 📊 估值观察

### 估值指标（以 2025/2/27 收盘价计）

<div class="sw"><table>
<thead><tr><th>指标</th><th>数值</th><th>点评</th></tr></thead>
<tbody>
<tr><td><b>收盘价</b></td><td>US$120.15</td><td class="bad">财报后首日 -8.5%</td></tr>
<tr><td><b>市值（估算）</b></td><td>~US$2.97 万亿</td><td>稀释 247.06 亿股</td></tr>
<tr><td><b>企业价值 EV（估算）</b></td><td>~US$2.93 万亿</td><td>净现金 347 亿</td></tr>
<tr><td><b>市盈率（FY25 GAAP）</b></td><td>~40.9 倍</td><td>EPS 2.94</td></tr>
<tr><td><b>市盈率（FY25 Non-GAAP）</b></td><td>~40.2 倍</td><td>EPS 2.99</td></tr>
<tr><td><b>Q4 年化市盈率</b></td><td>~33.7 倍</td><td>0.89×4（推算）</td></tr>
<tr><td><b>市销率</b></td><td>~22.7 倍</td><td>FY25 1,305 亿</td></tr>
<tr><td><b>市净率</b></td><td>~37.4 倍</td><td>权益 793 亿</td></tr>
<tr><td><b>自由现金流收益率</b></td><td>~2.0%</td><td>FY25 607 亿</td></tr>
</tbody></table></div>

> 📌 市值以 Q4 稀释加权股数 247.06 亿股估算（与 Q4 EPS 同一基准）。EV＝市值－现金与有价证券 432.1 亿＋长期债务 84.6 亿。股价 2/26 收 131.28 美元（财报盘后公布）、2/27 收 120.15 美元。

### 多空观点对照

<div class="sw"><table>
<thead><tr><th>议题</th><th>多方观点</th><th>空方观点</th><th>本季证据</th></tr></thead>
<tbody>
<tr><td><b>增长</b></td><td>全年 +114%</td><td>基数垫高</td><td class="good">🟢 Q4 +78%</td></tr>
<tr><td><b>Blackwell</b></td><td>首季 110 亿</td><td>成本高</td><td class="good">🟢 史上最快爬坡</td></tr>
<tr><td><b>毛利率</b></td><td>规模后回升</td><td>Q1 降到 71%</td><td class="warn">🟡 环比降 2.5pp</td></tr>
<tr><td><b>网络</b></td><td>架构升级</td><td>Q4 同比降</td><td class="warn">🟡 -9%</td></tr>
<tr><td><b>现金流</b></td><td>FCF 607 亿</td><td>存货增加</td><td class="good">🟢 +125%</td></tr>
<tr><td><b>估值</b></td><td>年化约 34 倍</td><td>首日下跌</td><td class="bad">🔴 -8.5%</td></tr>
</tbody></table></div>

> 📅 **事后回顾（2026/11 补记）**：本文于 2026 年 11 月翻新，正文只用 2/27 当时已公开的信息。FY26 Q1 实际营收 440.6 亿，高于 421–439 亿指引上沿；但美国 4 月要求 H20 出口中国须取得许可，Q1 确认 45 亿费用，GAAP 毛利率降到 60.5%。股价到 2026/11/16 收 156.14 美元，较 2025/2/27 上涨约 30.0%。

---

## 6. 📋 关键观察

- **全年翻倍**：FY25 营收 1,305 亿（+114%）、数据中心 1,152 亿（+142%）、EPS 2.94 美元（+147%）。
- **Blackwell 起飞**：Q4 Blackwell 营收 110 亿，是史上最快的产品爬坡。
- **毛利率下修**：整机柜系统让 Q4 毛利率降到 73%，Q1 指引约 71%。
- **现金流强劲**：全年自由现金流 607 亿，回馈股东 345 亿。
- **Q1 再增长**：营收指引 430 亿、中位环比增 9%。

> 💡 **一句话总结**：NVIDIA 以营收翻倍、Blackwell 首季 110 亿结束 FY25，推理 AI 带来新的算力需求，但整机柜系统让毛利率由 76% 降向 71%，成为股价财报后下跌的焦点。

<div class="disc">
<b>免责声明（Disclaimer）</b>：本报告仅为客观的财务数据整理与产业战略分析，不构成任何证券的买入、卖出或持有建议，也不提供目标价预测。投资者应独立判断并自负投资风险。<br><br>
<b>资料来源（Sources）</b>：NVIDIA FY2025 Q4 Form 8-K 新闻稿与 CFO Commentary（2025-02-26）；本站 NVIDIA FY26 Q1 文章（仅用于事后回顾）；Yahoo Finance 股价（截至 2026-11-16）。
</div>
