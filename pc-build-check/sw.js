/* =========================
   PC BUILD CHECK — Service Worker
   バージョンを上げるたびに CACHE_NAME を更新してください
========================= */

// v4: 購入導線を共通アフィリエイト基盤(shared/affiliate)へ移行
// ※ キャッシュ名を正式名 pc-build-check に統一（旧 'jisako-v3' は別サイト名の誤用）
// v5: 解像度適性の注意書き(style.css) と
//     GPU詳細への直リンク(script.js) を追加。両方キャッシュ対象のため版を上げる。
// v6: 中古前提GPUの注意書きを追加（script.js / style.css を更新）。
//     両方キャッシュ対象なので版を上げないと再訪ユーザーに旧版が配られる。
// v7: 構成の参考価格を追加（script.js / style.css を更新、
//     shared/parts/build-price.js と part-prices.json を新規にキャッシュ対象へ）。
//     あわせて Phase 7（75構成の見直し=builds.json）と Phase 8 の分の版上げをまとめて反映。
//     ★v6 のまま Phase 7・8 を公開してしまっていたため、再訪ユーザーには
//       Phase 6 時点の script.js が配られ続けていた。症状として、
//       診断結果の「詳細スペックを見る」が古い /gpu-guide/?gpu= のままになり
//       GPU一覧に着地する／参考価格が出ない、が起きる。
//     ⚠️ script.js・style.css・builds.json・shared/ 配下を変更したら必ずここを上げること。
// v8: スマホ表示の修正（ロゴ・パンくずのタップ領域、共通ナビのパネル位置）。
//     style.css / builds.css / shared/nav/* を更新。
// v10: 診断結果の大型改修（得意分野・理由・構成タイプ・±5万円比較・3構成比較・比較リスト・共有・
//      詳細設定・ゲーム連携）。script.js / style.css / index.html / builds.json / part-prices.json を更新し、
//      build-profile.js を新規にキャッシュ対象へ。gpus.json / games.json もネットワーク優先に変更
//      （他サイトのデータなので、こちらの版上げを待たずに最新を使う）。
// v11: 診断結果に「この構成をカスタマイズする」（PC BUILDER への引き継ぎ）を追加（script.js）。
//      共通ナビ（shared/nav/sippo-nav.js）に PC BUILDER を追加。どちらもキャッシュ対象のため版を上げる。
// v12: GA4 を共通ローダー（/shared/analytics/sippo-analytics.js）へ置き換え（index.html を更新）。
// v13: 参考価格に価格の基準時期の注記を追加（script.js・shared/parts/build-price.js）。gpus.json に実売相場の項目を追加。
// v14: 価格の基準が未確認のとき「〇年〇月時点の概算」と表示・予算で買えるとは限らない旨を追加（script.js・style.css・build-profile.js・shared/parts/build-price.js・part-prices.json）。
// v15: 予算帯の名前に価格の時点を表示（index.html・script.js）。共通アフィリエイトに購入時の注意（purchaseNote）を追加。
// v16: 共通アフィリエイトに商品カード（リンク先のメーカー名・製品名を表示）を追加（affiliate.js・affiliate.css・affiliate-master.json）。
// v17: 共通アフィリエイトの商品カードに、楽天で発行した画像リンク（item.imageLink）をそのまま表示（affiliate.js・affiliate.css・affiliate-master.json）。
// v18: 楽天カードのボタン文言を行き先に合わせる（商品を見る／価格を比較）・販売状態の注記・RTX 5070 Ti の発行画像（affiliate.js・affiliate.css・affiliate-master.json）。
// v19: 楽天の画像リンクだけで紹介する製品（RTX 5070 を 12G VENTUS 2X OC、RTX 5060 を 8G VENTUS 2X OC V1 に変更し、旧モデルの価格比較ボタンを外す）（affiliate.js・affiliate.css・affiliate-master.json）。
// v20（2026-11-22 追記）: 予算帯の基準月の明示・価格カードを「参考価格」に・静的75ページの予算帯ラベルを診断画面と統一、も同じ版で配信。
// v20: Amazonアソシエイトのトラッキングを新IDへ変更し、旧ID固定の amzn.to 短縮リンクを外して設定ファイルのIDで生成する検索リンクへ（affiliate-config.js・affiliate.js・affiliate-master.json・script.js）。
const CACHE_NAME = 'pc-build-check-v20';

const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './build-affiliate.js',
  './builds.json',
  // 構成タイプ・得意分野・±5万円比較などの判定（静的75ページの生成と共通）
  './build-profile.js',
  // 共通アフィリエイト基盤（サイト横断で共有）
  '/shared/affiliate/affiliate-config.js',
  '/shared/affiliate/affiliate.js',
  '/shared/affiliate/affiliate.css',
  '/shared/affiliate/affiliate-master.json',
  '/shared/affiliate/affiliate-recommend.js',
  // GA4 共通ローダー（測定IDと送信条件。index.html の head で読む）
  '/shared/analytics/sippo-analytics.js',
  // 共通サービスナビ（ヘッダーのサービス切り替え）
  '/shared/nav/sippo-nav.js',
  '/shared/nav/sippo-nav.css',
  // GPU名→GPU GUIDE個別ページURL の解決（診断結果のGPUリンクで使う）
  '/shared/gpu/gpu-links.js',
  // 解像度適性の共通基準（GPU GUIDE と同じ尺度を使うため）
  '/shared/gpu/gpu-target.js',
  // 構成の参考価格（計算ロジックと価格マスター）
  '/shared/parts/build-price.js',
  '/shared/parts/part-prices.json',
  './manifest.json',
  './ogp.jpg',
  './icons/favicon.ico',
  './icons/favicon-32x32.png',
  './icons/favicon-16x16.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

/* インストール — 静的アセットをキャッシュ */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

/* アクティベート — 古いキャッシュを削除 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

/* フェッチ戦略 */
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  /* builds.json / part-prices.json / gpus.json / games.json: ネットワーク優先（最新データ取得）、失敗時キャッシュ。
     どちらも中身が更新されうるデータで、古い値を配ると
     「構成が違う」「参考価格が古い」が起きるため、版上げを待たずに最新を取りに行く。 */
  if (
    url.pathname.endsWith('builds.json') ||
    url.pathname.endsWith('part-prices.json') ||
    url.pathname.endsWith('/gpu-guide/gpus.json') ||
    url.pathname.endsWith('/game-pc-guide/data/games.json')
  ) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  /* 外部リソース（アフィリエイトリンク等）: ネットワークのみ */
  if (url.origin !== self.location.origin) {
    event.respondWith(fetch(event.request));
    return;
  }

  /* その他の静的アセット: キャッシュ優先 */
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
