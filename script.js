// 47都道府県データ（スプレッドシートの正確な値・地図配置座標込み）
const prefData = [
  { name: "北海道", short: "北", row: 1, col: 14, jobRatio: 1.48, beds: 1754.89, nurses: 1370.6, salary: 330.1, overtime: 6 },
  { name: "青森県", short: "青", row: 3, col: 14, jobRatio: 2.27, beds: 1354.49, nurses: 1158.7, salary: 290.9, overtime: 5 },
  { name: "岩手県", short: "岩", row: 4, col: 14, jobRatio: 1.93, beds: 1371.85, nurses: 1250.8, salary: 328.8, overtime: 4 },
  { name: "宮城県", short: "宮", row: 5, col: 14, jobRatio: 2.01, beds: 1082.86, nurses: 1005.6, salary: 327.1, overtime: 9 },
  { name: "秋田県", short: "秋", row: 4, col: 13, jobRatio: 1.78, beds: 1503.72, nurses: 1319.1, salary: 327.3, overtime: 3 },
  { name: "山形県", short: "山", row: 5, col: 13, jobRatio: 2.2, beds: 1341.26, nurses: 1246.6, salary: 317.2, overtime: 5 },
  { name: "福島県", short: "福", row: 6, col: 13, jobRatio: 2.11, beds: 1354.94, nurses: 1069.1, salary: 293.4, overtime: 4 },
  { name: "茨城県", short: "茨", row: 7, col: 14, jobRatio: 2.73, beds: 1068.36, nurses: 894.8, salary: 322.8, overtime: 7 },
  { name: "栃木県", short: "栃", row: 7, col: 13, jobRatio: 2.22, beds: 1094.81, nurses: 1033.8, salary: 325.0, overtime: 5 },
  { name: "群馬県", short: "群", row: 7, col: 12, jobRatio: 1.96, beds: 1216.53, nurses: 1144.2, salary: 340.6, overtime: 5 },
  { name: "埼玉県", short: "埼", row: 8, col: 13, jobRatio: 2.36, beds: 856.24, nurses: 827.0, salary: 332.7, overtime: 7 },
  { name: "千葉県", short: "千", row: 8, col: 14, jobRatio: 2.36, beds: 950.3, nurses: 837.0, salary: 308.5, overtime: 6 },
  { name: "東京都", short: "東", row: 9, col: 13, jobRatio: 2.34, beds: 878.93, nurses: 938.8, salary: 367.8, overtime: 7 },
  { name: "神奈川県", short: "神", row: 9, col: 12, jobRatio: 1.94, beds: 789.61, nurses: 836.7, salary: 353.1, overtime: 8 },
  { name: "新潟県", short: "新", row: 6, col: 12, jobRatio: 2.03, beds: 1189.81, nurses: 1157.7, salary: 319.6, overtime: 9 },
  { name: "富山県", short: "富", row: 6, col: 10, jobRatio: 2.42, beds: 1455.44, nurses: 1375.3, salary: 331.5, overtime: 6 },
  { name: "石川県", short: "石", row: 6, col: 9, jobRatio: 2.04, beds: 1486.39, nurses: 1405.7, salary: 320.6, overtime: 4 },
  { name: "福井県", short: "井", row: 7, col: 9, jobRatio: 2.33, beds: 1351.34, nurses: 1324.0, salary: 318.9, overtime: 4 },
  { name: "山梨県", short: "梨", row: 8, col: 12, jobRatio: 2.01, beds: 1310.92, nurses: 1120.9, salary: 323.9, overtime: 6 },
  { name: "長野県", short: "長", row: 7, col: 11, jobRatio: 1.58, beds: 1113.14, nurses: 1252.4, salary: 326.8, overtime: 8 },
  { name: "岐阜県", short: "岐", row: 7, col: 10, jobRatio: 2.63, beds: 997.44, nurses: 1028.7, salary: 306.7, overtime: 7 },
  { name: "静岡県", short: "静", row: 9, col: 11, jobRatio: 2.51, beds: 1013.67, nurses: 1045.0, salary: 320.4, overtime: 6 },
  { name: "愛知県", short: "愛", row: 8, col: 10, jobRatio: 2.97, beds: 866.7, nurses: 968.3, salary: 330.5, overtime: 7 },
  { name: "三重県", short: "三", row: 9, col: 9, jobRatio: 2.35, beds: 1105.94, nurses: 1142.7, salary: 324.1, overtime: 5 },
  { name: "滋賀県", short: "滋", row: 8, col: 9, jobRatio: 1.76, beds: 978.72, nurses: 994.7, salary: 320.1, overtime: 8 },
  { name: "京都府", short: "京", row: 8, col: 8, jobRatio: 2.13, beds: 1257.45, nurses: 1206.9, salary: 350.4, overtime: 6 },
  { name: "大阪府", short: "阪", row: 9, col: 8, jobRatio: 2.03, beds: 1174.28, nurses: 1029.4, salary: 337.4, overtime: 4 },
  { name: "兵庫県", short: "兵", row: 8, col: 7, jobRatio: 1.99, beds: 1187.68, nurses: 1139.0, salary: 338.2, overtime: 7 },
  { name: "奈良県", short: "奈", row: 10, col: 9, jobRatio: 2.54, beds: 1236.8, nurses: 1192.6, salary: 327.4, overtime: 6 },
  { name: "和歌山県", short: "和", row: 10, col: 8, jobRatio: 1.66, beds: 1405.55, nurses: 1361.8, salary: 322.0, overtime: 6 },
  { name: "鳥取県", short: "鳥", row: 8, col: 6, jobRatio: 1.9, beds: 1502.24, nurses: 1509.4, salary: 301.2, overtime: 7 },
  { name: "島根県", short: "島", row: 8, col: 5, jobRatio: 2.18, beds: 1489.9, nurses: 1414.2, salary: 286.9, overtime: 8 },
  { name: "岡山県", short: "岡", row: 9, col: 6, jobRatio: 2.09, beds: 1441.42, nurses: 1380.2, salary: 314.7, overtime: 6 },
  { name: "広島県", short: "広", row: 9, col: 5, jobRatio: 1.76, beds: 1349.35, nurses: 1281.0, salary: 331.6, overtime: 4 },
  { name: "山口県", short: "山", row: 9, col: 4, jobRatio: 1.96, beds: 1857.24, nurses: 1447.4, salary: 312.9, overtime: 5 },
  { name: "徳島県", short: "徳", row: 11, col: 7, jobRatio: 2.4, beds: 1909.9, nurses: 1417.5, salary: 311.1, overtime: 5 },
  { name: "香川県", short: "香", row: 10, col: 7, jobRatio: 2.05, beds: 1517.0, nurses: 1339.9, salary: 301.2, overtime: 7 },
  { name: "愛媛県", short: "媛", row: 10, col: 6, jobRatio: 2.37, beds: 1564.92, nurses: 1390.4, salary: 298.1, overtime: 5 },
  { name: "高知県", short: "高", row: 11, col: 6, jobRatio: 1.34, beds: 2364.21, nurses: 1757.8, salary: 302.9, overtime: 6 },
  { name: "福岡県", short: "福", row: 10, col: 3, jobRatio: 1.54, beds: 1580.63, nurses: 1306.4, salary: 306.9, overtime: 3 },
  { name: "佐賀県", short: "佐", row: 10, col: 2, jobRatio: 1.79, beds: 1777.19, nurses: 1496.6, salary: 308.8, overtime: 6 },
  { name: "長崎県", short: "長", row: 11, col: 2, jobRatio: 1.78, beds: 1981.1, nurses: 1528.0, salary: 321.5, overtime: 3 },
  { name: "熊本県", short: "熊", row: 11, col: 3, jobRatio: 2.17, beds: 1867.8, nurses: 1475.7, salary: 291.2, overtime: 6 },
  { name: "大分県", short: "分", row: 10, col: 4, jobRatio: 2.0, beds: 1788.05, nurses: 1474.4, salary: 290.5, overtime: 5 },
  { name: "宮崎県", short: "宮", row: 12, col: 4, jobRatio: 1.99, beds: 1715.26, nurses: 1477.9, salary: 282.3, overtime: 3 },
  { name: "鹿児島県", short: "鹿", row: 12, col: 3, jobRatio: 1.96, beds: 2037.78, nurses: 1575.9, salary: 284.2, overtime: 4 },
  { name: "沖縄県", short: "沖", row: 12, col: 1, jobRatio: 2.02, beds: 1286.24, nurses: 1247.9, salary: 291.6, overtime: 5 }
];

// 起動時にプルダウンに47都道府県を自動セット
window.onload = function() {
  const select = document.getElementById("prefSelect");
  prefData.forEach(p => {
    const option = document.createElement("option");
    option.value = p.name;
    option.textContent = p.name;
    if (p.name === "愛知県") option.selected = true;
    select.appendChild(option);
  });
  calculate();
};

// 求人倍率に応じたタイル色を返す関数
function getTileColor(ratio) {
  if (ratio >= 2.6) return { bg: "#d95f02", text: "white" };
  if (ratio >= 2.2) return { bg: "#fc8d62", text: "white" };
  if (ratio >= 1.8) return { bg: "#fed976", text: "#333" };
  return { bg: "#ffffcc", text: "#333" };
}

function calculate() {
  // 1. 入力値の取得
  const selectedName = document.getElementById("prefSelect").value;
  const wSalary = Number(document.getElementById("weightSalary").value);
  const wOvertime = Number(document.getElementById("weightOvertime").value);
  const wContrib = Number(document.getElementById("weightContrib").value);

  // 2. 全都道府県のスコアと不足数を計算
  const results = prefData.map(p => {
    const standardNurses = 0.58 * p.beds + 443;
    const shortage = Math.round(standardNurses - p.nurses);
    const score = ((p.salary / 10) * wSalary) + ((15 - p.overtime) * 2 * wOvertime) + (p.jobRatio * 10 * wContrib);
    return { ...p, standardNurses, shortage, score: Math.round(score) };
  });

  // ランキング用にスコア順コピーを作成
  const ranked = [...results].sort((a, b) => b.score - a.score);

  // ランキング表示
  let rankingHTML = "<h3>おすすめ地域ランキング</h3><ol>";
  ranked.slice(0, 3).forEach(r => {
    rankingHTML += `<li><strong>${r.name}</strong>（スコア: ${r.score}点 / 求人倍率: ${r.jobRatio}倍）</li>`;
  });
  rankingHTML += "</ol>";
  document.getElementById("rankingArea").innerHTML = rankingHTML;

  // 3. タイル地図の描画
  const mapContainer = document.getElementById("tileMap");
  mapContainer.innerHTML = "";
  results.forEach(p => {
    const tile = document.createElement("div");
    tile.className = "tile" + (p.name === selectedName ? " selected" : "");
    tile.style.gridRow = p.row;
    tile.style.gridColumn = p.col;
    
    const colors = getTileColor(p.jobRatio);
    tile.style.backgroundColor = colors.bg;
    tile.style.color = colors.text;
    tile.innerHTML = `<span>${p.short}</span><span style="font-size:9px;">${p.jobRatio}</span>`;
    tile.title = `${p.name}（有効求人倍率: ${p.jobRatio}倍）`;

    tile.onclick = () => {
      document.getElementById("prefSelect").value = p.name;
      calculate();
    };
    mapContainer.appendChild(tile);
  });

  // 4. 選択された県の詳細シミュレーション
  const target = results.find(r => r.name === selectedName);
  const salaryMan = (target.salary / 10).toFixed(1);
  let adviceHTML = `<h3>【${target.name}】の診断結果</h3>`;
  adviceHTML += `<p>有効求人倍率：<strong>${target.jobRatio}倍</strong> ／ 月平均給与：<strong>約${salaryMan}万円</strong> ／ 月平均残業：<strong>${target.overtime}時間</strong></p>`;

  if (target.shortage > 0) {
    adviceHTML += `<p>病床数に対する標準値より <strong>約${target.shortage}人（10万人あたり）不足</strong>しています。<br>`;
    adviceHTML += `あなたがこの地域で働くことで、地域の医療体制を支える大きな力になります！</p>`;
  } else {
    adviceHTML += `<p>病床数に対する看護師数は全国平均以上の水準です。</p>`;
  }

  document.getElementById("adviceArea").innerHTML = adviceHTML;
}