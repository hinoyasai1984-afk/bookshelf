/*
 * 本棚に本を追加するには、下の books 配列に1件足すだけでよい。
 * 必須: id, title, url, category, description, color(ライト表示時の背表紙色), colorDark(ダーク表示時の背表紙色)
 * 幅・高さは title から自動計算されるので指定不要(自然にばらつく)。
 */
const books = [
  {
    id: "ibm-confluent-book",
    title: "IBM Confluent 入門",
    subtitle: "リアルタイムデータで企業のAIを動かす",
    url: "https://hinoyasai1984-afk.github.io/ibm-confluent-book/",
    category: "IT",
    description: "IBMが2026年3月に買収を完了したデータストリーミング基盤Confluentを、買収の背景とお客様の課題(営業)、Kafkaの基礎・製品構成・AIエージェント連携・IBM製品との統合(技術)、BMW・Citizens Bank・JR東日本などの公開事例、EAM・MES・保全資材をつなぐ製造業向けユースケース設計まで16章で読む。公開情報ベースの学習ノート。スライド付録付き。",
    color: "#3B5A8C",
    colorDark: "#D9B45E"
  },
  {
    id: "german-reich-book",
    title: "ドイツ帝国史",
    subtitle: "神聖ローマ帝国から第三帝国まで",
    url: "https://hinoyasai1984-afk.github.io/german-reich-book/",
    category: "歴史",
    description: "「ライヒ」と呼ばれた三つの帝国の千年史。オットー大帝の戴冠、叙任権闘争、金印勅書、宗教改革と三十年戦争、帝国の解散から、ビスマルクのドイツ帝国と第一次世界大戦、ヴァイマル共和国、第三帝国の成立と崩壊までを15章で読む。三つの帝国の比較・年表・確認問題・用語ミニ辞典付き。",
    color: "#3E5568",
    colorDark: "#D7B06A"
  },
  {
    id: "markets-linkage-book",
    title: "金利・為替・株・債券のつながり",
    subtitle: "相関を生むドライバーを読む",
    url: "https://hinoyasai1984-afk.github.io/markets-linkage-book/",
    category: "経済",
    description: "金利・債券・為替・株式の4つの市場がどう連動し、その相関が何によって生まれ、どんなときに崩れるのかを学ぶ。円安が日経平均をどれだけ押し上げているかのデータ分析と、2027年に向けたアナリストの見通し・リスク認識、確認問題・用語ミニ辞典付き。",
    color: "#233B6E",
    colorDark: "#E0AC55"
  },
  {
    id: "yuho-book",
    title: "喩えの技法",
    subtitle: "文学的表現における喩法の類型と実例",
    url: "https://hinoyasai1984-afk.github.io/yuho-book/",
    category: "文学",
    description: "直喩・隠喩・擬人法・換喩・提喩・諷喩(寓喩)・引喩・声喩(オノマトペ)・見立てまで、喩法の類型を『平家物語』『方丈記』から漱石・川端・賢治・中也までの実例で読み解く。練習問題付きの12章。",
    color: "#B2452C",
    colorDark: "#E58A6F"
  },
  {
    id: "api-rp-book",
    title: "API RP 580・581",
    subtitle: "リスクベース検査の誕生と進化",
    url: "https://hinoyasai1984-afk.github.io/api-rp-book/",
    category: "技術書",
    description: "1960〜90年代の重大事故急増から生まれたRBI(リスクベース検査)規格API RP 580・581の誕生と改訂の歴史(1996年581初版〜2025年第4版と業界論争)、日本国内のJSME S CA1という並行発展までを10章で読む。",
    color: "#1F5C86",
    colorDark: "#6FB4E0"
  },
  {
    id: "rcm-primer",
    title: "信頼性中心保全(RCM)入門",
    subtitle: "故障物理と根本原因から保全を考える",
    url: "https://hinoyasai1984-afk.github.io/rcm-primer-book/",
    category: "技術書",
    description: "RCM誕生の経緯(Nowlan & Heap 1978年報告書)、保全戦略の全体像とP-Fカーブ、SAE JA1011の7つの質問、FMEA、故障物理(バスタブカーブ・ワイブル分布)、隠れた故障のロジック、根本原因分析(5 Whys・特性要因図・FTA)、小規模現場での実践までを10章で読む。",
    color: "#A8422B",
    colorDark: "#E08267"
  },
  {
    id: "claude-cowork",
    title: "Claude Cowork入門",
    subtitle: "個人と組織のためのAIコワーカー",
    url: "https://hinoyasai1984-afk.github.io/claude-cowork-book/",
    category: "技術書",
    description: "Claude Coworkの位置づけ、Claude Codeとの関係、ファイル操作・ツール連携・スケジュール実行タスク・業務システム連携から、個人と組織それぞれの活用の勘所までを11章で読む。",
    color: "#9C5B24",
    colorDark: "#D99A5C"
  },
  {
    id: "rekishi-tetsugaku",
    title: "歴史哲学の系譜",
    subtitle: "アウグスティヌスから現在まで",
    url: "https://hinoyasai1984-afk.github.io/rekishi-tetsugaku-book/",
    category: "思想史",
    description: "アウグスティヌスからヘーゲル、マルクス、E.H.カー、物語論を経て現在に至る歴史哲学の変遷を11章で読む。",
    color: "#7A2E3A",
    colorDark: "#D07A88"
  },
  {
    id: "gender-history",
    title: "ジェンダー史の変遷",
    subtitle: "女性史からジェンダー史へ",
    url: "https://hinoyasai1984-afk.github.io/gender-history-book/",
    category: "思想史",
    description: "ボーヴォワールから女性史の確立、ジョーン・スコットの転回、クィア史、インターセクショナリティを経て現在に至るジェンダー史の変遷を11章で読む。",
    color: "#7A3B66",
    colorDark: "#D98CC0"
  },
  {
    id: "prompt-engineering",
    title: "プロンプトエンジニアリング基礎",
    subtitle: "伝わる指示の設計技法",
    url: "https://hinoyasai1984-afk.github.io/prompt-engineering-book/",
    category: "技術書",
    description: "明確さと具体性、Few-shot、Chain-of-Thought、構造化出力からハルシネーション対策・プロンプトインジェクション対策までを11章で読む。",
    color: "#34507D",
    colorDark: "#7FA0D6"
  },
  {
    id: "context-engineering",
    title: "コンテキストエンジニアリング基礎",
    subtitle: "モデルに何を見せるかの設計技法",
    url: "https://hinoyasai1984-afk.github.io/context-engineering-book/",
    category: "技術書",
    description: "コンテキストウィンドウという有限資源から、プロンプトキャッシュ、RAG、コンパクション、メモリ、サブエージェントによる分離までを11章で読む。",
    color: "#1F6E64",
    colorDark: "#6ABFAF"
  },
  {
    id: "loop-engineering",
    title: "ループエンジニアリング基礎",
    subtitle: "考えて・動いて・確かめる仕組みの設計技法",
    url: "https://hinoyasai1984-afk.github.io/loop-engineering-book/",
    category: "技術書",
    description: "エージェントループの基本構造、停止理由の読み方、並列ツール呼び出し、Human-in-the-loop、タスクバジェット、マルチエージェントまでを11章で読む。",
    color: "#3A5A82",
    colorDark: "#85A9D4"
  },
  {
    id: "optimization",
    title: "制約付き数理最適化基礎",
    subtitle: "MILPとソルバー、LLM活用の技法",
    url: "https://hinoyasai1984-afk.github.io/optimization-book/",
    category: "技術書",
    description: "決定変数・目的関数・制約条件の基礎から、MILP定式化の技法、分枝限定法の仕組み、商用・オープンソースソルバーの技術比較、LLMによる定式化調整支援、設備更新・シフト・配送計画のケーススタディまでを12章で読む。",
    color: "#B65C21",
    colorDark: "#E08A45"
  },
  {
    id: "cplex-opl",
    title: "CPLEX Optimization Studio 基礎と応用",
    subtitle: "OPL・oplrun・docplexを実コマンドで学ぶ",
    url: "https://hinoyasai1984-afk.github.io/cplex-opl-book/",
    category: "技術書",
    description: "IBM ILOG CPLEX Optimization Studioの製品利用のエントリーポイント。インストール・OPL(.mod/.dat)・IDE実行・コマンドライン(oplrun)・CPLEX Interactive Optimizer・Python API(docplex)・CP Optimizer入門・infeasibleの診断とパラメータチューニングの基礎までを、実コマンドとアウトプット例つきで13章にまとめる。",
    color: "#2B6E4F",
    colorDark: "#74CC9C"
  },
  {
    id: "centum-vp-book",
    title: "CENTUM VP読本",
    subtitle: "分散制御システムという発明、50年の進化",
    url: "https://hinoyasai1984-afk.github.io/centum-vp-book/",
    category: "技術書",
    description: "横河電機が1975年に世界初のDCS(分散制御システム)として発表したCENTUMの誕生から、CENTUM VPのシステムアーキテクチャ(HIS・FCS・Vnet/IP)、サイバーセキュリティ対応、OpreXブランド戦略、誕生50周年の2025年発売Release 7(操業の自律化)、業界導入実績までを10章で読む。",
    color: "#1B7A72",
    colorDark: "#4FC4B8"
  },
  {
    id: "kant-book",
    title: "純粋理性批判 読解ノート",
    subtitle: "理性はどこまで届くか",
    url: "https://hinoyasai1984-afk.github.io/kant-book/",
    category: "思想史",
    description: "カント『純粋理性批判』(1781/1787年)を、コペルニクス的転回・超越論的感性論(空間と時間)・分析論(カテゴリーと図式論)・弁証論(誤謬推理・二律背反・神の存在論証批判)という骨格に沿って、三批判書の体系への展望までを12章で読む。",
    color: "#1D3F72",
    colorDark: "#6E9BD8"
  }
];

const THEME_KEY = "bookshelf:theme";
const BOOKS_PER_ROW = 6;

function hashStr(s){
  let h = 0;
  for (let i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) >>> 0; }
  return h;
}

function chunk(arr, size){
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function buildSpine(book){
  const h = hashStr(book.title);
  const height = 210 + (h % 56);          // 210–265px
  const width = 56 + ((h >> 4) % 22);      // 56–77px
  const tilt = ((h >> 8) % 5) - 2;         // -2〜2度、わずかな傾き

  const a = document.createElement("a");
  a.className = "spine";
  a.href = book.url;
  a.style.setProperty("--spine-color", book.color);
  a.style.setProperty("--spine-color-dark", book.colorDark || book.color);
  a.style.height = height + "px";
  a.style.width = width + "px";
  a.style.setProperty("--tilt", tilt + "deg");
  a.setAttribute("aria-label", book.title + "。" + book.category + "。" + book.description);
  a.title = book.title + " ― " + book.description;

  a.innerHTML =
    '<span class="spine-band top"></span>' +
    '<span class="spine-title">' + book.title + '</span>' +
    '<span class="spine-tag">' + book.category + '</span>' +
    '<span class="spine-band bottom"></span>';

  return a;
}

function render(){
  const shelf = document.getElementById("shelf");
  shelf.innerHTML = "";
  const rows = chunk(books, BOOKS_PER_ROW);
  rows.forEach((rowBooks) => {
    const row = document.createElement("div");
    row.className = "shelf-row";
    const spines = document.createElement("div");
    spines.className = "spines";
    rowBooks.forEach((book) => spines.appendChild(buildSpine(book)));
    row.appendChild(spines);
    const plank = document.createElement("div");
    plank.className = "plank";
    row.appendChild(plank);
    shelf.appendChild(row);
  });

  if (books.length === 0){
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "まだ本がありません。";
    shelf.appendChild(empty);
  }
}

function applyTheme(mode){
  if (mode === "dark" || mode === "light"){
    document.documentElement.setAttribute("data-theme", mode);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  localStorage.setItem(THEME_KEY, mode || "");
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "";
  const next = cur === "dark" ? "light" : cur === "light" ? "" : "dark";
  applyTheme(next);
});

function copyPageLink(btn) {
  const url = window.location.href;
  const onDone = () => {
    const original = btn.textContent;
    btn.textContent = "✓";
    setTimeout(() => { btn.textContent = original; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(onDone).catch(() => fallbackCopy(url, onDone));
  } else {
    fallbackCopy(url, onDone);
  }
}
function fallbackCopy(text, onDone) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) { /* clipboard unavailable */ }
  document.body.removeChild(ta);
  onDone();
}
document.getElementById("share-link").addEventListener("click", (e) => copyPageLink(e.currentTarget));

applyTheme(localStorage.getItem(THEME_KEY) || "");
render();
