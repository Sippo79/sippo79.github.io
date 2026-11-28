// ============================================================
// [DEPRECATED] このファイルは廃止予定です
//
// GPU GUIDE は shared/affiliate/affiliate-master.json を参照する
// 方式へ移行しました（gpu-detail.js / script.js を参照）。
//
// このファイルは以下の安全確認が取れたあとに削除してください：
//   1. GitHub Pages 上で affiliate-master.json の fetch が成功すること
//   2. GPU詳細ページの購入リンクが正常に表示されること
//   3. game-pc-guide / pc-build-check の動作に影響がないこと
//
// 現時点では後方互換のため window.gpuAffiliateLinks の設定を残しています。
// script.js の旧方式関数（getGpuAffiliateLink 等）はこのデータを参照しますが、
// gpu-detail.js は新方式（masterData）を使っているため実質未参照です。
//
// 2026-11-21: Amazon の amzn.to 短縮URLは旧アソシエイトID（sippo79-22）が中に固定されて
// いたため空にしました。Amazonリンクは共通基盤が affiliate-config.js のIDで生成します。
// ============================================================

const gpuAffiliateLinks = {
  "RTX 3060": createEmptyAffiliateLinks(),
  "RTX 3060 Ti": createEmptyAffiliateLinks(),
  "RTX 3070": createEmptyAffiliateLinks(),
  "RTX 3070 Ti": createEmptyAffiliateLinks(),
  "RTX 3080": createAffiliateLinks({
    rakuten: "https://a.r10.to/hPTDw0",
    amazon: "",
    yahoo: "https://yahoo.jp/4pmjAN",
  }),
  "RTX 4060": createAffiliateLinks({
    rakuten: "https://a.r10.to/hkGGfE",
    amazon: "",
    yahoo: "https://yahoo.jp/JsWemN",
  }),
  "RTX 4060 Ti": createAffiliateLinks({
    rakuten: "https://a.r10.to/hFAAqX",
    amazon: "",
    yahoo: "https://yahoo.jp/9iTRo9",
  }),
  "RTX 4070": createAffiliateLinks({
    rakuten: "https://a.r10.to/h5lQoZ",
    amazon: "",
    yahoo: "https://yahoo.jp/ifhvFWv",
  }),
  "RTX 4070 SUPER": createAffiliateLinks({
    rakuten: "https://a.r10.to/h5lHSz",
    yahoo: "https://yahoo.jp/NS8KBZ",
  }),
  "RTX 4070 Ti SUPER": createAffiliateLinks({
    rakuten: "https://a.r10.to/h53CJ4",
    amazon: "",
    yahoo: "https://yahoo.jp/uVFwYk",
  }),
  "RTX 4080 SUPER": createAffiliateLinks({
    rakuten: "https://a.r10.to/hkys0x",
    amazon: "",
    yahoo: "https://yahoo.jp/Lsec9X",
  }),
  "RTX 5060": createAffiliateLinks({
    rakuten: "https://a.r10.to/hkpsZz",
    amazon: "",
    yahoo: "https://yahoo.jp/ztV_6C",
  }),
  "RTX 5060 Ti": createAffiliateLinks({
    rakuten: "https://a.r10.to/hFAAgo",
    amazon: "",
    yahoo: "https://yahoo.jp/S2sFeH",
  }),
  "RTX 5070": createAffiliateLinks({
    rakuten: "https://a.r10.to/hkSdhv",
    amazon: "",
    yahoo: "https://yahoo.jp/BRuvXb",
  }),
  "RTX 5070 Ti": createAffiliateLinks({
    rakuten: "https://a.r10.to/hPcwmv",
    amazon: "",
    yahoo: "https://yahoo.jp/J4_fuy",
  }),
  "RTX 5080": createAffiliateLinks({
    rakuten: "https://a.r10.to/hko5fa",
    amazon: "",
    yahoo: "https://yahoo.jp/gUAiP8",
  }),
  "RTX 5090": createAffiliateLinks({
    rakuten: "https://a.r10.to/h8WZ1x",
    amazon: "",
    yahoo: "https://yahoo.jp/t5UQrN",
  }),
  "RX 6600": createEmptyAffiliateLinks(),
  "RX 6700 XT": createEmptyAffiliateLinks(),
  "RX 6800 XT": createEmptyAffiliateLinks(),
  "RX 7600": createEmptyAffiliateLinks(),
  "RX 7700 XT": createAffiliateLinks({
    rakuten: "", // Radeon RX 7700 XT: 売り切れ/掲載終了のため無効化（旧URL: https://a.r10.to/hgs8If）
    amazon: "",
    yahoo: "https://yahoo.jp/7hXLpZ",
  }),
  "RX 7800 XT": createAffiliateLinks({
    rakuten: "https://a.r10.to/hgEfCo",
    amazon: "",
    yahoo: "https://yahoo.jp/sbnabe",
  }),
  "RX 7900 GRE": createAffiliateLinks({
    rakuten: "https://a.r10.to/h5wlC5",
    amazon: "",
    yahoo: "https://yahoo.jp/iDoC3K",
  }),
  "RX 7900 XT": createAffiliateLinks({
    rakuten: "https://a.r10.to/hPFmPH",
    amazon: "",
    yahoo: "https://yahoo.jp/ixo_TF",
  }),
  "RX 7900 XTX": createAffiliateLinks({
    rakuten: "", // Radeon RX 7900 XTX: 売り切れ/掲載終了のため無効化（旧URL: https://a.r10.to/hgs8tW）
    amazon: "",
    yahoo: "https://yahoo.jp/mEWboU",
  }),
  "RX 9070": createAffiliateLinks({
    rakuten: "", // Radeon RX 9070: 売り切れ/掲載終了のため無効化（旧URL: https://a.r10.to/hk2Oby）
    amazon: "",
    yahoo: "https://yahoo.jp/dmoCpX",
  }),
  "RX 9070 XT": createAffiliateLinks({
    rakuten: "https://a.r10.to/h5394b",
    amazon: "",
    yahoo: "https://yahoo.jp/_EQXSy",
  }),
};

window.gpuAffiliateLinks = gpuAffiliateLinks;

function createAffiliateLinks(links = {}) {
  return {
    rakuten: "",
    amazon: "",
    yahoo: "",
    bto: "",
    monitor: "",
    ...links,
  };
}

function createEmptyAffiliateLinks() {
  return createAffiliateLinks();
}
