
// category: work=実務 / personal=個人開発 / learning=学習中 / school=訓練校時代
/** @type {{ name: string, category: "work" | "personal" | "learning" | "school", img: string, note: string }[]} */
const SKILLS = [
  { name: "Python / Django", category: "work", img: "img/Python.png", note: "基幹システム連携基盤の検証・修正" },
  { name: "Prefect", category: "work", img: "", note: "ワークフローによる定期データ連携" },
  { name: "SQL・DB連携", category: "work", img: "", note: "複数パッケージ間の連携調査と検証" },
  { name: "テスト設計・ログ解析", category: "work", img: "", note: "QA約3年の経験を実務でも活用" },
  { name: "Django（業務アプリ）", category: "personal", img: "img/Python.png", note: "提供票・請求計算・国保連CSV出力" },
  { name: "Slack API / Block Kit", category: "personal", img: "", note: "担当通知・日報催促・日報登録モーダル" },
  { name: "React", category: "personal", img: "", note: "施設紹介ページへの組み込み" },
  { name: "AWS（EC2 / S3）", category: "personal", img: "", note: "実験サーバーの運用・コスト意識" },
  { name: "HTML / CSS / JavaScript", category: "personal", img: "img/JavaScript_log.png", note: "このポートフォリオ自体も含む" },
  { name: "Rust", category: "learning", img: "", note: "学習リポジトリで自己学習中" },
  { name: "Java", category: "school", img: "img/java_log.png", note: "職業訓練校で学習、Java Bronze取得" },
  { name: "Javaサーブレット / Tomcat", category: "school", img: "img/tomcat_log.png", note: "職業訓練校で学習" },
  { name: "HTML5 / CSS3", category: "school", img: "img/html5_log.png", note: "職業訓練校で学習" },
  { name: "Unity / C#", category: "school", img: "img/untiy_log.png", note: "職業訓練校で学習" },
  { name: "C++", category: "school", img: "img/c_log.png", note: "職業訓練校で学習" },
];

/** @type {Record<"work" | "personal" | "learning" | "school", string>} */
const CATEGORY_LABELS = {
  work: "実務",
  personal: "個人開発",
  learning: "学習中",
  school: "訓練校時代",
};

const HISTORY = [
  { period: "2023年3月〜2023年7月", text: "スマートフォンゲームの第三者検証" },
  { period: "2023年4月〜2023年10月", text: "BtoB向け検証（携帯キャリア）" },
  { period: "2023年8月〜", text: "銀行受付タブレット端末テスト検証（終了年月は旧版表記が逆転していたため要確認）" },
  { period: "2023年11月〜2024年3月", text: "カメラの連携モバイルアプリの検証" },
  { period: "2024年5月〜2024年7月", text: "車載端末のシステムテスト検証" },
  { period: "2025年", text: "職業訓練校でプログラミングを学び、Java Bronzeを取得。旧ポートフォリオを作成" },
  { period: "2026年2月〜", text: "株式会社メタヴィーブへ入社。常駐先で基幹システム連携基盤（Django / Prefect）の検証から入り、修正にも関与" },
  { period: "2026年〜", text: "母の介護施設「民の家」向けサービス提供票・請求システムを学習を兼ねて開発・運用" },
];