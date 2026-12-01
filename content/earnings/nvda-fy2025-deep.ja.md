---
title: "NVIDIA（NVDA）FY25 Q4・通期決算分析：通期売上高1,305億（114%増）、Blackwellは初四半期で110億"
date: 2025-02-27T00:00:00+08:00
ticker: "NVDA"
quarter: "FY2025 Q4"
logo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128"
color: "#76b900"
translationKey: "nvda-fy2025-deep"
summary: "FY25 Q4売上高は393億ドル（+78%）、データセンター356億、Blackwellは初四半期で110億を計上し同社史上最速の製品立ち上げとなった。通期売上高は1,305億（+114%）、フリーCFは607億に達したが、ラック規模システムへの移行でQ4粗利益率は73%へ低下し、Q1ガイダンスは430億・粗利益率約71%となった。"
tags: ["NVIDIA", "NVDA", "AI", "GPU", "データセンター", "Blackwell", "Hopper", "半導体"]
author: "Wongjai ⚡"
draft: false
---

<div class="kpi-grid">
<div class="kpi-card"><div class="label">Q4 売上高</div><div class="value">US$393億</div><div class="change up">▲78% YoY</div></div>
<div class="kpi-card"><div class="label">データセンター売上高</div><div class="value">356億ドル</div><div class="change up">▲93% YoY</div></div>
<div class="kpi-card"><div class="label">Blackwell 売上高</div><div class="value">US$110億</div><div class="change up">量産初四半期</div></div>
<div class="kpi-card"><div class="label">Q4 GAAP 粗利益率</div><div class="value">73.0%</div><div class="change dn">▼3.0pp YoY</div></div>
<div class="kpi-card"><div class="label">Q4 希薄化後EPS</div><div class="value">US$0.89</div><div class="change up">▲82% YoY</div></div>
<div class="kpi-card"><div class="label">FY25 売上高</div><div class="value">US$1,305億</div><div class="change up">▲114% YoY</div></div>
<div class="kpi-card"><div class="label">FY25 フリーCF</div><div class="value">US$607億</div><div class="change up">▲125% YoY</div></div>
<div class="kpi-card"><div class="label">Q1 売上高ガイダンス</div><div class="value">US$430億</div><div class="change up">中央値 +9% QoQ</div></div>
</div>

> 📌 **数値の前提**：本稿は2026/11にv3.0形式へ刷新した過去記事（旧「FY2025 詳細分析 RAG補助版」）で、FY25 Q4・通期分析へ書き換え、数値はNVIDIAが2025/2/26に提出したSEC Form 8-K決算発表資料とCFO Commentary（米国GAAP、単位：百万ドル）で再照合済み。旧版の「Rubinへバトンタッチ間近」など発表資料にない記述は削除。FY25は2025/1/26終了、1株当たり数値は2024/6の10対1株式分割調整済み。引用は発表資料に基づく翻訳。株価はYahoo Financeによる。

## 1. 📈 主要数値の概要

### FY25 Q4 損益計算書の要点（百万ドル）

<div class="sw"><table>
<thead><tr><th>指標</th><th>Q4 FY25</th><th>Q3 FY25</th><th>Q4 FY24</th><th>YoY</th><th>コメント</th></tr></thead>
<tbody>
<tr><td><b>売上高</b></td><td><b>39,331</b></td><td>35,082</td><td>22,103</td><td class="good">+78%</td><td class="good">🟢 前四半期比 12% 増</td></tr>
<tr><td><b>GAAP 売上総利益率</b></td><td><b>73.0%</b></td><td>74.6%</td><td>76.0%</td><td class="bad">-3.0pp</td><td class="warn">🟡 ラック規模システム高コスト</td></tr>
<tr><td><b>Non-GAAP粗利益率</b></td><td><b>73.5%</b></td><td>75.0%</td><td>76.7%</td><td class="bad">-3.2pp</td><td>—</td></tr>
<tr><td><b>GAAP 営業費用</b></td><td><b>4,689</b></td><td>4,287</td><td>3,176</td><td class="warn">+48%</td><td>人員と新製品</td></tr>
<tr><td><b>営業利益</b></td><td><b>24,034</b></td><td>21,869</td><td>13,615</td><td class="good">+77%</td><td class="good">🟢 営業利益率 61.1%</td></tr>
<tr><td><b>純利益</b></td><td><b>22,091</b></td><td>19,309</td><td>12,285</td><td class="good">+80%</td><td>税率 12.4%</td></tr>
<tr><td><b>希薄化後EPS（GAAP）</b></td><td><b>$0.89</b></td><td>$0.78</td><td>$0.49</td><td class="good">+82%</td><td class="good">🟢 前四半期比 14% 増</td></tr>
<tr><td><b>希薄化後EPS（Non-GAAP）</b></td><td><b>$0.89</b></td><td>$0.81</td><td>$0.52</td><td class="good">+71%</td><td>—</td></tr>
</tbody></table></div>

> 📌 **その他のポイント**：Q4は受取利息5.1億、未上場・上場保有株式の純利益7.3億によりGAAPとNon-GAAPのEPSがいずれも0.89ドルとなった。CFO Commentaryは粗利益率の前四半期比低下について、データセンターがより複雑で高コストなシステム（Blackwellラック製品）へ移行したためと説明。

---

### 売上構成の内訳（US$ 百万）

<div class="sw"><table>
<thead><tr><th>プラットフォーム</th><th>Q4 FY25</th><th>QoQ</th><th>YoY</th><th>FY25 通期</th><th>コメント</th></tr></thead>
<tbody>
<tr><td><b>データセンター</b></td><td><b>35,580</b></td><td class="good">+16%</td><td class="good">+93%</td><td>115,186</td><td class="good">🟢 通期 +142%</td></tr>
<tr><td><b>　コンピュート</b></td><td><b>32,556</b></td><td class="good">+18%</td><td class="good">+116%</td><td>102,196</td><td class="good">🟢 Blackwell量産拡大</td></tr>
<tr><td><b>　ネットワーキング</b></td><td><b>3,024</b></td><td class="bad">-3%</td><td class="bad">-9%</td><td>12,990</td><td class="warn">🟡 アーキテクチャ移行</td></tr>
<tr><td><b>ゲーム</b></td><td><b>2,544</b></td><td class="bad">-22%</td><td class="bad">-11%</td><td>11,350</td><td class="warn">🟡 供給制約</td></tr>
<tr><td><b>プロフェッショナル可視化</b></td><td><b>511</b></td><td class="good">+5%</td><td class="good">+10%</td><td>1,878</td><td>—</td></tr>
<tr><td><b>車載・ロボティクス</b></td><td><b>570</b></td><td class="good">+27%</td><td class="good">+103%</td><td>1,694</td><td>自動運転プラットフォーム</td></tr>
<tr><td><b>OEMおよびその他</b></td><td><b>126</b></td><td class="good">+30%</td><td class="good">+40%</td><td>389</td><td>規模が小さい</td></tr>
</tbody></table></div>

> 📌 5大プラットフォーム合計はQ4で35,580＋2,544＋511＋570＋126＝39,331、通期で115,186＋11,350＋1,878＋1,694＋389＝130,497。データセンターは通期売上高の88%。ネットワーキングはNVLink 8＋InfiniBandからNVLink 72＋Spectrum-Xへの移行期で前四半期比3%減。

---

### 貸借対照表とキャッシュフローの要点（US$ 百万）

<div class="sw"><table>
<thead><tr><th>指標</th><th>2025/01/26</th><th>2024/01/28</th><th>コメント</th></tr></thead>
<tbody>
<tr><td><b>現金および有価証券</b></td><td><b>43,210</b></td><td>25,984</td><td class="good">🟢 前年比66%増</td></tr>
<tr><td><b>売掛金</b></td><td><b>23,065</b></td><td>9,999</td><td class="warn">🟡 DSO 53日</td></tr>
<tr><td><b>棚卸資産</b></td><td><b>10,080</b></td><td>5,282</td><td class="warn">🟡 DSI 86日</td></tr>
<tr><td><b>長期債務</b></td><td><b>8,463</b></td><td>8,459</td><td>横ばい</td></tr>
<tr><td><b>株主資本</b></td><td><b>79,327</b></td><td>42,978</td><td class="good">🟢 前年比 85%増</td></tr>
<tr><td><b>Q4 営業キャッシュフロー</b></td><td><b>16,628</b></td><td>前年 11,499</td><td class="good">🟢 前年比45%増</td></tr>
<tr><td><b>Q4 フリーキャッシュフロー</b></td><td><b>15,519</b></td><td>前年 11,217</td><td class="good">🟢 前年比 38%増</td></tr>
<tr><td><b>FY25 フリーキャッシュフロー</b></td><td><b>60,724</b></td><td>26,947</td><td class="good">🟢 前年比125%増</td></tr>
<tr><td><b>FY25 株主還元</b></td><td><b>34,540</b></td><td>自社株買い 337億</td><td>配当 8.3億</td></tr>
</tbody></table></div>

> 📌 **財務の質**：棚卸資産・生産能力の購入コミットメントは308億、前払金は51億で、別途非棚卸資産の購入コミットメント143億（複数年クラウドサービス109億含む）がある。棚卸資産はQ3の77億から101億へ増加し、Blackwell立ち上げに向けた備蓄と説明。営業CFの前四半期比減は主に売掛金増加による。通期営業CFは640.9億。

---

## 2. 🔍 5 つの主要な洞察と経営陣の発言

<div class="sb">
<h3>🎯 インサイト 1：Blackwellは初四半期110億、史上最速の立ち上げ</h3>
<p>CFO CommentaryはQ4に110億ドルのBlackwell売上高を達成したとし、<b>「同社史上最速の製品立ち上げ」</b>と評した。大手クラウド事業者が牽引し、クラウド事業者はデータセンター売上高の約50%を占めた。Jensen Huang CEOは<b>「大規模Blackwell AIスーパーコンピュータの量産に成功し、初四半期で数十億ドル規模の売上を達成した」</b>と述べた。</p>
</div>

<div class="sb">
<h3>🎯 インサイト 2：推論AIが新たなスケーリング則をもたらす</h3>
<p>Huang CEOは<b>「推論AIが新たなスケーリング則を加えたことでBlackwellの需要は驚異的だ」</b>と述べ、学習でより多くの計算資源を使えばモデルが賢くなり、長時間の思考により多くの計算資源を使えば回答が賢くなると説明し、エージェンティックAIとフィジカルAIが次の波を起こすと語った。データセンター・コンピュート売上高は326億（前年比116%増）。</p>
</div>

<div class="sb">
<h3>🎯 インサイト 3：通期売上高は1,305億、データセンター比率88%</h3>
<p>FY25売上高は1,304.97億（前年比114%増）、データセンターは1,151.9億（同142%増）で売上高の88%を占めた。通期GAAP粗利益率は75.0%（前年比2.3pp上昇）、営業利益は814.5億（同147%増）、EPSは2.94ドル。ゲームは通期9%増だったがQ4はBlackwellとAdaの供給制約で前四半期比22%減。</p>
</div>

<div class="sb">
<h3>🎯 インサイト 4：ラック規模システムが粗利益率を下押し、Q1は約71%へ</h3>
<p>Q4 GAAP粗利益率は73.0%でQ3比1.6pp低下・前年比3.0pp低下となり、同社はより複雑で高コストなデータセンターシステムへの移行を理由に挙げた。Q1ガイダンスはGAAP粗利益率70.6%・Non-GAAP 71.0%（±0.5pp）とさらに約2.5pp低下し、GAAP営業費用は約52億（前四半期比約11%増）を見込む。</p>
</div>

<div class="sb">
<h3>🎯 インサイト 5：フリーCFは607億、株主還元345億</h3>
<p>通期営業CF 640.9億・フリーCF 607.2億はいずれも前年の2倍超となり、通期の自社株買い337億・配当8.3億で計345億を株主還元した。現金及び有価証券は432億へ増加し長期負債は85億のみ。売掛金と棚卸資産はそれぞれ231億と101億へ上昇し、Blackwellの期末出荷と在庫積み増しを反映した。</p>
</div>

---

## 3. 🛡️ 競争優位とQ1ガイダンスの見通し

<div class="sb">
<h3>🏰 コアの堀：GPU・ネットワーク・ソフトウェアの統合プラットフォーム</h3>
<p>NVIDIAはGPU、Grace CPU、NVLinkおよびInfiniBand／Spectrum-Xネットワーキングを提供し、CUDAソフトウェアエコシステムで開発者を囲い込む。Blackwellはラック規模システムで納入され、顧客は完成したAIファクトリーを購入する形となる。巨額のキャッシュフローにより生産能力への前払いでサプライチェーンを押さえ、競合が模倣困難な規模を築いている。</p>
</div>

### FY26 Q1 会社ガイダンス

<div class="sw"><table>
<thead><tr><th>指標</th><th>Q1 FY26 ガイダンス</th><th>Q4 FY25実績</th><th>コメント</th></tr></thead>
<tbody>
<tr><td><b>売上高</b></td><td><b>$43.0B ±2%</b></td><td>$39.3B</td><td class="good">🟢 中央値+9% QoQ</td></tr>
<tr><td><b>売上高レンジ</b></td><td><b>$42.1–43.9B</b></td><td>—</td><td>本記事の換算</td></tr>
<tr><td><b>GAAP 売上総利益率</b></td><td><b>70.6% ±0.5pp</b></td><td>73.0%</td><td class="warn">🟡 前四半期比2.4pp低下</td></tr>
<tr><td><b>Non-GAAP粗利益率</b></td><td><b>71.0% ±0.5pp</b></td><td>73.5%</td><td class="warn">🟡 前四半期比2.5pp低下</td></tr>
<tr><td><b>GAAP 営業費用</b></td><td><b>約 $5.2B</b></td><td>$4.7B</td><td class="warn">🟡 前四半期比約11%増</td></tr>
<tr><td><b>Non-GAAP 営業費用</b></td><td><b>約 $3.6B</b></td><td>$3.4B</td><td>—</td></tr>
<tr><td><b>営業外損益</b></td><td><b>約 +$0.4B</b></td><td>—</td><td>株式評価損益除く</td></tr>
<tr><td><b>税率</b></td><td><b>17.0% ±1%</b></td><td>12.4%</td><td>特殊要因を除く</td></tr>
</tbody></table></div>

> 📌 売上高レンジは430億±2%から換算。

---

## 4. ⚠️ リスク

<h3 class="risk-red">🔴 高リスク（High Risk）</h3>
<div class="sb rh"><ul>
<li><b>粗利益率低下</b>：ラック規模システムの高コストでQ4は73%、Q1ガイダンスは約71%へ低下。</li>
<li><b>顧客集中</b>：クラウド事業者がデータセンター売上の約半分を占め投資変動が直結。</li>
</ul></div>

<h3 class="risk-gold">🟡 中リスク（Medium Risk）</h3>
<div class="sb rm"><ul>
<li><b>運転資金</b>：棚卸資産が前四半期比31%増・DSO 53日でQ4営業CFが前四半期比減。</li>
<li><b>輸出規制</b>：中国向けデータセンター製品が米国の輸出規制対象で政策変動が売上に影響。</li>
<li><b>ゲーム供給制約</b>：BlackwellとAdaの供給制約でQ4ゲーム売上は前四半期比22%減。</li>
</ul></div>

<h3 class="risk-green">🟢 低リスク／潜在的な機会（Low Risk / Opportunity）</h3>
<div class="sb rl"><ul>
<li><b>推論AI</b>：推論モデルが推論コンピュート需要を押し上げAI投資サイクルを延長。</li>
<li><b>潤沢な資金</b>：フリーCF 607億・現金432億で大型自社株買いを継続。</li>
</ul></div>

---

## 5. 📊 バリュエーション

### バリュエーション指標（2025/2/27終値基準）

<div class="sw"><table>
<thead><tr><th>指標</th><th>数値</th><th>コメント</th></tr></thead>
<tbody>
<tr><td><b>終値</b></td><td>US$120.15</td><td class="bad">決算後初日 -8.5%</td></tr>
<tr><td><b>時価総額（推計）</b></td><td>~US$2.97兆</td><td>希薄化後 247.06億株</td></tr>
<tr><td><b>企業価値 EV（推計）</b></td><td>~2.93兆ドル</td><td>純現金 347億</td></tr>
<tr><td><b>PER（FY25 GAAP）</b></td><td>~40.9倍</td><td>EPS 2.94</td></tr>
<tr><td><b>PER（FY25 Non-GAAP）</b></td><td>~40.2倍</td><td>EPS 2.99</td></tr>
<tr><td><b>Q4 年率換算PER</b></td><td>~33.7倍</td><td>0.89×4（推算）</td></tr>
<tr><td><b>PSR</b></td><td>~22.7倍</td><td>FY25 1,305億</td></tr>
<tr><td><b>PBR</b></td><td>~37.4倍</td><td>株主資本 793億</td></tr>
<tr><td><b>FCF利回り</b></td><td>~2.0%</td><td>FY25 607億</td></tr>
</tbody></table></div>

> 📌 時価総額はQ4希薄化後加重平均株式数247.06億株で試算（Q4 EPSと同一基準）。EV＝時価総額－現金及び有価証券432.1億＋長期負債84.6億。株価は2/26終値131.28ドル（引け後発表）、2/27終値120.15ドル。

### 強気・弱気の論点比較

<div class="sw"><table>
<thead><tr><th>論点</th><th>強気の見方</th><th>弱気の見方</th><th>今四半期の根拠</th></tr></thead>
<tbody>
<tr><td><b>成長</b></td><td>通期 +114%</td><td>高いベース</td><td class="good">🟢 Q4 +78%</td></tr>
<tr><td><b>Blackwell</b></td><td>初四半期 110億</td><td>高コスト</td><td class="good">🟢 史上最速立ち上げ</td></tr>
<tr><td><b>粗利益率</b></td><td>量産拡大後に回復</td><td>Q1は71%へ低下</td><td class="warn">🟡 前四半期比2.5pp低下</td></tr>
<tr><td><b>ネットワーキング</b></td><td>アーキテクチャ刷新</td><td>Q4 前年比減</td><td class="warn">🟡 -9%</td></tr>
<tr><td><b>キャッシュフロー</b></td><td>FCF 607億</td><td>在庫が増加</td><td class="good">🟢 +125%</td></tr>
<tr><td><b>バリュエーション</b></td><td>年率換算約34倍</td><td>初日下落</td><td class="bad">🔴 -8.5%</td></tr>
</tbody></table></div>

> 📅 **事後の振り返り（2026/11 追記）**：本稿は2026年11月に刷新したもので、本文は2/27時点の公開情報のみを使用。FY26 Q1実績は売上高440.6億で421–439億のガイダンス上限を上回ったが、4月に米国が対中H20輸出に許可制を導入したことでQ1に45億の費用を計上しGAAP粗利益率は60.5%へ低下。株価は2026/11/16終値156.14ドルで2025/2/27比約30.0%上昇。

---

## 6. 📋 主な注目点

- **通期で倍増以上**：FY25売上高1,305億（+114%）、データセンター1,152億（+142%）、EPS 2.94ドル（+147%）。
- **Blackwell急拡大**：Q4のBlackwell売上高は110億で同社史上最速の立ち上げ。
- **粗利益率低下**：ラック規模システムでQ4粗利益率は73%へ低下、Q1ガイダンス約71%。
- **力強いキャッシュフロー**：通期フリーCF 607億、株主還元345億。
- **Q1も成長継続**：売上高ガイダンス430億（中央値で前四半期比9%増）。

> 💡 **一言でまとめると**：NVIDIAは売上倍増とBlackwell初四半期110億でFY25を締めくくり推論AIが新たな計算需要を切り開いた一方、ラック規模システムに伴う粗利益率の76%から71%への低下が決算後の株価下落の焦点となった。

<div class="disc">
<b>免責事項（Disclaimer）</b>：本レポートは財務データの客観的な整理と業界戦略の分析にすぎず、いかなる有価証券の購入・売却・保有を推奨するものではなく、目標株価も示さない。投資判断はご自身で行い、投資リスクはご自身で負担してください。<br><br>
<b>情報源（Sources）</b>：NVIDIA FY2025 Q4 Form 8-K 決算発表資料・CFO Commentary（2025-02-26）；当サイト NVIDIA FY26 Q1 記事（事後の振り返りのみ）；Yahoo Finance 株価（2026-11-16時点）。
</div>
