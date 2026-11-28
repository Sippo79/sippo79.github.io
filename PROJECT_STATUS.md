# PROJECT_STATUS — sippo-pc.jp 現状スナップショット

> このファイルは **サイト全体の現状・仕様** を 1 枚にまとめたもの。
> 詳細な各サイト解説・運用ルールは `README.md` を参照。作業履歴は `AI_WORK_LOG.md`。
> **URL構成 / 使用技術 / Supabase関連 / デザイン方針 / 現在の課題** が変わったら必ず更新する。

最終更新: 2026-11-14（PCパーツ統合データ管理 shared/catalog/ を追加し GPU GUIDE・PC BUILDER・UPGRADE の GPU/CPU 基礎情報を正本化、特定商取引法に基づく表記 /legal/ を準備〔未決定3項目〕、_config.yml で内部ファイルを Pages から除外、_control/ をリポジトリから除外）

---

## 0. 作業前チェックリスト（別AI・作業者向け）

修正に入る前に、以下を毎回確認すること。事故防止のための最小ルール。

- [ ] **作業前に `git status` を確認**し、未コミットの変更や想定外の差分がないか把握する。
- [ ] **対象ファイルを読んでから修正する**（推測で書き換えない）。
- [ ] HTML / CSS / JS / JSON の**通常の修正は実施してよい**。
- [ ] ⚠️ `npm install` / `pip install` / `git reset` / VSCode拡張の変更 / **PC環境に影響するコマンドは事前確認**してから実行。
- [ ] **Supabase関連は RLS / auth / `data-*` 属性 / id を壊さない**（`pc-builds-hub/` の認証・投稿・Nice・管理者機能）。
- [ ] **OGP画像に SVG を使わない**（SNSで表示されない。png/jpg を使う）。
- [ ] **`canonical` / `og:url` / sitemap は正式URL**（末尾スラッシュ付きディレクトリURL）に合わせる。
- [ ] 修正後は **`AI_WORK_LOG.md` に記録**する（最新を一番上に追記）。
- [ ] **URL構成 / 技術構成 / Supabase仕様 / デザイン方針 / 運用制約 / 課題が変わったら `PROJECT_STATUS.md` も更新**する。

---

## 1. 概要

シッポ（Sippo）= **PC初心者のPC選びをサポートする静的サイト群**。
親サイト（ポータル）を入口に、複数の子サイトへ移動できる構成。1 リポジトリで運用。

- 公開ドメイン: <https://sippo-pc.jp/>
- 公開方法: **GitHub Pages**（リポジトリ `sippo79.github.io`）
- 構成: ビルドツールなしの **静的 HTML / CSS / JavaScript**
- このリポジトリがメインの運用場所（旧リポジトリはアーカイブ済み）

---

## 2. URL構成

| サイト | URL | 役割 | ローカルディレクトリ |
|---|---|---|---|
| シッポ親サイト | https://sippo-pc.jp/ | 各子サイトへのポータル（入口） | `/`（`index.html`） |
| シッポPC相談室 | https://sippo-pc.jp/pc-consult/ | PC購入前チェック・構成相談。**メイン窓口＝500円ワンコイン相談**（申し込みはSquare決済リンク→決済完了後にGoogleフォームへ自動遷移→フォーム送信で受付完了）。**サブプラン＝1,500円 ゲーム向けPC構成・購入相談**（申し込みはココナラ商品ページ）。無料窓口は申し込み前の事前問い合わせ用 | `pc-consult/` |
| PC構成投稿サイト | https://sippo-pc.jp/pc-builds-hub/ | ユーザーのPC構成の投稿・閲覧（**Supabase連携**） | `pc-builds-hub/` |
| GPU GUIDE | https://sippo-pc.jp/gpu-guide/ | GPU性能・価格帯・用途別の比較。**`gpus.json` は 2026-11-14 から共通パーツデータ `shared/catalog/`（仕様・価格・共通スコア）＋ `gpu-guide/data/gpu-editorial.json`（説明文・掲載順など GPU GUIDE 固有）からの生成物（`node scripts/catalog/build.js`）。****GPU個別ページは `/gpu-guide/gpu/<id>/` の静的HTML 65件**（2026-09-02〜）。**`gpu-guide/content/<id>.json` があるGPU（現在 RX 9070）は、結論・RTX 5070比較・運営者の実機レビュー・VRAM/ローカルAI・製品モデル・FAQ・出典を追加で生成する**（2026-11-09〜。文章はJSON、数値は差し込みで各情報源から）。**ヘッダーの🔍検索（`gpu-search.js`）で全ページからGPU名を検索→個別ページへ移動できる**（2026-11-10〜）。旧 `gpu.html?id=` は互換用に残す | `gpu-guide/` |
| PC BUILD CHECK | https://sippo-pc.jp/pc-build-check/ | 予算・用途・解像度からPC構成を診断。**選んだ解像度にGPU性能が届かない場合は正直に注意書きを出す**（2026-09-02〜）。判定は `gpu-guide/gpus.json` の `target` を参照。**各構成にBTO完成品基準の「参考価格」を表示し、選んだ予算を超える場合は超過を明示する**（2026-09-04〜）。**結果に得意分野・この構成にした理由・構成タイプ・±5万円比較・近い予算3構成比較・ゲーム別目安・こだわり条件・比較リスト・URL共有を表示**（2026-09-24〜） | `pc-build-check/` |
| GAME PC GUIDE | https://sippo-pc.jp/game-pc-guide/ | ゲーム別おすすめPC構成 | `game-pc-guide/` |
| PCアップグレード | https://sippo-pc.jp/upgrade/ | 今のPCのどのパーツを交換すべきかを診断。買い替えとの比較まで案内。**判定は静的HTML＋ページ内JS**（結果でURLは変えない）。GPU/CPU入力は商品マスター由来のオートコンプリート。パーツ解説7ページ＋型番別記事3ページ | `upgrade/` |
| PC BUILDER | https://sippo-pc.jp/pc-builder/ | パーツを自由に選び、**互換性（対応／要確認／非対応）**と**5角形の性能グラフ**（ゲーム・動画編集・配信・拡張性・コスパ）で確認する自作PCシミュレーター（2026-10-30〜）。2構成の重ね比較・URL共有・ブラウザ内保存。GPU GUIDE / PC BUILD CHECK / GAME PC GUIDE / UPGRADE / Builds Hub から構成を引き継げる。選んだパーツは右列（スマホは「完成図」）の**完成イメージ（SVGの模式図）**に組み込まれていく（2026-11-08〜）。**判定・計算はページ内JS、サーバー・API不使用**。共有URL（?b=...）は canonical=/pc-builder/ で sitemap には載せない。詳細は `pc-builder/README.md` | `pc-builder/` |

| プライバシーポリシー | https://sippo-pc.jp/privacy/ | アクセス解析・アフィリエイト・PC構成投稿サイトのアカウント情報・相談の申し込み情報の取り扱い（2026-11-14〜）。親サイトと同じヘッダー/フッター。**全サイトのフッター（生成スクリプト4本を含む）からリンク**。このブラウザでの計測停止ボタン（?sippo_ga=off）あり。テスト `node scripts/test-privacy.js` | `privacy/` |
| 特定商取引法に基づく表記 | https://sippo-pc.jp/legal/ | シッポPC相談室の販売条件（500円＝Square・1,500円＝ココナラ）と、氏名・住所・電話番号の請求時開示（2026-11-14〜。回答期限は決済とフォーム送信の両方の完了から7日以内〔暦日〕、キャンセルは診断送信前なら原則全額返金。支払方法はクレジットカード・Google Pay〔Apple Pay は未確認のため未記載〕）。相談室の申込みボタン下・相談室/親サイトのフッター・プライバシーポリシーからリンク。テスト `node scripts/test-legal.js`（公開前は `--release`） | `legal/` |
| （非公開）Sippo CONTROL | 公開しない（`http://127.0.0.1:4870/` のローカル専用） | 運営管理：検索流入（GSC）・クリック（GA4）・健康診断・パーツデータ検査・改善履歴・GPT分析レポート出力（2026-11-13〜）。`_` 始まりのため GitHub Pages では公開されない。詳細は `_control/README.md` | `_control/` |

**URLルール**:
- できるだけ `index.html` なしの **ディレクトリURL** に統一（例: `/pc-consult/`）。実ファイル `index.html` は残し、`/.../index.html` でもアクセス可。
- `canonical` / `og:url` / `sitemap.xml` は正式URL（ディレクトリURL）に合わせる。
- ⚠️ GitHub Pages（Linux）は大文字小文字を区別。ディレクトリ名は**小文字**（例 `pc-builds-hub`）で一致させること。不一致だと 404。

**サイトマップ構成（2026-06-30〜）**:
- 直下 `sitemap.xml` は **サイトマップインデックス**（`<sitemapindex>`）。以下5本を束ねる:
  - `sitemap-main.xml`（親サイト + `/pc-consult/` + `/privacy/` + `/legal/`）
  - `gpu-guide/sitemap.xml` / `pc-build-check/sitemap.xml` / `game-pc-guide/sitemap.xml` / `pc-builds-hub/sitemap.xml`（各子サイトが個別ページまで網羅、多くは生成スクリプト由来）
  - `upgrade/sitemap.xml`（トップ＋パーツ別7ページ＋型番別記事3ページ＝計11URL。**すべて実体のある静的HTML**。診断結果はURLを持たないため載せない）
  - `pc-builder/sitemap.xml`（/pc-builder/ の1URLのみ。構成の共有URLは載せない）
- 親サイト/pc-consult のURLを足すときは `sitemap-main.xml` を編集（直下 sitemap.xml はインデックスなので実URLを書かない）。
- 直下 `robots.txt` の `Sitemap:` はインデックス1本（`https://sippo-pc.jp/sitemap.xml`）に集約。

---

## 3. 使用技術

- **フロント**: 素の HTML / CSS / JavaScript（フレームワーク・ビルドツールなし）
- **ホスティング**: GitHub Pages（カスタムドメイン `CNAME` = sippo-pc.jp）
- **PWA**: 親サイトおよび一部子サイトで Service Worker (`sw.js`) / `manifest.json`
- **データ**: 各子サイトは JSON 駆動（`gpus.json` / `builds.json` / `games/` など）
- **共通パーツデータ（正本）**: **`shared/catalog/`**（2026-11-14〜）。GPU 70件・CPU 56件の仕様・価格・共通スコア・出典・確認日を1か所で管理する。運用は **`shared/catalog/README.md`**。
  - `gpu.json` / `cpu.json`（製品）・`sources.json`（出典の登録簿）・`config.json`（価格の有効期間45日・代表価格ルール・影響先）・`schema.json`（項目・型・単位）。値ごとのまとまり（specGroups）に basis（official / secondary / measured / estimated / unverified）・出典・確認日（checkedAt＝外部出典を確認した日）を持つ。null＝未確認。
  - 価格は種類（lowest / market-median / reference / used-range ほか）を分け、合計・コスパには確認日つきで有効期間内の lowest・market-median だけを使う。
  - **PC BUILDER は実行時に直接読む**（`catalog.js` の互換アダプター。IDは不変）。**GPU GUIDE の `gpu-guide/gpus.json` は生成物**（正本＋GPU GUIDE 固有の `gpu-guide/data/gpu-editorial.json`）。**`upgrade-engine.js` の `GPU_POWER` / `GPU_POWER_SPEC` も生成ブロック**。生成・検証は `node scripts/catalog/build.js`（`--check` / `--pages`）・`node scripts/catalog/validate.js`（致命的／要確認／把握用）。
  - ⚠️ **`gpus.json`・`upgrade-engine.js` の生成ブロック・`shared/catalog/revisions.json` を手で直さない**（validate.js が「生成物の不一致」で致命的エラーにする）。
  - 共通化していないもの（意図的）: `shared/parts/part-prices.json` の cpu（BTO基準価格。仕様の重複3項目は一致を検証）、upgrade-engine.js の `GPU_TIERS`・`CPU_TIERS`・`PRICE_HINT`（別尺度）、CPU・GPU以外のパーツ（`pc-builder/data/`）。
- **生成スクリプト**: 一部ページは PowerShell スクリプトで静的生成
  - `generate-builds.ps1`（PC BUILD CHECK）
  - `game-pc-guide/generate-games.js`（GAME PC GUIDE。2026-10-18〜 Node化。`Generate-StaticGames.ps1` はこれを呼ぶラッパー）
    - 本文は全30タイトル `game-pc-guide/content/<slug>/guide.json`（公式スペック・出典と確認日・解像度別目安・固有ポイント・FAQ。任意で追加セクション `sections`・別ページ案内 `seeAlso`）。2026-10-23 に Call of Duty: Modern Warfare 4 を個別ページ（modern-warfare-4.html）で追加し、cod.html は BO7・Warzone のシリーズページとして維持。GTA5のみ `legacyHtml:true` で head / top / body.html を使う。
    - 予算目安は `game-pc-guide/data/price-bands.json` だけで管理し、生成時に games.json へ書き戻す（本文中は `{{band:キー}}`）。
    - index.html の一覧カードは `GENERATED:*` マーカー内に静的出力（script.js は絞り込みのみ）。
    - 検証は `node game-pc-guide/test-game-content.js`（全ページ・FAQ一致・予算/VRAM整合・60fps上限タイトルの高fps表記・テンプレ文の量産・本文の比較表現と描画性能スコアの整合・画像の実寸・再生成の安定性を検査）。
    - 新作・正式版の判定は `game-pc-guide/new-release.js`（発売日〔正式版の日 fullReleaseDate を優先〕と生成日〔日本時間〕だけで判定、365日間）。確認日・価格確認日は使わない。一覧ページでは script.js が掲載最終日を過ぎた表示を閲覧時に外す。回帰テストは `node game-pc-guide/test-new-release.js`。
    - sitemap の lastmod は `data/page-dates.json`（内容ハッシュ）で決まり、内容が変わったページだけ更新日が動く。CSS/JS は `?v=内容ハッシュ` 付きで参照する（SWの旧CSS混在防止）。
  - `upgrade/generate-pages.js`（PCアップグレードのパーツ別7ページ＋型番別記事3ページ。記事の内容は `upgrade/articles-data.js`。**生成物を直接編集しないこと**）
    - `gpuUpgrade` を持つGPU型番記事（2026-09-28〜、現在は rtx3060）は `upgrade/gpu-article.js` が本文を組み立てる。
      ◎○△×・「RTX 3060比」・CPU表・推奨電源は**診断エンジンから生成時に計算**し、記事に数値を手書きしない。
      推奨電源は `upgrade-engine.js` の `GPU_POWER_SPEC`（NVIDIA/AMD公式値。2026-11-14〜 正本 `shared/catalog/gpu.json` から生成）が唯一の情報源で、診断の電源判定も同じ値を下回らない。
  - ⚠️ **generator を回す前に必ず「生成物と HEAD の差分」を確認する**。
    2026-09-02、`pc-build-check/generate-builds.ps1` 自体が古く、本番ページにあった
    アフィリエイト記述（広告表記・`affiliate.css`・各scriptタグ）を含んでいなかったため、
    再生成で75ページから収益リンクと景表法対応の広告表記が消える事故が起きた（復旧済み）。
  - ⚠️ **ルート直下の `generate-builds.ps1` は古いコピー**（廃止・実行ガード付き）。
    使うのは必ず `pc-build-check/generate-builds.ps1`。
  - `gpu-guide/generate-gpu-pages.js`（GPU個別ページ65件＋`gpu-guide/sitemap.xml`。2026-09-02〜）
    **一時ディレクトリ `.generated-preview/` に生成 → 自動検証 → 合格時のみ `gpu/` へ反映**する。
    `--dry-run` で反映せず検証だけ実行できる。**生成物を直接編集しないこと**。
    ⚠️ `gpu-guide/generate-sitemap.ps1` は**廃止**（`*.html` を拾うため
    `gpu/<id>/index.html` というURLで sitemap を壊す）。ガード済みで既定では実行できない。
  - 各サイトの `generate-sitemap.ps1` / `.js`
- **テスト**（Nodeで実行。修正後は必ず通す）
  - `node upgrade/test-gpu-article.js` … GPU型番記事（/upgrade/rtx3060/ など。209件 / 2026-09-28〜）。
    判定カードが診断エンジンと一致／FAQ構造化データ＝画面／候補に伸び「小」以下のGPUを入れない／
    価格・倍率・「絶対」「必ず」を書かない／内部リンク切れなし、などを検証。先に generate-pages.js を実行する。
  - `node upgrade/test-upgrade-engine.js` … アップグレード診断エンジン（73件 / 2026-09-03〜）。
    個別ケースに加え、**推奨マトリクス20,160ケース**（現在GPU70種×解像度3×fps4×用途4×予算6）
    の不変条件を総当りで検証する：現在より遅いGPUを勧めない／同一GPUへの交換を勧めない／
    予算を超えない／15%未満の伸びを交換として勧めない／条件が厳しくなって推奨性能が下がらない／
    予算増だけで過剰GPUへ飛ばない。**推奨ロジックを変えたら必ず通すこと**。
  - `node pc-build-check/test-build-check.js` … PC BUILD CHECK 診断ロジック＋構成品質（145件 / 2026-09-02〜）。
    75パターン全通し・GPUプロファイル判定・解像度適性・表示の矛盾検出。
    `--snapshot <file>` で全75パターンの出力をJSONに書き出せる（修正前後の差分確認用）。
  - `node pc-build-check/test-service-worker.js` … Service Worker（43件 / 2026-09-04〜）。
    キャッシュ対象の実在／`index.html` が読む資産の取りこぼし／
    更新されうるデータ（builds.json・part-prices.json）がネットワーク優先か。
    ⚠️ **版上げ忘れ自体は検出できない**（下記の運用ルールを守ること）。
  - `node pc-build-check/test-build-profile.js` … 構成プロフィール＋データ一元化＋予算別データ品質（6,478件 / 2026-09-24〜）。全75構成が予算+15%以内・隣接予算の同一構成なし・予算を上げて性能/容量/価格が下がらないことも検証。
    トップ（Sample/人気/全構成一覧）と個別75ページが builds.json と一致するか、±5万円・3構成比較・ゲーム判定・URL共有の不変条件。
  - `node pc-build-check/test-motion.js` … アニメーションのガード（39件 / 2026-09-24〜）。常時ループの制限・演出1秒以内・reduced motion 対応・重いプロパティ不使用。
  - `node pc-build-check/test-build-price.js` … 構成参考価格（349件 / 2026-09-04〜）。
    価格データの健全性（欠け・ゼロ・更新日なし）／75構成すべてで価格を出せるか／
    予算超過を黙って隠していないか／GPU価格の二重管理をしていないか。
  - `node gpu-guide/test-gpu-pages.js` … GPU個別ページ（1,643件 / 2026-09-02〜）。
    65ページのtitle/description/H1/canonical/noindex/構造化データ/クロスリンク/
    アフィリエイト欠落/リンク切れ/sitemap整合を検証する。
  - `node gpu-guide/test-gpu-feature.js` … GPU個別の追加コンテンツ（`gpu-guide/content/<id>.json`、現在 rx-9070。304件 / 2026-11-09〜）。追加セクションが再生成後も残る／数値が gpus.json・prices.json・GPU_POWER_SPEC と一致／実機レビューに実測値を創作していない／Review・AggregateRating なし／FAQ画面＝FAQPage／AMDページにDLSSを書かない／推奨電源が公式値／PC BUILDER `?gpuid=` 引き継ぎ／再生成の決定性。
  - `node gpu-guide/test-gpu-data.js` … GPUデータ整合性（75件 / 2026-09-03〜）。
    重複・必須欠損・スコア範囲・compare参照・解像度評価の矛盾・
    サイト全体のGPU参照が解決できるかを検証する。
    **`target` が `shared/gpu/gpu-target.js` の導出値と一致するかを全件検証**し、
    境界値（65 / 85 の前後）も回帰テストとして固定している。
    **GPU数をハードコードせず `gpus.json` の件数から期待値を導く**ので、
    GPUを足しても自動で追従する。現行GPUにCPU相性が無いと落ちる（意図的な検出）。
  - `node pc-builder/test-pc-builder.js` … PC BUILDER（4,625件 / 2026-10-30〜）。データの健全性（出典・ID・二重管理なし）／互換性の各判定と「値が null のとき対応を返さない」／ランダム3000構成で例外・範囲外スコアなし／スコアの単調性／共有URLの往復・壊れたURL／75構成・30ゲーム・65GPU・UPGRADE・Hubからの引き継ぎ／既存サイトの導線とSEO。パーツデータの点検は `node pc-builder/validate-parts.js`（判定に使う主要仕様の不足と、未確認 null の一覧を出す）。データ更新時の検査（CPU仕様の整合・価格表の確認日と出典・古い価格・GPU価格を書かない）も同じテストに含む。
  - `node scripts/catalog/test-catalog.js` … 共通パーツデータ（337件 / 2026-11-14〜）。正本の変更が GPU GUIDE（gpus.json・UPGRADE 生成ブロック）と PC BUILDER の両方に反映される／生成の再実行で差分なし／壊れたデータ（ID重複・型/単位・日付・0円や負の価格・出典・二重管理・PC BUILD CHECK との矛盾）を検出／価格不明・古い価格を合計に入れない／移行前の共有URL・全パーツIDが読める／移行で価格や仕様を「確認済み」にしていない。
  - `node scripts/test-cross-links.js` … サイト間のGPU導線（61件 / 2026-09-03〜）。
    旧形式 `?gpu=` の残存、GPU名→id解決、遷移先の実在、生成物の要素欠落を検証する。
- **アクセス解析 GA4**（`shared/analytics/`、2026-11-13〜）: 測定ID `G-NDQ8GTKGHC` と送信条件は **`shared/analytics/sippo-analytics.js` の1か所だけ**。各ページの head は `<script src="/shared/analytics/sippo-analytics.js"></script>` の1行（gtag.js を直書きしない。生成スクリプト4本も同じ）。本番 https://sippo-pc.jp 以外では送信しない／page_view に content_group（サービスID）／URLのトークン類・メールアドレスを除去／相談室へのリンク `consult_cta_click`・別サービスへのリンク `cross_service_click` を自動計測（data-track・data-affiliate-track 付きは対象外＝二重計測なし）。イベント一覧と GA4 管理画面の必須設定（拡張計測の「履歴イベントに基づくページの変更」オフ・カスタムディメンション）は `shared/analytics/README.md`。テスト `node scripts/test-analytics.js`。⚠️ ローダーを変えたら pc-build-check / gpu-guide / game-pc-guide の SW 版を上げる。
- **運営管理ツール Sippo CONTROL**（`_control/`、2026-11-13〜）: ローカル専用の Node サーバー（依存なし・127.0.0.1のみ・トークン認証）。Search Console / GA4 Data / PageSpeed Insights の各 API（無料・サービスアカウントの読み取り専用）でデータを取り、`_control/data/`（git管理外）に保存。サイトのファイルは読むだけ。テスト `node _control/test/test-control.js`・`test-dashboard.js`。アクセス分析（全体状況・検索キーワード・閲覧ページ。2026-11-22〜）は GSC と GA4 を URL で並べるだけで同一ユーザーとして結び付けない。GA4 のページ別「検索から入った訪問」はデータセット ga4-landing-channel。⚠️ ルートに `.nojekyll` を置くと `_control/` が公開されるので置かない。
- **バックエンド**: 原則なし。例外は PC構成投稿サイトの **Supabase**（次項）
- **申し込み導線**: PC相談室の500円ワンコイン相談は **Squareの決済リンク**へ誘導。Square側で決済完了後にGoogleフォームへ自動遷移する設定が完了済み（フォーム送信まで完了して受付完了）。サイト側に決済機能・カートは実装していない（Square側の既存決済リンクへの外部遷移のみ）。無料の事前問い合わせは引き続きGoogleフォーム直リンク。
- **アフィリエイト**: **共通基盤 `shared/affiliate/`**（2026-08-18〜）
  - `affiliate-master.json` … 商品マスター（**URL追加・変更はここだけを編集**。全サイトへ反映）。
    GPU 67件 / CPU 45件ほか。**`/upgrade/` のオートコンプリート候補もここが唯一の情報源**
    （別ファイルに型番一覧を作らない）
  - `affiliate-config.js` … アソシエイトID / 楽天アフィリエイトID（**公開してよい値のみ**）
  - `affiliate.js` … リンク生成・商品名の表記ゆれ吸収・共通UI・クリック計測
  - `affiliate-recommend.js` … アップグレード提案（今のGPU→おすすめ）
  - `affiliate.css` … 購入ボタン共通スタイル（暗いサイトは `<body data-sippo-theme="dark">`）
  - 詳しい管理方法は `shared/affiliate/README.md`
- **GPU解像度適性**: **`shared/gpu/gpu-target.js`**（2026-09-03〜 / Phase 5）
  - GPUの `target`（FHD / WQHD / 4K）を **rasterScore から一意に導く**。判定の唯一の情報源。
    ```
    rasterScore >= 85 → 4K
    rasterScore >= 65 → WQHD
    それ未満          → FHD
    ```
  - **target の意味**: そのGPUを選ぶときの**主なゲーム用途**。
    「出力できる最大解像度」ではない（RTX 3060 でも4K出力自体はできる）。
    - FHD … 最新ゲームをフルHDで現実的に狙える性能帯
    - WQHD … WQHDを主用途として検討しやすい性能帯
    - 4K … 4Kを主用途として検討できる性能帯
  - **market（現行/中古）・世代は判定に使わない**。「中古だからWQHD」は説明不能なため。
    VRAM不足は target を下げず、長所・注意点で個別に伝える
    （VRAMガードは実データ上まったく機能しないことを検証済み）。
  - ⚠️ **`gpus.json` の `target` を手で書き換えないこと**。rasterScore を直せば導出で決まる。
    保存値と導出値の一致は `test-gpu-data.js` が全件検証しており、ズレるとテストが落ちる。
  - ⚠️ **閾値を変えるときはこのファイルだけを直す**。PC BUILD CHECK の
    「解像度が足りない」警告もこの基準を参照している。
- **構成の参考価格**: **`shared/parts/build-price.js`** + **`shared/parts/part-prices.json`**（2026-09-04〜）
  - PC BUILD CHECK の75構成に「参考価格」を出す仕組み。**計算の実装はこの1ファイルだけ**。
    診断画面（`script.js`）・静的生成（`compute-prices.js` 経由で `generate-builds.ps1`）・
    テストの3者が同じ関数を呼ぶ。⚠️ **計算式を他所へコピペしないこと**（金額が食い違う）。
  - **基準は「同等構成のBTO完成品の実売目安」**（`_meta.basis: "bto"`）。自作パーツの合計ではない。
    パーツ個別合計で計算すると、CPU・GPU以外だけで約71,000円かかり
    「10万円・新品パーツ」が数字上成立しないため（最安の新品GPUがRTX 5050の35,000円）。
    サイトがBTOメーカーへ誘導している実態にも合わせている。
  - **GPU価格は `gpu-guide/gpus.json` が唯一の情報源**。`part-prices.json` に書かない
    （二重管理を `test-build-price.js` が検出する）。価格マスターが持つのは
    CPU7種・メモリ・ストレージ・マザボ・BTO上乗せ（ケース/電源/冷却/OS/組立=25,000円）だけ。
  - **予算超過は隠さず明示する**。予算内に収めるためのパーツ削減はしていない
    （「10万円×4K」のように予算内で成立しない条件が実在し、削っても収まらず性能だけ落ちるため）。
    超過の判定は `OVER_TOLERANCE`（+15%）の1か所。
  - 表示は「約〇万円」の粒度＋変動注記を必ず添える。1円単位で出すと固定価格に見えるため。
    価格が1つでも欠けたら参考価格を出さない（欠けたまま合計すると必ず安く見える）。
  - ⚠️ **相場が動いたら `part-prices.json` の `updated` と値を見直す**。
    直したら `pc-build-check/generate-builds.ps1` を再実行して静的75ページへ反映する。
  - ⚠️ **アフィリエイトの商品情報とは別物**。`affiliate-master.json` は価格を持たない（リンク用）。
- **構成プロフィール**: **`pc-build-check/build-profile.js`**（2026-09-24〜）
  - 構成タイプ・得意分野・この構成にした理由・±5万円比較・3構成比較・ゲーム別目安・こだわり条件・URL共有の**判定と文言はこの1ファイルだけ**。
    診断画面（script.js）・静的75ページ（compute-profiles.js 経由で generate-builds.ps1）・トップ生成（generate-index-sections.js）が共用。
  - 材料は builds.json / gpus.json / part-prices.json（CPUの cores・threads・x3d）/ game-pc-guide の games.json（ゲームページのファイル名は `slug || id`）。
  - ⚠️ index.html の `GENERATED:*` マーカー内は生成物。手で直さない。
  - トップの「シッポのおすすめ構成」は builds.json の `featured`（運営の選定。実測ランキングではないので「人気」「〇位」と書かない）。
- **GPUリンク解決**: **`shared/gpu/gpu-links.js`**（2026-09-03〜）
  - GPU表示名 → GPU GUIDE 個別ページURL（`/gpu-guide/gpu/<id>/`）の変換を1か所に集約。
    **マスターは `gpu-guide/gpus.json` ただ1つ**。対応表を各ページに手書きしない。
  - サイト内のGPU表記は3系統（`GeForce RTX 5070 Ti` / `RTX 5070 Ti` / `rtx5070ti`）。
    小文字化 → GeForce/Radeon/AMD 接頭辞除去 → 英数字以外除去 で同じキーに落ちる。
    **部分一致はしない**。解決できなければ `null`（誤ったGPUページへ送らない）。
  - ⚠️ **同じ正規化規則が PowerShell 側にもある**
    （`pc-build-check/generate-builds.ps1` / `game-pc-guide/Generate-StaticGames.ps1`）。
    URL仕様や正規化を変えるときは**3か所を必ず揃える**。
- **共通サービスナビ**: **`shared/nav/`**（2026-08-19〜）
  - `sippo-nav.js` … サービス一覧（`SERVICES`）とドロップダウンの描画。
    **サイトを追加したらここに1件足すだけ**で全サイトのナビに反映される。
    各ページに関連サイトのボタンを手で足していく運用をやめるための仕組み。
  - `sippo-nav.css` … 明暗どちらのサイトにも載る配色（暗いサイトは `data-sippo-theme="dark"`）
  - 設置方法: ヘッダー内に `<div data-sippo-servicenav></div>` を置き、
    `<body>` に `data-sippo-site="<id>"`（現在地）を指定する。
  - **JSが動かなくても各ページのフッターに静的リンクが残る**ため、導線は失われない。

---

## 3-2. アフィリエイト（サイト全体 / 2026-08-18〜）

- **方式**: **実行時に外部APIを呼ばない**。アフィリエイトID付きURLをその場で組み立てる。
  - **Amazon の商品APIは未使用**（2026-11-21 公式ドキュメントで再確認）… PA-API 5.0 は廃止済み（呼ぶと HTTP 403）で、後継は **Creators API**。
    登録は「適格販売の紹介実績があり最終承認済み」のアソシエイトのみ（公式に件数の明記なし。第三者の解説では過去30日で10件）。認証は OAuth 2.0（Credential ID / Secret＝サーバー側に置く）。
    キャッシュは価格（Offers）1時間・画像/商品情報/URL 1日まで。静的サイトのままでは使えないため未採用（使うならサーバー側で定期的に取り直す仕組みが必要）。
  - **楽天の商品検索APIは未使用** … 2026年の仕様変更で秘密鍵 `accessKey` が必須になり、
    静的サイト（GitHub Pages）のフロントからは安全に呼べないため。
  - 結果として **APIキーが無くてもサイトは完全に動く**。API障害の影響も受けない。
- **アフィリエイトID**（設定済み / 2026-08-18、Amazonは 2026-11-21 に変更）:
  Amazon アソシエイト `sippo11-22`（旧 `sippo79-22`。`tag=` は `affiliate-config.js` の1か所だけで決まる）、楽天アフィリエイトID `56aa006c.76706573.56aa006d.849ed47b`。
  どちらもアフィリエイトURLに必ず載る**公開前提の値**なので `affiliate-config.js` に置いてよい。
- **リンクの優先順位**（**直リンク → 検索リンク → 非表示** の3段階）:
  - Amazon: ①商品マスターの個別URL（amazon.co.jp の通常URLは `tag` を設定値へ付け替え。`amzn.to` はIDが固定されるため登録しない＝2026-11-21 に全件外した）→ ②ASIN から `/dp/{ASIN}/ref=nosim?tag=` → ③キーワード検索（現在は全商品この経路）
  - 楽天: ①商品マスターの個別URL（既存の `a.r10.to`）→ ②楽天市場の検索URL（IDがあれば `hb.afl.rakuten.co.jp` でラップ）
- **リンク切れ・販売終了へのフォールバック**（2026-08-18〜）:
  直リンク先が売り切れ・掲載終了になっても行き止まりにせず、**同じ商品の検索結果へ逃がす**。
  `status` で制御する（商品全体・ショップ単位のどちらにも書ける。ショップ側が優先）:

  | `status` | 動作 |
  |---|---|
  | `active` | 直リンクを優先。無ければ検索へ |
  | `search-only` | 検索リンクのみ（既定。`status` 未設定もこれ） |
  | `sold-out` / `discontinued` | 直リンクを捨てて**検索へフォールバック** |
  | `disabled` | 購入ボタンを一切出さない |
  | `preparing` / `paused` | 【旧仕様・互換維持】出さない。新規は `disabled` 推奨 |

  フォールバック時はボタン文言が自動で「〇〇で**探す**」に変わる（商品ページと誤認させない）。
- **`linkType`（ボタン文言の出し分け / 2026-08-18〜）**: 短縮URLの遷移先を実測して記録する。
  `exact`（商品詳細ページ）＝「〇〇で商品を見る」/ `search`（検索結果ページ）＝「RTX 5070搭載製品をAmazonで探す」（一覧では「Amazonで探す」）。
  **未設定・不明は `search` 扱い**（安全側。商品ページと言って検索結果を開かないため）。
  判定は全ショップ共通の `isExactLink()` に集約。フォールバック中は `linkType` に関わらず `search`。
  現状（2026-11-18 確認）: **Amazon・Yahoo＝すべて `search`** / **楽天の直リンク8件＝`exact`（すべて特定メーカー製品）**。
- **商品カード（2026-11-18〜）**: `exact` の直リンクは、遷移先の製品を各ショップの `item`（`maker` / `name` / `model` / `destination` / `checkedAt` / `image`）に記録し、
  「リンク先の商品（RTX 5070搭載の一製品）／MSI／GeForce RTX 5070 12G VENTUS 2X／楽天市場で商品を見る」のカードで出す。
  **GPU名（ページのテーマ）と実際の製品を区別するため**。`item` の無い直リンク・検索リンクはカードにしない（写真も付けない）。
  同じ製品（maker・name・model が一致）のリンクだけを1枚にまとめる。記事・詳細は大きいカード、一覧（`compact`）は1行カード。
  写真（`item.image`）は**利用許諾を確認できたものだけ**（`src`〔https〕・`source`・`license` 必須。提供元がリンク先を指定するなら `href`＝ボタンと同じURLのときだけ表示）。
  2026-11-18 時点で**写真付きは0件**（使える写真素材がリポジトリに無い）。テスト `node scripts/test-affiliate-cards.js`（製品名とGPU名の一致も検査）。
  ★2026-11-18（2回目）、**楽天で発行した「画像のみ」128×128 の商品リンクHTMLを `item.imageLink` に原文のまま保存し、詳細ページのカードの写真欄に表示**（RTX 3080・RTX 4060・RTX 4070 SUPER・RTX 5080・RX 9070 XT の5件）。
  発行HTMLの改変・CSSでの拡縮はしない（楽天ガイドライン）。一覧（compact）では非表示。計測は外側の枠（data-affiliate-wrap）で1回。手順は `shared/affiliate/README.md`。
  ★2026-11-18（3回目）、RTX 5070 Ti を追加し**写真付きは6件**（RTX 3080・4060・4070 SUPER・5070 Ti・5080・RX 9070 XT）。
  **保留2件**: RTX 5070（発行リンクが OC 版 VD9071。カードは OC なし）・RTX 5060（発行リンクが「V1」JAN 4711377460880 で、製品ページの EAN 4711377344272 と不一致）→ `item.imageLinkHeld` に理由を記録。
  楽天ボタンの文言を行き先で出し分け（`item.destinationType`: item→「楽天市場で商品を見る」／compare→「楽天市場で価格を比較」）。
  RTX 3080・4070 SUPER・5070 Ti のショップは「個人輸入扱い・米国から発送（並行輸入品）」→ `item.saleNote` で詳細カードに注記。
  ★2026-11-18（4回目）、保留2件は**紹介する製品そのものを発行リンクの商品に変更**し、**写真付きは8件（楽天の直リンク・画像リンクのある全製品）**。
  RTX 5070 → MSI GeForce RTX 5070 12G VENTUS 2X OC（VD9071・SPW楽天市場店）、RTX 5060 → MSI GeForce RTX 5060 8G VENTUS 2X OC V1（JAN 4711377460880・パソコン工房）。
  旧モデル行きの価格比較ボタン（a.r10.to/hkSdhv・hkpsZz）は外して `previousUrl` に控え、`rakuten.linkType: "image-only"`（写真のみ・ボタンなし・「商品画像を押すと、楽天市場のショップページが開きます」）。
  一覧・PC BUILDER ではこの2製品の楽天リンクは出ない（Amazon・Yahoo!の検索のみ）。新製品の短縮リンクを発行したら `exact` に戻す。
  ★2026-11-18、楽天の直リンク4件が**別のGPUの商品**を指していたため `retiredUrl` に退避して検索へ切替（RTX 4060 Ti→5060 Ti / 4070→4070 SUPER / 4070 Ti SUPER→4070 Ti / 4080 SUPER→4080）。
- **リンク切れ診断**: `node scripts/check-affiliate-links.js`。
  登録済みの直リンクを実際に叩き、`正常 / 要確認 / リンク切れ` を一覧化する。
  **マスターは自動書き換えしない**（誤判定で正常な収益リンクを止めないため）。
  ★**楽天・Amazonは売り切れでも HTTP 200 を返す**ため、ステータスコードだけでは検知できない。
  本文の「現在こちらの商品は取扱いがありません」等も見て判定している（`SOLD_OUT_PATTERNS`）。
  売り切れを見つけたら、直リンクを `retiredUrl` に退避 → `url` を空にして `status: "sold-out"`。
- **導入済みサイト**: GPU GUIDE（GPU詳細）/ GAME PC GUIDE（ゲーム別25ページ）/
  PC BUILD CHECK（診断結果＋構成詳細75ページ）/ PC Builds Hub（投稿詳細）。
  PC相談は基盤の読み込みのみで、**相談メニュー・料金・申し込み導線は変更していない**。
- **クリック計測**: GA4（測定ID `G-NDQ8GTKGHC`。`G-M8SF678NH0` は使わない〔2026-11-13 に一度切り替え、同日に戻した〕）に `affiliate_click` イベント。
  `product_id` / `product_name` / `shop` / `page` / `placement` / `link_url` / `page_path` を送る。
  `placement` で「どの位置のリンクが押されるか」を分析できる。
- **⚠️ 守るべきルール**:
  - **URLの追加・変更は `shared/affiliate/affiliate-master.json` だけを編集**する。各HTMLに直書きしない。
  - ★ただし**旧データのコピーが4系統残っている**（`legacy.gpus` / `gpu-guide/affiliate-master.json` /
    `gpu-guide/affiliate-links.js` / `pc-build-check/script.js`）。URLを直すときは
    `grep -rn "<短縮URLのID>" --include=*.js --include=*.json --include=*.html .` で**全体を必ず確認**する。
    実際に2026-08-18、`shared` だけ直して旧コピーに死んだURLが残る取りこぼしが発生した。
  - **`affiliate-config.js` に秘密情報を書かない**。Amazon の Secret Key、楽天の `accessKey` は
    フロントに置けない（必要になったら Supabase Edge Functions の環境変数へ）。
  - **価格をHTMLに固定表示しない**（古い価格が残る事故を防ぐ）。
    ※これは**アフィリエイト商品の価格**の話。PC BUILD CHECK の「構成の参考価格」
    （`shared/parts/build-price.js`）は別枠で、購入リンクに価格を並べるものではなく、
    構成が選んだ予算に収まるかを示す目安。変動注記を必ず添え、更新日を持つ。
  - **Amazon / 楽天の商品画像は使わない**。既存画像＋購入ボタンのみ。
  - **誤リンクするくらいならリンクを出さない**。商品を特定できない場合は非表示が正しい動作。
  - **リンク切れを自動判定で停めない**。Amazon/楽天はBot対策で 403 等を返すため、
    HTTPチェックだけでは確定できない。必ず目視確認してから手で `status` を変える。
  - **楽天の `pc=` / `m=` はエンコード回数に注意**。生の検索URLを1回だけ `encodeURIComponent` する
    （エンコード済みURLを再利用すると二重エンコードで検索結果が0件になる）。
  - **規約違反のスクレイピングはしない**。
- **広告表記**: 景表法のステマ規制・Amazonアソシエイト規約に対応し、
  親サイト＋子サイト105ページのフッターと購入ボタン直下に表示済み。

---

## 4. Supabase関連（PC構成投稿サイト `pc-builds-hub/` のみ）

- **用途**: 投稿一覧 / 詳細 / 投稿・編集 / ログイン / マイページ / Nice（いいね）/ 管理者機能
- **未設定時**: `posts.json` でフォールバック表示
- **設定ファイル**:
  - `supabase-config.js`（実値 / 接続情報）
  - `supabase-config.example.js`（雛形）
  - `supabase-*.sql`（スキーマ / シード / RLS）
- **セキュリティ**: **RLS（Row Level Security）前提**で設計。`supabase-*.sql` と整合させる。
  公開鍵（anon key）以外の秘密情報は**コミットしない**。
- **構築手順**: `pc-builds-hub/SETUP_SUPABASE.md`
- ⚠️ **触るときの注意**: 認証・投稿・Nice・管理者機能を壊さない。UI 変更時も `auth.js` 等が参照する `data-*` 属性 / id を消さない。ログイン復帰先フォールバック（`|| "index.html"`）を安易に書き換えない。

---

## 5. デザイン方針

- **基調**: 明るめ・親しみやすい・淡いブルー〜パープル系
- **フォント**: M PLUS Rounded 1c
- **UI**: 丸みのあるカード＋グラス UI
- **マスコット**: sippo（`assets/sippo/`）
- 補足: 子サイト本編（GPU GUIDE / PC BUILD CHECK / GAME PC GUIDE）は**ダーク UI**のものもある。各サイトの既存トーンに合わせ、既存デザインを壊さない。
  - GAME PC GUIDE（2026-10-18 刷新）: ダークネイビー＋シアン/ティール、発光・グラデーションは控えめ。**公式情報＝インディゴ系ラベル、Sippo独自の目安＝ティール系ラベル**で区別する。色は `style.css` の `:root` トークンのみ。Webフォントは読み込まず、フォント指定（M PLUS Rounded 1c→ヒラギノ丸ゴ→OS標準）のみ。
- **SEO / OGP**: `meta description` / OGP / semantic HTML を維持。`canonical` / `og:url` / `sitemap.xml` を正式URLに合わせる。各 index.html は title / description / canonical / og一式（type,site_name,title,description,url,image,image:width,image:height,locale）/ Twitter Card 一式を揃える（基準 = gpu-guide）。**OGP画像に SVG は使わない**（SNSで表示されない）。png/jpg を使い、`og:image:width/height` は実画像の実寸に合わせる。
- **ブランド名**: pc-build-check の正式名は **「PC BUILD CHECK」**。かつて誤って混入していた **「ジサコ！」「AI自作PC構成チェック」は別サイトの名称であり、本サイトでは使用しない**（2026-06-30 に全削除済み）。game-pc-guide の正式名は **「GAME PC GUIDE」**（「GAME GUIDE」表記は誤り。2026-07-01 に親サイト内の表記ゆれを解消済み）。

---

## 6. 運用上の制約（重要）

### ⚠️ Service Worker の版上げ（PC BUILD CHECK / 2026-09-04 追記）

`pc-build-check/script.js`・`style.css`・`shared/` 配下を変更したら、
**必ず `pc-build-check/sw.js` の `CACHE_NAME` を上げること**（現在 `pc-build-check-v10`）。

これらは**キャッシュ優先**で配られるため、版を上げないと
**再訪ユーザーにだけ古いJS/CSSが配られ続ける**。新規訪問やローカル確認では
正常に見えるので、気づけない。

実際に Phase 7・8 で上げ忘れ、「診断結果のGPU詳細ボタンが旧 `/gpu-guide/?gpu=` のままで
GPU一覧に着地する」「参考価格が表示されない」が発生した（2026-09-04 に v7 で修正）。

- `builds.json` と `part-prices.json` は**ネットワーク優先**なので版上げ不要（データ更新は即反映）。
- 旧キャッシュは `activate` で自動削除されるため、ユーザー側の操作は不要
  （それでも古い画面が出る場合は Ctrl+F5 かSWの Unregister）。


- 静的 HTML/CSS/JS で運用（ビルドツールなし）。
- **新規課金サービス・有料 API は導入しない。** 従量課金が発生する変更は実装前に必ず事前確認。
- **決済機能・購入ボタン・カート機能は追加しない**（Stripe / PayPay 等不可）。
- **PC相談室で実際に申し込める導線は2つ**（2026-07-27〜）。①**500円ワンコイン相談＝主力**（申し込みフロー：シッポサイト→**Square決済リンク**（`https://square.link/u/HBIZ6W7r`。2026-11-14 に数量固定の「支払いを受け付ける」型へ切り替え。旧リンク f9NW4Ctc は運営者の指示があるまで無効化しない）→決済完了後にGoogleフォーム（`https://forms.gle/KfEsjsgaL49My3gu5`）へ自動遷移→フォーム送信で受付完了。Googleフォームへの遷移はSquare側の設定に依存し、サイト側からGoogleフォームへ直接リンクはしない）。②**1,500円 ゲーム向けPC構成・購入相談＝サブプラン**（申し込みは**ココナラ商品ページ** `https://coconala.com/services/4240996` へ外部遷移のみ。決済・やり取りはココナラ側で完結し、サイト側は関与しない）。役割分けは 500円＝買うPCが1台決まっている人の購入前チェック / 1,500円＝まだ決まっていない人への構成提案。**申し込み先が商品ごとに違うため導線を混ぜない**。「中古PC探し代行（3,000円〜）」カードのみ**受付準備中**（ボタンは押せない「受付準備中」ラベル・申し込みリンクなし）。無料窓口は「申し込み前の事前問い合わせ」用で、メインCTAより目立たせない**補助導線**（小さめテキストリンク、Googleフォーム直リンクのまま）として配置。PC構成チェック・中古PC診断・購入相談は500円相談へ誘導。**サイト側に新規の決済機能・カートは実装しない**（Square側の既存決済リンクへ外部遷移させるのみ）。料金体系を勝手に変えない（準備中プランの受付開始・500円超の有料化・新サービス追加は事前確認）。
- **中古PC販売は未実施。** 古物商許可が必要な実販売は別途確認。
- PC環境に影響する操作（`npm install` / `git reset` / shell command 等）は事前確認。

---

## 7. 現在の課題 / 未対応（優先度付き）

優先度: **A=早めに対応 / B=できれば対応 / C=様子見・将来対応**

### 優先度A
- **特定商取引法に基づく表記：公開前の確認は完了**（2026-11-14）: 販売条件は確定・反映済み（500円税込・1件／回答は決済とフォーム送信の両方の完了から7日以内・暦日／送信前キャンセルは原則全額返金・送信後の利用者都合は原則不可・期限超過/運営者都合は全額返金）。新決済リンク `https://square.link/u/HBIZ6W7r` で説明文・加盟店ポリシー・数量固定・合計500円・カード/Google Pay を確認、Apple Pay は運営者が管理画面で有効を確認（/legal/ は「Apple Pay（対応環境のみ）」）。`node scripts/test-legal.js --release` 成功。**残り（公開後）**: iPhone/Mac の Safari で Apple Pay ボタンの実機表示を確認し、release-checklist の applePay.deviceDisplay を verified にする。決済リンクを替えたら verifiedOn も含めて確認をやり直す。
- **リポジトリは公開**（2026-11-14 確認）: commit したものは GitHub 上で誰でも読める（履歴含む）。sippo-pc.jp での配信はルートの `_config.yml` の exclude で作業ログ・手順書・SQL・スクリプトを除外（公開ページが参照するファイルを入れない）。`_control/` はルート .gitignore でフォルダごと除外（管理するなら非公開リポジトリへ）。
- **GA4 の管理画面設定**（2026-11-13 共通ローダー化・ユーザー側で実施。対象は従来のプロパティ G-NDQ8GTKGHC）: ①拡張計測の「ブラウザの履歴イベントに基づくページの変更」を**オフ**（replaceState/pushState を使うページでページビューが重複するため・必須）②カスタムディメンション登録（product_id・shop・placement・from_service・to_service・gpu_id・filter）③データ保持14か月。手順は `shared/analytics/README.md`。
- **プライバシーポリシーの公開前確認**（2026-11-14 `/privacy/` 作成・未公開。問い合わせ先は sippo.pc@gmail.com〔親サイトのフッターも同じ〕）: 制定日、運営者の氏名・住所を請求時に回答する旨、相談情報の保管期間、PC構成投稿サイトの Discord 通知の有無、Yahoo!ショッピングのアフィリエイトの提供元を運営者が確認する。内容を変えたら `node scripts/test-privacy.js`。
- **Sippo CONTROL の Google 接続**（2026-11-13 構築・ユーザー側で実施）: サービスアカウント鍵を `_control/secrets/google-service-account.json` に置き、Search Console（制限付き）・GA4（閲覧者）に追加 → 設定画面でプロパティを入力。手順は `_control/README.md`。
- **http:// が https:// へリダイレクトされない**（2026-11-13 CONTROL の本番応答確認で再確認。**2026-11-15 も再現**: `http://sippo-pc.jp/`・`/gpu-guide/`・`/game-pc-guide/games/gta5.html` が HEAD/GET とも 200・Location なし、`http://www.sippo-pc.jp/` は 301 で `http://sippo-pc.jp/`（http のまま）。**2026-11-22 も再現**（`http://sippo-pc.jp/`・`/game-pc-guide/games/gta5.html` とも 200・Location なし・転送0回。`http://www.` は 301 でパスを保ったまま `http://sippo-pc.jp/…`、`https://www.` は 301 で `https://sippo-pc.jp/…`。canonical は https。CONTROL の本番応答確認も 2026-11-22 15:08 に再実行し同じ結果を記録）。証明書は sippo-pc.jp・www の両方で有効〔Let's Encrypt・2027-01-12 まで〕）: `http://sippo-pc.jp/` が 200。GitHub Pages の Settings → Pages →「Enforce HTTPS」を確認。
- **PC BUILDER 公開前の確認**（2026-10-30 作成・同日データ拡充・未コミット）: ①実機（PC・スマホ）で目視確認 ②`node pc-builder/validate-parts.js` の「主要仕様が不足」4件（SF850 の奥行き、ケース3件のベイ数）③PC BUILD CHECK の静的75ページ（`builds/*.html`）には導線未設置（`generate-builds.ps1` の再生成は過去に事故があったため見送り。診断結果画面には設置済み）④専用OGP画像（現在は親共通 `assets/ogp.png` を暫定流用）⑤ショップ価格は未登録（`parts.json` の `shops[]`）。CPUの仕様は Wikipedia 世代別ページの製品表（版を固定・二次情報と明記）で、AMD・Intel 公式との照合は未実施。MSI・GIGABYTE・Crucial・Kingston・Seasonic・be quiet!・Noctua・NZXT・Thermaltake は公式サイトが自動取得を拒否、ASRock は本文がJS描画で読めず、製品を登録していない（迂回はしない）。
- **PC BUILDER の参考価格**（2026-10-30〜、2026-10-31 にGPUを追加）: 価格は3区分（実売確認価格／参考中央値／参考価格〔未確認〕）で、合計とコスパには確認日つきの前2つだけを入れる。CPU・GPUチップの価格は 2026-11-14 から共通パーツデータ `shared/catalog/`（cpu.json の lowest・gpu.json の market-median）。それ以外は `pc-builder/data/prices.json`（価格.com 人気ランキング掲載の最安値を手で確認・千円単位・確認日と出典つき）。**45日（`shared/catalog/config.json` の `pricing.staleAfterDays`）で「古い」表示になるので、手で更新する**（自動取得はしない）。メモリ・SSDは既存の `part-prices.json` の値が実売と大きく違うため使わない（`rules.json` の `pricing.suspendFallback`）。GPUは gpus.json の値のまま、実売との差（約1.3〜1.7倍・2026-10-30確認）を画面で注意している。
- **実クリックの計上確認**（ユーザー側で実施）。公開後に実際にボタンを押し、
  Amazonアソシエイト / 楽天アフィリエイトの管理画面にクリックが計上されるかを一度確認する。
- **定期的なリンク切れチェック**: 月1回程度 `node scripts/check-affiliate-links.js` を実行し、
  `リンク切れ` / `要確認` を目視してから `status` を手で更新する。
- **Search Console に `https://sippo-pc.jp/sitemap.xml` を再送信**し、認識を確認する（インデックス化後の反映確認。ユーザー側で実施）。

- **PC BUILD CHECK の予算スケールが実勢とずれている**（2026-10-18 監査で確認）。両サイトとも「BTO完成品の目安」を名乗っているが、
  PC BUILD CHECK の参考価格（`shared/parts/part-prices.json`、2026-09-03）は GAME PC GUIDE の予算（`game-pc-guide/data/price-bands.json`、販売例ベース）より2万〜6万円低い。
  - 例（同じ構成をPC BUILD CHECKの計算式に通した値 → GAME PC GUIDE）: 7500F+RTX 5060+16GB 約15万 → 17万〜21万／7800X3D+RTX 5070+32GB 約25万 → 29万〜36万／7800X3D+RTX 5070 Ti+32GB 約29万 → 35万〜45万。PC BUILD CHECK の予算区分は RTX 5080 構成を30万円、RX 9070 構成を15万円に置いている。
  - 主因: part-prices.json の DDR5 32GB 16,000円・NVMe 1TB 12,000円が、2026年夏以降の報告（Gen4 1TB 約44,000円など）と大きく違う。2026-10-30 に価格.com で再確認: DDR5 32GB（16GB×2）約6.4万〜8.3万円、NVMe 1TB 約3.1万〜4.0万円、RTX 5070 約15.5万〜17万円、RX 9070 XT 約13.9万〜18.7万円（gpus.json は 11.8万・9.6万円）。gpus.json の価格（例: RX 9070 XT 96,000円）も2026年8月の報告（約159,800円）より低い。
  - 修正案（PC BUILD CHECK / GPU GUIDE 側。今回は未実施）: ① part-prices.json のメモリ・SSD単価と updated を最新相場に更新 ② gpus.json の価格を更新 ③ 予算区分ごとの構成を見直すか、予算ラベルに「パーツ価格（YYYY年M月）からの概算」と明記 ④ 将来は price-bands.json 相当を shared/ に置き両サイトで共有。
  - GAME PC GUIDE 側は本文に「PC BUILD CHECKの参考価格はパーツ価格から計算した概算のため低めに出ることがある」と明記済み。
  - **2026-11-15 再確認（CONTROL の指摘 c6328385ac3c・part-prices.json の19件が60日超）**: 価格.com（2026/11/15更新）の小売は CPU 7件が BTO基準価格の −24%〜+16%（例: 7500F 24,800円 / 基準26,000円、5600 21,268円 / 16,000円）、メモリ・SSD は 2.5〜4.5倍（DDR5 32GB〔16GB×2〕中央値 72,979円 / 基準16,000円、DDR4 32GB 33,980円 / 12,000円、NVMe 1TB 29,980円 / 12,000円、2TB 49,280円 / 20,000円）。BTO基準の値を小売から機械的に作る根拠が無いため、**19件の値・確認日は変えていない（期限超過のまま）**。
  - **2026-11-15（2回目）**: ドスパラのゲーミングPC一覧（181製品・2026-11-15 22:35取得）と75構成を照合。完全一致0、CPU・GPU一致15（いずれも販売例の方がメモリ・ストレージが少ないのに9月時点の概算の1.25〜1.85倍。RTX 5060 Ti は8GB版）、60構成は販売例なし＝未確認。記録 `shared/parts/evidence/bto-dospara-2026-11-15.json`、要約は part-prices.json の `_meta.btoCheck`（計算には使わない）。
  - 価格の基準は `build-price.js` の `priceBasisStatus`（part-prices.json が60日以内かつGPU価格に確認日がある＝確認済み。現状は常に未確認）。未確認の間は、診断画面・**静的75ページ**・トップの構成一覧で「参考価格（2026年9月時点の概算）」「この予算で購入できるとは限りません」を表示し、予算超過は「9月時点の概算でも上回っていた」、費用配分は時点つき、「コスパ重視型」は付けない。
  - 静的75ページは一時フォルダに複製して `generate-builds.ps1` を実行し、変更前のコードで現行ページと完全一致（76ファイル・sitemap・index）を確認してから、変更後の差分（価格の見出し・注意書き・基準注記・±5万円の時点表記・費用配分・コスパ重視型の削除26件・トップの価格ラベル）だけを反映。
  - 未対応: 予算区分（10万〜30万円）と構成の見直し、part-prices.json 19件の再設定（BTOの販売例が増えたら照合ツールで再確認）。
  - **GPU の掲載価格（2026-11-15 2回目）**: 取得記録 `shared/catalog/evidence/kakaku-gpu-2026-11-15.json`（製品名・URL・VRAM・価格・除外理由）から再計算。外付けBOX（Thunderbolt）・BTF・水冷ブロックのみの製品を除外して RTX 5090 は 1,280,000→1,265,000円、RTX 5060 Ti の範囲上限 205,000→184,800円（中央値は不変）。RTX 5050（3製品）・RX 7600（4製品）は少数サンプルとしてコスパの順位・評価に使わない。
- **gpus.json 価格の更新候補**（2026-10-31 価格.com ランキング掲載の最安値の中央値／最安。正本 `shared/catalog/gpu.json` の market-median と同じ値）: RTX 5050 3.5万→5.8万（最安5.4万）／RTX 5060 5.7万→8.6万（7.9万）／RTX 5060 Ti 16GB 8.9万→14.9万（14.3万）／RTX 5070 11.8万→16.3万（15.5万）／RTX 5070 Ti 15.8万→24.9万（22.9万）／RTX 5080 19.8万→36.6万（33.2万）／RTX 5090 65万→134.9万（123万）／RX 7600 4.2万→5.3万（4.7万）／RX 9060 XT 16GB 5.5万→9.3万（8.5万）／RX 9070 8.8万→13.0万（12.6万）／RX 9070 XT 9.6万→16.2万（14.2万）。
    - 影響範囲（gpus.json の price を変えた場合）: GPU GUIDE の一覧・個別65ページ（`generate-gpu-pages.js` で再生成）、PC BUILD CHECK の参考価格と予算区分（`test-build-price.js`・`test-build-profile.js` の「予算+15%以内」判定に掛かる可能性が高い＝構成の見直しが必要）、UPGRADE の価格表示、GAME PC GUIDE の価格帯説明。PC BUILDER は gpuChips を使うので影響しない。中古相場（market: used）の値は今回確認していない。

### 優先度B
- **GAME PC GUIDE の情報の定期更新**: `price-bands.json` を月1回見直す。原神（公式一次情報で最新PCスペック未確認）・黒い砂漠（日本版の動作環境未確認）は確認できたら guide.json を更新。CoDはMW4発売（2026-10-22）後に更新。
- **GAME PC GUIDE のゲーム画像の一部復活**（2026-10-18・本番反映済み commit 6272ab9）: 運営者の判断で7タイトル（ff14 / cyberpunk2077 / fortnite / minecraft / gta5 / eldenring / overwatch2）を除く22タイトルの既存画像を戻した（`image-rights.json` の displayPolicy / displayBasis "operator-decision"。grade は C/D のまま＝許諾は未確認）。
- **GAME PC GUIDE のゲーム画像**（2026-10-18 対応済み・上記で一部変更）: 30枚を調査し C18 / D11 の画像はすべて公開ディレクトリから削除、全ゲームを画像なしのタイトルタイル表示に。OGP画像は外部素材なしで作り直した（元データ `game-pc-guide/tools/ogp.html`）。記録は `game-pc-guide/data/image-rights.json`。画像を戻すには権利者の許諾が必要。公開後は `game-pc-guide/tools/post-release-checklist.md` で旧画像URLの404とSNS・検索のキャッシュを確認する。
- ~~楽天アフィリエイトリンクの切れ~~ → 2026-10-18 対応済み（RTX 5090・RX 7800 XT・RX 7900 GRE・RX 7900 XT を検索フォールバックへ。RTX 5070 は再確認で正常）。月1回の `scripts/check-affiliate-links.js` は継続。
- **ルート sw.js が他サイトのキャッシュも削除する**: activate で `CACHE_NAME` 以外を全削除するため game-pc-guide 等のキャッシュも消える（表示の新しさには影響なし。削除対象を自分の接頭辞に限定するのが望ましい）。
- ~~ルート index.html の「GPU 28枚掲載」~~ → 2026-10-18 に65枚（GPU GUIDE の個別ページ数・gpus.json と一致）へ修正済み。GPUを増減したらルート index.html の4か所（サービスカード・説明文・統計の data-count・ロードマップ）も直す。
- **`pc-builds-hub` 専用 OGP 画像を作成して差し替え**。現在は親共通 `assets/ogp.png`（1200x630）を**暫定流用**中。
- **`pc-build-check/ogp.jpg` を 1200x630 に再書き出し**。現状の実寸は 1199x630（1px半端）。
- **`/upgrade/` 専用 OGP 画像を作成して差し替え**。現在は親共通 `assets/ogp.png` を**暫定流用**中。
- **型番別SEO記事は3本のみ**（RTX 3060 / Ryzen 5 5600X / BTOのGPU交換）。
  追加は `upgrade/articles-data.js` に1件足して generator を再実行する。
- **アップグレード事例ページ（Before→After の実測FPS）が未作成**。
  実測データが無いまま数値を書くと事実と異なる内容になるため、意図的に未着手。
  実際の交換事例が集まってから `upgrade/generate-pages.js` の `PAGES` に追加する。

### 優先度C
- 親サイト内リンクの**絶対パス / 相対パス混在を整理**（ディレクトリURLで統一する方針途上）。
- `shared/gpu/` `shared/templates/` の**今後の使い道を整理**（現在はほぼ空の将来用ディレクトリ）。
- ディレクトリ名の大文字小文字（特に `pc-builds-hub`）が GitHub Pages 上で一致しているか定期確認。
- PC相談室はサイト側に決済機能を実装していない（Square決済リンク／ココナラ商品ページへの外部遷移のみ）。500円・1,500円の2プランが受付中（※料金体系は運用方針であり、勝手に変更・有料化しない）。
- `pc-build-check/builds/*.html`（75件）・`game-pc-guide/games/*.html`（25件）の個別ページに、親サイトへの関連リンクが未追加（各生成スクリプト `generate-builds.ps1` / `Generate-StaticGames.ps1` 側の修正＋再生成が必要）。
- 親サイト `#consult` セクションは、ココナラ／X・Instagram DMの旧フローと `pc-consult/`（500円ワンコイン相談）が並存中。どちらを主導線にするかは今後ユーザー判断（2026-07-01 時点ではpc-consult導線を追加するのみで両方維持）。

### ⚠️ PC BUILD CHECK と /upgrade/ の役割の違い（誤解しやすい / 2026-09-03 追記）

| | PC BUILD CHECK | /upgrade/ |
|---|---|---|
| 対象 | **これから新しくPCを買う・組む人** | **手持ちPCを持っている人** |
| 方式 | **完成構成カタログ**（事前設計した構成を引く） | **診断エンジン**（その場で計算する） |
| 入力 | 予算・用途・解像度の**3つだけ** | 現在GPU/CPU・目標fps・ゲーム負荷・予算ほか10種 |
| 処理 | `builds.json` の3キー完全一致で**1行引くだけ** | 要求性能の算出→候補抽出→費用対効果で順位付け |
| 強み | 入力が少なく速い。完成形が分かる | 交換する価値があるかまで判断できる |

- **PC BUILD CHECK に「GPU推奨アルゴリズム」は存在しない**。
  提示されるGPUは `builds.json` を書いた時点で人が選んだもの。
  要求性能の計算も候補の順位付けも無い。
- **この設計は意図的に維持する**（2026-09-03 決定）。
  現在GPU入力・fps入力・候補ランキング・動的required計算を
  PC BUILD CHECK へ足さない。詳細判断は `/upgrade/` の役割。
- 推奨ロジックを直すときは `/upgrade/upgrade-engine.js` が対象。

**構成データの品質ルール**（`pc-build-check/test-build-check.js` が検証）:
- 標準構成に `market: "used"` のGPUを入れない（中古可の設定が無いため）。
  万一入った場合はユーザーへ明示する仕組みが残してある（二重の安全策）。
- GPU価格が予算の70%を超えない（CPU・MB・RAM・SSD・電源・ケースを賄えなくなる）。
- 予算を上げてGPU/CPU性能が下がらない。同一予算で解像度を上げて性能が下がらない。
- CPU/GPUバランスが極端でない（CPU_TIERS / rasterScore 比 0.5〜1.8）。

### ✅ PC BUILD CHECK は「完成」扱い（2026-09-04 決定）

Phase 1〜8 で、診断精度・中古GPU表示・解像度基準・構成品質・参考価格まで一通り整えた。
**以降は機能追加を続けず、Search Console・クリック計測・実ユーザー行動を見て
必要な改善だけを行う。** 思いつきで機能を足さないこと。

見るべきもの:
- Search Console のインデックス状況・検索クエリ・CTR（どの構成ページが実際に見られているか）
- アフィリエイトのクリック計上（どの導線が機能しているか）
- `part-prices.json` の鮮度（相場が動いたら `updated` と値を見直して静的ページを再生成）

**やらないと決めていること**（蒸し返さない）:
- PC BUILD CHECK への推奨アルゴリズム導入（詳細判断は `/upgrade/` の役割）
- 現在GPU入力・fps入力・候補ランキング・動的required計算の追加
- リアルタイム価格API・スクレイピング（価格は手動更新のマスターで持つ）
- 予算選択肢そのものの変更（URL・構成ID・sitemap に波及するため）

### 次フェーズの候補（他サイト / 保留中）
  現状の表引き75通りは精度を機械検証できない。ただし入力を増やすと
  `/upgrade/` と役割が重なるため、設計判断が必要。
- **`rasterScore` は外部ベンチマーク由来ではなく独自指数**。Phase 5 では
  既存指数内での整合を優先し、全GPUの再採点はしていない。
  外部ベンチを取り込むなら target 閾値も併せて見直しが必要。
- **RTX 5050 のスコアが推定値**（Phase 4 の回帰推定 rasterScore 46 / score 57）。2026-11-14 から正本 `shared/catalog/gpu.json` の
  `scores.sippoRaster.note` に「暫定の推定値」と記録し、validate.js が把握用として出す。他64件も正本では basis=estimated（Sippo独自評価）で、確認済み扱いにはしていない。
- **GPU GUIDE の価格目安（gpus.json の price）に確認日・出典が無い**。2026-11-14 から正本で `reference`（確認日 null・出典「旧 gpus.json」）として区別し、
  合計・コスパに入れない。実売相場（market-median）がある11件とは 30% 以上離れたものが9件（validate.js の「要確認」）。
  **2026-11-15〜**: 価格.com（2026/11/15更新・1〜5ページ200製品）で11件の market-median を再確認して追加（10/31 の記録は履歴として残す）。GPU GUIDE は有効な実売相場があるGPUでは見出し・meta description・一覧の価格を「実売相場」（確認日つき）にし、UPGRADE の GPU 交換費用は正本から生成（`GPU_PRICE`）。reference（65件・確認日なし）は値を変えていない。
  **残り**: reference を使い続けているのは PC BUILD CHECK の BTO 計算と、実売相場の無いGPUの GPU GUIDE 表示。BTO 計算の GPU を実売相場に替えると75構成中68構成が予算+15%超（2026-11-15 試算）になるため、予算区分の構成見直しと一緒に判断する（下の「gpus.json 価格の更新候補」）。
- **共通パーツデータの未確認値**（2026-11-14 移行時点）: GPU の VRAM・消費電力・発売年の多く（出典の記録が無い移行値＝basis unverified）、公式推奨電源9件の出典URLは 2026-11-15 に NVIDIA / AMD の各GPU公式ページで値を再確認し登録済み、CPU の maxPowerW（AMD 28件）・boxCooler（30件）。`node scripts/catalog/validate.js` で一覧。
- **ゲーム別FPSデータの持ち方**。現在は数値を持たないため、ゲーム名だけ出して
  「fpsはゲーム・設定・CPUで変わる」と明示している。実測値を持てるようになるまで
  数値は書かない方針を維持する。
- **共通サービスナビ `shared/nav/` の詳細ページ展開は保留中**。
  2026-09-03 時点で、GPU個別64 / 構成詳細75 / ゲーム25 / 旧 gpu.html のすべてが
  **文脈リンクで4サービスへ到達できる**状態になったため、ドロップダウンを重ねると
  導線が二重になりUIを圧迫すると判断して見送った。
  「現在地表示」が欲しくなったら再検討する。
- Intel Arc の追加、ゲーム別FPSデータ、GPU性能尺度3系統の統合（大規模）。

### 解消済み（参考）
- ~~「20万円構成」と表示しているのに実際のパーツ合計が大きく20万円を超えていた（参考価格の表示が無く、予算と実額の食い違いを利用者が判断できなかった）~~ → **2026-09-04 解消**（Phase 8 / BTO完成品基準の参考価格を診断結果と静的75ページに表示。乖離の中央値 +43% → +13.5%。予算内で成立しない条件は超過を明示する方針とし、構成のパーツ削減はしていない）。
- ~~10万円構成4件が中古前提GPU（RX 6600 / RTX 3050 / RTX 3060）を使っていた~~ → **2026-09-03 解消**（Phase 7 / 現行の RX 7600 へ置換。標準構成の中古GPUは0件）。
- ~~GPU価格が予算の79〜89%を占め、CPU等を賄えない構成が6件あった~~ → **2026-09-03 解消**（Phase 7 / 上限70%に。最大66%）。
- ~~予算を上げたのにGPU/CPU性能が下がる、解像度を上げたのにGPU性能が下がる構成があった~~ → **2026-09-03 解消**（Phase 7 / 単調性違反0件）。
- ~~PC BUILD CHECK が中古前提GPU（RX 6600 / RTX 3050 / RTX 3060）を新品構成として何の断りもなく提示していた~~ → **2026-09-03 解消**（Phase 6 / 診断結果と構成4ページに注意書きを追加）。
- ~~同じ性能でも現行GPUと中古GPUで target の基準がズレていた（RTX 5060 Ti raster68=FHD / RX 6800 raster68=WQHD）~~ → **2026-09-03 解消**（Phase 5 / rasterScore から一意に導出。17件を修正）。
- ~~PC BUILD CHECK が rasterScore を見ず target ラベルだけで解像度警告を出していた~~ → **2026-09-03 解消**（Phase 5 / 基準を統一し誤警告12件が消えた）。
- ~~RTX 5050 が gpus.json に無く、Upgradeの交換候補・ゲーム5件から詳細へ送れなかった~~ → **2026-09-03 解消**（Phase 4 / 追加してGPU 65件に）。
- ~~現行GPU21件のページに長所・注意点が1件も出ていなかった~~ → **2026-09-03 解消**（Phase 4 / データから導出）。
- ~~比較GPUカードがGPU名だけで「なぜ比べるのか」が分からなかった~~ → **2026-09-03 解消**（Phase 4 / 性能差・VRAM・価格を表示）。
- ~~PC BUILD CHECKなどが /gpu-guide/?gpu= でリンクしており、GPU詳細を押すとGPU一覧に着地していた~~ → **2026-09-03 解消**（Phase 3 / 全リンクを個別ページへ直結＋トップに後方互換）。
- ~~ゲームページ・旧 gpu.html から Upgrade へ行けなかった~~ → **2026-09-03 解消**（全ページが4サービスへ到達）。
- ~~GPU詳細63件が gpu.html?id= の1URLに同居し noindex・sitemap未掲載で型番検索に載らない~~ → **2026-09-02 解消**（Phase 2 / `/gpu-guide/gpu/<id>/` 64件を静的化）。
- ~~GPU詳細でCPU相性データの無い36GPUは他サービスへのリンクごと消えていた~~ → **2026-09-02 解消**（静的ページは全64件で4導線を必ず表示）。
- ~~PC BUILD CHECK で RTX 5060 Ti / 5070 Ti が型番の部分一致により1段階低い性能プロファイルになる~~ → **2026-09-02 解消**（最長キー優先マッチ）。
- ~~4Kを選んでもFHD向けGPUが提示され、注意も出ない~~ → **2026-09-02 解消**（解像度適性の注意書きを追加）。
- ~~builds.json に重複レコードがあり1件が到達不能／`4k/stream/20万` が「該当構成なし」~~ → **2026-09-02 解消**（振り替えで75通り全て診断可能）。
- ~~構成タイトルが「4K 普段使い向け 最新世代WQHD向け」のように自己矛盾~~ → **2026-09-02 解消**（タイトルを機械生成）。
- ~~`Radeon RX 9060 XT` が builds.json にあるのに gpus.json に無い~~ → **2026-09-02 解消**（1件追加・計64件）。
- ~~直下 sitemap.xml に子サイトが含まれていない~~ → **2026-06-30 解消**（インデックス化、上記「2. URL構成」参照）。
- ~~GPU GUIDE / PC BUILD CHECK の「関連サイト」が自分自身にリンクしていた（コピペミス）~~ → **2026-07-01 解消**（親サイトへのリンクに置換）。
- ~~game-pc-guide の関連サイトグリッドに親サイトへのリンクがなかった~~ → **2026-07-01 解消**。
- ~~親サイト内に「GAME GUIDE」表記が残存（正式名は「GAME PC GUIDE」）~~ → **2026-07-01 解消**。
- ~~pc-consult の500円ワンコイン相談がGoogleフォームへ直接遷移していた~~ → **2026-07-01 解消**（Square決済リンク経由に変更。決済完了後にGoogleフォームへ自動遷移する設定はSquare側で完了済み）。

---

## 8. 本番反映状況

GitHub Pages（本番）への反映状況。「本番反映済み」= 公開URLで確認済み。

| 項目 | 状況 |
|---|---|
| sitemapインデックス化 | ✅ 本番反映済み |
| meta / OGP / canonical 総点検 | ✅ 本番反映済み |
| 「ジサコ！」記述削除 | ✅ 本番反映済み |
| Search Console sitemap再送信 | ⏳ ユーザー側で未実施 |
| pc-builds-hub専用OGP | ❌ 未作成（親共通OGPを暫定流用中） |
| pc-build-check ogp.jpg の 1200x630 化 | ❌ 未対応 |
| pc-consult 500円相談のSquare決済リンク化 | ⏳ コミット・push待ち（本番未反映） |
| pc-consult 1,500円 ゲーム向けPC構成・購入相談（ココナラ導線）の追加 | ⏳ コミット・push待ち（本番未反映） |
| 共通アフィリエイト基盤 `shared/affiliate/` の実装 | ✅ 完了（push済み） |
| アフィリエイトID（Amazon / 楽天）の入力 | ✅ 完了（Amazon `sippo11-22`〔2026-11-21 変更〕/ 楽天ID 設定済み） |
| 楽天検索URLの二重エンコード修正 | ✅ 完了（push済み） |
| リンク切れ・販売終了フォールバック（`status` 拡張） | ✅ 完了 |
| リンク切れ診断 `scripts/check-affiliate-links.js` | ✅ 完了（手動実行・自動書き換えなし） |
| 楽天の売り切れ直リンク4件を検索フォールバック化 | ✅ 完了（rx9070 / rtx4080 / rx7700xt / rx7900xtx） |
| 診断スクリプトの本文判定（HTTP200の売り切れ検知） | ✅ 完了 |
| 旧コピーに残った売り切れ楽天リンクの一掃（10か所） | ✅ 完了（GPU GUIDE / PC BUILD CHECK） |
| 旧データコピー4系統の整理・削除 | ⏳ 未対応（二重管理。取りこぼしの温床） |
| 実クリックの計上確認（管理画面） | ⏳ 公開後にユーザー側で確認 |
| 短縮URLの遷移先実測と `linkType` 付与（62件） | ✅ 完了（Amazon25・Yahoo20=search / 楽天17=exact） |
| ボタン文言の実態統一（exact=価格を見る / search=探す） | ✅ 完了（`isExactLink()` に共通化） |
| Amazon/Yahooを商品ページ直リンクへ貼り替え | ⏳ 任意（文言は実態に合ったので急ぎではない） |
| GAME PC GUIDE 全面アップグレード（29タイトル再調査・デザイン刷新・画像権利対応・OGP作り直し） | ✅ 本番反映済み（2026-10-18 commit 4f62e94、公開URLで全29ページ・SW v10・旧画像89件の404を確認） |
| GAME PC GUIDE に MW4 を30タイトル目として追加（公式スペック・TPM/セキュアブート解説・CoDページの推奨GPU訂正） | ✅ 2026-10-23 main へ push（画像は運営者判断で表示） |
| 楽天の販売終了直リンク4件を検索フォールバック化（rtx5090 / rx7800xt / rx7900gre / rx7900xt） | ✅ 本番反映済み（2026-10-18） |
| GAME PC GUIDE 公開後のSNS・検索のキャッシュ確認 | ⏳ ユーザー側で確認（`game-pc-guide/tools/post-release-checklist.md`） |

---

## 9. 関連ドキュメント

- `README.md` — 各サイトの詳細・ディレクトリ構成・運用ルール
- `AI_WORK_LOG.md` — 作業履歴（修正のたびに追記）
- `pc-builds-hub/SETUP_SUPABASE.md` — Supabase 構築手順
