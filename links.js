/* =========================================================
   リンク一覧ファイル（ポータルの中身はすべてここで決まります）
   ---------------------------------------------------------
   ・editor.html（リンク編集ツール）を使うと、フォームで
     追加・編集してこのファイルを書き出せます。
   ・直接書き換える場合は、APPS の { ... } を1つコピーして
     中身を変えるだけでOKです（最後の , を忘れずに）。
   最終更新: 2026-12-06
   ========================================================= */

// サイト全体の設定
const SITE = {
  title: "情報科 アプリのひろば",
  subtitle: "授業で使うWebアプリをまとめました。気になるものから開いてみよう！",
  footer: "情報科",
  newDays: 30 // 追加日からこの日数のあいだ「NEW」マークを表示
};

// カテゴリ（絞り込みボタンになります。color はカードの色）
const CATEGORIES = [
  { name: "情報Ⅰ", color: "#3B82C4" },
  { name: "プログラミング", color: "#5b8def" },
  { name: "共通テスト対策", color: "#3E9B6B" },
  { name: "その他", color: "#8A6FC2" },
  { name: "デジタル化", color: "#5b8def" },
  { name: "コンピュータの仕組み", color: "#5B8DEF" },
  { name: "ネットワーク", color: "#5B8DEF" },
  { name: "データの活用", color: "#5B8DEF" },
  { name: "情報デザイン", color: "#5B8DEF" }
];

// アプリ一覧（上から順に表示されます）
//   title       : アプリ名
//   url         : リンク先
//   description : ひとこと説明
//   category    : 上の CATEGORIES の name のどれか
//   icon        : 絵文字1つ
//   added       : 追加日（"2026-11-02" の形。NEWマークに使います。空でもOK）
const APPS = [
  {
    title: "プロトメーカー",
    url: "https://a-atsu-lab.github.io/protomaker.html",
    description: "アプリの企画・デザインをして、AIへの指示文書を作成できるアプリです。",
    category: ["情報デザイン"],
    icon: "💻",
    added: "2026-11-03"
  },
  {
    title: "かたちラボ3D",
    url: "https://a-atsu-lab.github.io/3d-cad.html",
    description: "3D CADソフトです。",
    category: "情報デザイン",
    icon: "🎨",
    added: "2026-12-05"
  },
  {
    title: "音のデジタル化",
    url: "https://a-atsu-lab.github.io/oto-digital.html",
    description: "標本化周波数と量子化ビット数を変化させて、波形や音質の変化をみよう。",
    category: ["デジタル化"],
    icon: "💻",
    added: "2026-12-04"
  },
  {
    title: "声でつくるコース",
    url: "https://a-atsu-lab.github.io/voice-course.html",
    description: "自分の声を録音して、コースを作り、ゲームをプレイしてみましょう。",
    category: ["デジタル化"],
    icon: "🎮",
    added: "2026-12-04"
  },
  {
    title: "画像のデジタル化（ドット絵）",
    url: "https://a-atsu-lab.github.io/image-digital.html",
    description: "ドット絵を描きながら、画素のデータ量を考えてみよう。",
    category: ["デジタル化"],
    icon: "💻",
    added: "2026-12-05"
  },
  {
    title: "データ運びゲーム",
    url: "https://a-atsu-lab.github.io/chache-game.html",
    description: "キャッシュメモリへのヒット率を実感するゲームです。",
    category: ["コンピュータの仕組み"],
    icon: "📚",
    added: "2026-11-03"
  },
  {
    title: "CPUシミュレーター",
    url: "https://a-atsu-lab.github.io/cpu-simulator.html",
    description: "CPUの動きを試せます。",
    category: ["コンピュータの仕組み"],
    icon: "📚",
    added: "2026-11-03"
  },
  {
    title: "論理回路シミュレーター",
    url: "https://a-atsu-lab.github.io/logic-circuit-simulator.html",
    description: "論理回路を作るアプリです。",
    category: ["コンピュータの仕組み"],
    icon: "💻",
    added: "2026-11-03"
  },
  {
    title: "自販機を直そう",
    url: "https://a-atsu-lab.github.io/vending-machine.html",
    description: "自販機の故障を修理するというストーリーの自学用プログラミング教材です。Pythonモードと共通テスト用言語モードがあります。",
    category: "プログラミング",
    icon: "💻",
    added: "2026-11-03"
  },
  {
    title: "センサロボ・チャレンジ",
    url: "https://a-atsu-lab.github.io/sensor-robo.html",
    description: "ビジュアルプログラミングのアプリです。",
    category: ["プログラミング"],
    icon: "💻",
    added: "2026-11-02"
  },
  {
    title: "pystep",
    url: "https://a-atsu-lab.github.io/pystep.html",
    description: "Pythonの学習アプリです。Pythonだけでなく、共通テスト用の言語表記やフローチャートも表示できます。",
    category: ["プログラミング"],
    icon: "💻",
    added: "2026-11-03"
  },
  {
    title: "プログラムよみとき道場１（基礎編）",
    url: "https://a-atsu-lab.github.io/pro-yomitoki-v1.html",
    description: "共通テスト用の言語表記のプログラミング練習問題です。スマホでもできます。入試まで使ってください。とにかくプログラムを読みまくりましょう。",
    category: "プログラミング,共通テスト対策",
    icon: "📝",
    added: "2026-11-04"
  },
  {
    title: "プログラムよみとき道場２（応用編）",
    url: "https://a-atsu-lab.github.io/pro-yomitoki-v2.html",
    description: "共テや情報関係基礎のような問題にしました。",
    category: "プログラミング,共通テスト対策",
    icon: "📝",
    added: "2026-11-25"
  },
  {
    title: "プログラムよみとき道場３（文章からよみとく）",
    url: "https://a-atsu-lab.github.io/pro-yomitoki-v3.html",
    description: "文章を読みながらプログラムをイメージする力をつけるための問題を意識しました。",
    category: "プログラミング,共通テスト対策",
    icon: "📝",
    added: "2026-12-03"
  },
  {
    title: "フローチャートよみとき道場１",
    url: "https://a-atsu-lab.github.io/flow-yomitoki-v1.html",
    description: "フローチャートでプログラムの流れを辿ってみましょう。プログラムの構造を理解する力がつきます。",
    category: ["プログラミング","共通テスト対策"],
    icon: "📝",
    added: "2026-11-04"
  },
  {
    title: "探索と整列（レッスン）",
    url: "https://a-atsu-lab.github.io/isearch-sort-lesson.html",
    description: "探索と整列の自学用教材です。",
    category: "プログラミング",
    icon: "📚",
    added: "2026-12-05"
  },
  {
    title: "ネットワーク図鑑",
    url: "https://a-atsu-lab.github.io/network.html",
    description: "ネットワークのしくみや通信の流れをまとめました。",
    category: ["ネットワーク"],
    icon: "📚",
    added: "2026-11-06"
  },
  {
    title: "データの活用（レッスン）",
    url: "https://a-atsu-lab.github.io/data-lesson.html",
    description: "データの活用の自学用教材です。",
    category: "データの活用",
    icon: "📚",
    added: "2026-12-05"
  },
  {
    title: "データ分析ラボ",
    url: "https://a-atsu-lab.github.io/data-lab.html",
    description: "データの整理からやります。相関分析や回帰分析で、データを予測しましょう。",
    category: ["データの活用"],
    icon: "📈",
    added: "2026-12-03"
  }
];
