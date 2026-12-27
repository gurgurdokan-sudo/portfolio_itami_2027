// category: work=実務 / personal=個人開発 / learning=学習中 / school=訓練校時代
const CATEGORY_LABELS = {
  work: "実務",
  personal: "個人開発",
  learning: "学習中",
  school: "訓練校時代",
};

const SKILLS = [
  {
    name: "Python / Django",
    category: "work",
    icon: "python-django",
    note: "基幹システム連携基盤の検証・修正",
  },
  {
    name: "Prefect",
    category: "work",
    icon: "prefect",
    note: "ワークフローによる定期データ連携",
  },
  {
    name: "SQL・DB連携",
    category: "work",
    icon: "sql-db",
    note: "複数パッケージ間の連携調査と検証",
  },
  {
    name: "テスト設計・ログ解析",
    category: "work",
    icon: "qa-log",
    note: "QA約3年の経験を実務でも活用",
  },
  {
    name: "Django（業務アプリ）",
    category: "personal",
    icon: "django-app",
    note: "提供票・請求計算・国保連CSV出力",
  },
  {
    name: "Slack API / Block Kit",
    category: "personal",
    icon: "slack",
    note: "担当通知・日報催促・日報登録モーダル",
  },
  {
    name: "React",
    category: "personal",
    icon: "react",
    note: "施設紹介ページへの組み込み",
  },
  {
    name: "AWS（EC2 / S3）",
    category: "personal",
    icon: "aws",
    note: "実験サーバーの運用・コスト意識",
  },
  {
    name: "HTML / CSS / JavaScript",
    category: "personal",
    icon: "html-css-js",
    note: "このポートフォリオ自体も含む",
  },
  {
    name: "Rust",
    category: "learning",
    icon: "rust",
    note: "学習リポジトリで自己学習中",
  },
  {
    name: "Java",
    category: "school",
    icon: "java",
    note: "職業訓練校で学習、Java Bronze取得",
  },
  {
    name: "Javaサーブレット / Tomcat",
    category: "school",
    icon: "tomcat",
    note: "職業訓練校で学習",
  },
  {
    name: "HTML5 / CSS3",
    category: "school",
    icon: "html5-css3",
    note: "職業訓練校で学習",
  },
  {
    name: "Unity / C#",
    category: "school",
    icon: "unity",
    note: "職業訓練校で学習",
  },
  {
    name: "C++",
    category: "school",
    icon: "cpp",
    note: "職業訓練校で学習",
  },
];

const QUALIFICATIONS = [
  { id: "jstqb", code: "QA", name: "JSTQB", subtitle: "テスト技術者資格" },
  {
    id: "java-bronze",
    code: "JB",
    name: "Java Bronze",
    subtitle: "Oracle Certified Java Programmer",
  },
  {
    id: "it-passport",
    code: "IP",
    name: "ITパスポート",
    subtitle: "情報処理技術者試験",
  },
];

const HISTORY = [
  { period: "2023年3月〜2023年7月", text: "スマートフォンゲームの第三者検証" },
  { period: "2023年4月〜2023年10月", text: "BtoB向け検証（携帯キャリア）" },
  {
    period: "2023年8月〜",
    text: "銀行受付タブレット端末テスト検証",
    note: "QA経験を活かし、テスト設計・ログ解析・不具合報告を担当",
  },
  {
    period: "2023年11月〜2024年3月",
    text: "カメラの連携モバイルアプリの検証",
  },
  { period: "2024年5月〜2024年7月", text: "車載端末のシステムテスト検証" },
  {
    period: "2025年",
    text: "職業訓練校でプログラミングを学び、Java Bronzeを取得。旧ポートフォリオを作成",
  },
  {
    period: "2026年2月〜",
    text: "株式会社メタヴィーブへ入社。常駐先で基幹システム連携基盤（Django / Prefect）の検証から入り、修正にも関与",
  },
  {
    period: "2026年〜",
    text: "母の介護施設「民の家」向けサービス提供票・請求システムを学習を兼ねて開発・運用",
  },
];

const TAMINOIE_LAYERS = [
  {
    id: "django",
    label: "業務コア",
    title: "サービス提供票・国保連CSV",
    summary:
      "介護現場の月次業務を段階的にシステム化し、手作業による計算ミスと転記負担を削減。",
    points: [
      "提供票の作成・編集管理",
      "介護保険の請求計算ロジック",
      "国保連CSV出力・利用者負担請求",
      "利用者・サービス等のマスタ管理",
    ],
    stack: "Django · SQL · CSV",
  },
  {
    id: "slack",
    label: "現場連携",
    title: "Slack 通知・日報モーダル",
    summary:
      "日々のシフト確認と日報記録を、現場スタッフが使い慣れたSlack上で完結。",
    points: [
      "当日の担当通知を自動送信",
      "未提出スタッフへの日報催促",
      "Block Kit モーダルからの日報登録",
    ],
    stack: "Slack API · Block Kit · cron",
  },
  {
    id: "web",
    label: "公開・基盤",
    title: "施設紹介ページ・AWS運用",
    summary:
      "コストを抑えた単一EC2構成で安定稼働させつつ、公開API経由で最新情報を表示。",
    points: [
      "施設紹介ページへReactを組み込み",
      "公開APIから「施設の様子」を取得表示",
      "EC2 1台・S3・証明書自動更新で運用",
    ],
    stack: "React · AWS EC2 · S3",
  },
];

const ARCHIVE_LINKS = [
  {
    title: "旧ポートフォリオ（トップ）",
    href: "https://gurgurdokan-sudo.github.io/portfolio_itami/",
    subject: "Archive Top",
  },
  {
    title: "Java 学習記録",
    href: "https://gurgurdokan-sudo.github.io/portfolio_itami/java_sutdy.html",
    subject: "Java",
  },
  {
    title: "Python 学習記録",
    href: "https://gurgurdokan-sudo.github.io/portfolio_itami/python_sutdy.html",
    subject: "Python",
  },
  {
    title: "Javaサーブレット 学習記録",
    href: "https://gurgurdokan-sudo.github.io/portfolio_itami/javaServlet_sutdy.html",
    subject: "Servlet",
  },
  {
    title: "Unity 学習記録",
    href: "https://gurgurdokan-sudo.github.io/portfolio_itami/untiy_sutdy.html",
    subject: "Unity",
  },
];
