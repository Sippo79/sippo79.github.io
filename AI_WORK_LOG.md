# AI_WORK_LOG — sippo-pc.jp 作業ログ

> sippoサイトを修正したら、このファイルに**新しい記録を上（最新が上）に**追記する。
> サイト全体の状態・仕様（URL構成 / 使用技術 / Supabase関連 / デザイン方針 / 現在の課題）が
> 変わった場合は `PROJECT_STATUS.md` も更新すること。
>
> 各記録は以下のテンプレートに従う:
>
> ```
> ## YYYY-MM-DD — <タイトル>
> - **修正目的**:
> - **変更ファイル**:
> - **変更内容**:
> - **影響範囲**:
> - **未対応・次にやること**:
> - **別AIへの引き継ぎ注意点**:
> ```

---

## 2026-11-22（3回目）— CONTROL 11/22 出力にもとづく改善（GTA5・PC BUILD CHECK の価格表示・HTTPS）

- **修正目的**: CONTROL の指摘（GTA5 の低CTR、BTO基準価格19件の期限超過・参考価格と実売相場の差9件、HTTP→HTTPS 未転送）を、リポジトリ・公開履歴・実データと照合して必要な分だけ直す。
- **変更ファイル**:
  - GAME PC GUIDE: `game-pc-guide/content/gta5/top.html`・`body.html`・`head.html` → 再生成（`games/gta5.html`・`sitemap.xml`・`data/page-dates.json`・`index.html`、新作ラベル期限切れの `games/battlefield・cod・modern-warfare-4・rainbowsixsiege・wardogs.html`）、`sw.js`（未公開の v21 に注記のみ）
  - PC BUILD CHECK: `index.html`・`script.js`・`build-profile.js`・`test-build-price.js`・`builds/*.html`（75件・一時フォルダで generate-builds.ps1 を実行し差分だけ反映）・`sw.js`（未公開の v20 に注記のみ）
  - PC BUILDER: `pc-builder/js/pb-app.js`
- **変更内容**:
  - GTA5: title/description/結論ボックスの改修（11-15 作業）は 2026-11-18 23:56 JST に公開（Pages run 5b8d0d6）。公開後の確定値は 11/19 の1日だけ（表示36・クリック0・平均10.6位）。11/20〜21 は速報値（表示86・クリック3）。評価できる量がないため title・description・H1・冒頭の書き換えは見送り。見えるクエリ（表示97/約763回）は「gta5 pc」「スペック」「容量」「レガシー」「gta6 pc おすすめ」で、冒頭（Enhanced/Legacy の区別・推奨・容量）が答えている。公式要件は Steam ストアの Enhanced/Legacy 掲載要件と全項目一致を確認（Rockstar サポートは今回もタイムアウト）。GTA6 は Rockstar 公式サイトで「Out Now・2026年11月19日・PS5/Xbox Series X|S」（PC の記載なし）を確認し、「（予定）」「発売予定は家庭用ゲーム機のみ」「11月15日時点」を発売済みの表現・11月22日時点に修正（FAQ の構造化データも）。
  - PC BUILD CHECK: 価格の値は変えていない（下記）。静的75ページの予算帯ラベルが「予算目安」のまま（11-15 の再生成で漏れ。診断画面・トップは「予算帯（2026年9月時点の価格で選定）」）→ 統一。予算の選択欄の説明に基準月「2026年9月」を明記（価格データの _meta.updated から実行時にも上書き、テストで一致を検査）。選択肢の根拠の無い「★人気」を削除。結果カードの「想定価格」を「参考価格」に（時点は下段に表示）。メモリの理由文「予算内に収めるため16GB」→「価格を抑えるため16GB」（9ページ）。
  - PC BUILDER: スマホ上部バーの合計が、価格不明パーツを除いた額でも「約X万円」と全部込みに見えた → 除外があれば「〜」と title を付ける（例: 構成例 creator-4k は約52.7万円〜。価格不明3点・目安のみ1点）。
- **価格を更新しなかった理由**: part-prices.json（BTO基準・2026-09-03）を今の価格に直すには構成が近い BTO 完成品の掲載価格が要るが、11-15 の記録（ドスパラ）では完全一致0・CPU+GPU一致15構成（概算の1.25〜1.85倍）・60構成は販売例なし。GPU の実売中央値はグラボ単体の小売価格で BTO 計算に代入できない。さらに RTX 5050 は掲載3製品（5製品未満）、RTX 5060 Ti は16GB版のみの中央値で、構成側は VRAM を指定していない。値を変えると75構成中多数が予算帯を外れ、予算区分の見直し（運営者の判断事項）とセットになる。確認日の更新もしていない。
- **代表構成**（FHD・MMO・15万円、id 6：Ryzen 5 7500F / RTX 5060 / 32GB / 1TB）: 表示額 約16万円（156,000円＝CPU 26,000＋GPU 57,000＋マザボ 20,000＋メモリ 16,000＋SSD 12,000＋BTO分 25,000）は変更前後で同じ。予算判定は +4%（許容 +15% 以内）で超過表示なし・「予算内」とは書かない（変更前後で同じ）。変わったのはラベル（静的ページ「予算目安」→「予算帯（2026年9月時点の価格で選定）」、結果カード「想定価格」→「参考価格」）。比較できる販売例は GALLERIA XGR5M-R56-GD 234,980円（16GB/500GB・2026-11-15）。
- **HTTPS**: 2026-11-22 も再現（`http://sippo-pc.jp/` と GTA5 が 200・Location なし）。CONTROL の本番応答確認を再実行し記録を更新。GitHub の Settings → Pages →「Enforce HTTPS」の確認は運営者の作業。
- **検証**: 全テスト成功（test-build-price 364・test-build-profile 6561・test-build-check 145・test-pc-builder 4757・PC BUILD CHECK SW 47・test-cross-links 63 ほか）。scripts/catalog/test-catalog.js だけ失敗するが、HEAD の pc-builder/data/prices.json に gpuChips が無いことによる既存の不具合で今回の変更と無関係（validate・build --check は OK）。ローカル配信で GTA5（冒頭・GTA6 節）・PC BUILD CHECK（選択欄・結果カード・注記・静的ページ）・PC BUILDER（スマホのバー）を PC 1440px・スマホ 390px で表示し、JS エラー0・横はみ出しなし。
- **未対応・次にやること**: GTA5 は 11/19〜12/16（28日）の確定値を、改修前 10/22〜11/18 と比較（12/19ごろ確定）。BTO 基準価格の更新か予算区分の見直しかは運営者の判断待ち。test-catalog.js の HEAD 参照の修正。
- **別AIへの引き継ぎ注意点**: GTA5 の title/description は 11/18 公開のため、比較期間が取れるまで変えない。part-prices.json の確認日だけを更新して警告を消さないこと。

## 2026-11-22（2回目）— Sippo CONTROL：アクセス分析の不足分を補完（検索からの訪問・匿名化の明示・表示の不具合）

- **修正目的**: 同日1回目のアクセス分析ダッシュボードを実データ・実画面で点検し、依頼項目のうち未達だった「GA4 で検索経由のアクセスを獲得しているページ」と、見落としやすい注意点・表示の不具合を直す。
- **変更ファイル**（`_control/`・ローカル専用）: `lib/store.js`・`lib/ga4.js`（データセット `ga4-landing-channel` 追加・初回取得の開始日をそろえる・`rangeFor` を export）・`lib/dashboard.js`・`lib/report.js`・`public/app.js`・`public/app.css`・`test/test-dashboard.js`・`README.md`
- **変更内容**:
  - GA4 の landingPage × sessionDefaultChannelGroup を日別に取得（初回 2026-08-16〜11-21、312行。既存 GA4 データと同じ開始日）。サイト全体のセッション＝ランディング合計＝ランディング×チャネル合計、自然検索：ga4-sources＝ランディング×チャネル、を 7/28/90日で突き合わせて一致を確認。
  - 全体状況：GA4 の4枚目を「検索からの訪問」（Organic Search のセッション・前期間比・訪問全体に占める割合）に。説明文だけだったタイルを縮小。
  - 閲覧ページ：列「検索から入った訪問（GA4）」を追加、列見出しに計測元（GA4／検索）を表示、「検索から来ている」タブは GA4 の自然検索入口 → Search Console クリックの順。行の展開に「閲覧のうち、このページから始まった訪問（うち自然検索）」。
  - 検索キーワード：検索語が分かるクリックが 80% 未満なら上部に明示（実データ 28日：3/36回＝8.3%）。
  - 不具合: ナビの「改善候補」に赤い「0」が出ていた（CSS の display が hidden 属性を上書き）→ `[hidden]` を優先。サイドバーと健康診断の時刻が UTC のまま表示されていた → 日本時間に。
  - GPT 出力: `dashboard_pages.csv` の末尾に ga4_landing_* 6列（既存列の順序は不変）、`dashboard_checks.json` に landing・views.organic。
- **検証**: CONTROL 273件・ダッシュボード 119件（+23）すべて成功。実データで headless Chrome により PC 1440px・スマホ 390px を表示：JSエラー0・ページの横はみ出しなし・タブ切替・行の展開を確認。実データの GPT 出力 ZIP で CSV の値が画面と一致。
- **未対応・次にやること**: GA4 の pageTitle は未取得（タイトルはリポジトリの現在の HTML）。Organic Search は Google 以外も含むため Search Console のクリックと一致しない（画面に明記）。検索語の 9割超が匿名化されており、キーワード単位の判断はページ単位の数値と併せて見る必要がある。
- **別AIへの引き継ぎ注意点**: `ga4-landing-channel` を消すと次回同期で ga4-site-daily の最初の日から取り直す。GA4 の `SCHEMA` を上げると全 GA4 データセットを取り直す。

## 2026-11-22 — Sippo CONTROL：アクセス分析ダッシュボード（全体状況・検索キーワード・閲覧ページ）

- **修正目的**: 検索キーワードや閲覧ページの状況を毎日短時間で把握できるようにする。取得機能は増やさない。
- **変更ファイル**（`_control/` は公開リポジトリ外・ローカル専用）: `lib/dashboard.js`（新規）・`server.js`（`/api/dash/*`）・`public/app.js`・`public/app.css`・`public/index.html`・`lib/report.js`（GPT出力にファイル追加）・`test/test-dashboard.js`（新規）・`README.md`
- **変更内容**:
  - 現状の問題: GA4 の閲覧数・ユーザー数・ページ別閲覧は GPT 出力にしか無く、人間用画面に出ていなかった。検索語→ページ／ページ→検索語の行き来ができなかった。GA4 で `/x/` と `/x/index.html` が別ページに分かれていた。
  - 全体状況を作り直し（検索4指標＋閲覧2指標・データの状態・確認すべきこと・上位ランキング・推移1枚）。従来の運営状況（要対応・健康診断・パーツ・クリック）は下に残した。
  - 検索キーワード画面・閲覧ページ画面を追加（タブ・検索・並び替え・行の展開・公開ページへのリンク）。従来の「検索分析」は「検索の詳細」として残した。
  - GA4 の期間は GA4 の推定確定最終日まで（速報値の日を含めない）。既存の期間集計（ga4/periods.json）がこの期間を持っているのでユーザー数も出る。
- **検証**: 新テスト96件・既存273件すべて成功。実データで headless Chrome により PC（1440px）・スマホ（390px）を表示し、JSエラー0・横はみ出しなし・行の展開・タブ・90日の比較不可表示を確認。
- **未対応・次にやること**: ページ別の「自然検索からのセッション」（GA4 の landingPage×チャネル）は取得していない（取得条件の変更が必要）。GA4 の pageTitle は取得していない（タイトルはリポジトリの HTML から）。GPT出力の fetch_log.json / summary.json に GA4 の数字のプロパティIDが入る（以前から。認証情報ではない）。
- **別AIへの引き継ぎ注意点**: 判定のしきい値は `lib/dashboard.js` の `DASH_RULES`（`issues.js` の重要度ルールとは別）。検索（GSC）と閲覧（GA4）を同じ人の行動として結び付ける表示を足さないこと。

## 2026-11-21（2回目）— Amazonリンク修正の公開前最終確認

- **修正目的**: 新ID `sippo11-22` への切り替えを公開前に検証し、最小限の修正を行う。
- **変更ファイル**: `shared/affiliate/affiliate-master.json`（case_atx の Amazon 検索語の誤記「ミドルタワ」→「ミドルタワー」）・`affiliate.js` / `affiliate-config.js`（コメントのみ）・`shared/affiliate/README.md`・`PROJECT_STATUS.md`・`pc-builder/README.md`（PA-API 廃止・Creators API の説明へ更新）・`scripts/test-amazon-links.js`（履歴URLを使わない検査を追加）
- **確認内容**:
  - ローカルサーバー＋headless Chrome で購入リンクを出す193ページ＋動的ページ5件を実描画。Amazonリンク364本（87種）すべて amazon.co.jp・`tag=sippo11-22` ちょうど1つ・旧ID/短縮URLなし。
  - `previousUrl` / `previousNote` を読む公開JSは無く、全商品の描画にも履歴URLは出ない（テスト化）。`_control` は Git 管理外・`_config.yml` で配信除外。
  - 検索語: マスター149件・PC BUILDER 実行時91件を目視。誤記1件のみ修正（楽天側の同じ誤記は範囲外のため未修正）。
  - `scripts/catalog/test-catalog.js` の失敗は、`git show HEAD:pc-builder/data/prices.json` を「移行前」とみなす比較が、移行コミット 5b8d0d6 以降 `gpuChips` 無しで落ちるもの。クリーンな HEAD のワークツリーでも同じ TypeError を確認＝今回と無関係。
  - Creators API: 公式ドキュメントで PA-API 5.0 廃止（HTTP 403）・Creators API は「適格販売の実績＋最終承認済み」のみ（公式に件数の明記なし）・OAuth 2.0・キャッシュ（Offers 1時間／画像・商品情報 1日）を確認し、古い「30日で3件」の記述を修正。
- **未対応・次にやること**: アソシエイト・セントラルで `sippo11-22` の有効性を Link Checker 等で確認（運営者）。楽天の case_atx 検索語の誤記。test-catalog.js の比較元を HEAD 固定から移行前コミットへ直すか（別作業）。
- **別AIへの引き継ぎ注意点**: test-catalog.js の失敗はアフィリエイト変更と無関係。直す場合は `HEAD:` を移行前のコミット（90c45af）へ。

## 2026-11-21 — AmazonアソシエイトIDを sippo11-22 へ変更し、IDを設定ファイル1か所に一元化

- **修正目的**: Amazonアソシエイトの新トラッキングID（`sippo11-22`）へ切り替える。旧ID `sippo79-22` は `amzn.to` 短縮URLの中に固定されており、設定を変えても追従しなかったため、IDを `affiliate-config.js` だけで決まる形にする。
- **変更ファイル**: `shared/affiliate/affiliate-config.js`（associateTag）・`affiliate.js`（`withAmazonTag()` 追加・公開）・`affiliate-master.json`（v6）・`README.md` / `gpu-guide/affiliate-links.js`・`gpu-guide/affiliate-master.json`・`pc-build-check/script.js`（未参照の旧データ）/ `gpu-guide/sw.js`（v21）・`game-pc-guide/sw.js`（v21）・`pc-build-check/sw.js`（v20）/ `scripts/test-amazon-links.js`（新規）・`scripts/test-affiliate-cards.js`・`scripts/test-privacy.js`・`scripts/check-affiliate-links.js`
- **変更内容**:
  - 洗い出し: 公開ファイル中のAmazonリンクは `amzn.to` 短縮URL 38種（マスター products 23件・legacy 19件・未参照の旧データ2ファイル）。リダイレクト先（Locationヘッダーのみ取得）を全件確認し、**すべて旧ID入りの「検索結果ページ」**（商品ページ行きは0件）。ASIN登録は0件。
  - マスター products の23件は `amazon.url` を空にし、旧URLと旧検索語を `previousUrl` / `previousNote` に記録。以後は `keyword` による検索URL（`/s?k=…&tag=` を affiliate.js が設定値で生成）になる。検索語は旧リンクと同じGPU（例: 旧「rtx3060」→ 新「GeForce RTX 3060」）。**rtx4070tisuper だけは旧リンクが「rtx 4070ti」（SUPERなし）を検索していた誤りがあり、新リンクで「GeForce RTX 4070 Ti SUPER」に正された。**
  - legacy（旧形式の保管データ・未参照）と旧データ2ファイルの短縮URLも空に。
  - `buildAmazonUrl()`: マスターの `url` が amazon.co.jp の通常URLなら `tag=` を設定値に付け替える（旧tagは除去・他パラメータ/ハッシュ維持）。amazon.co.jp 以外（amzn.to 等）は従来どおり触らない。ボタン文言・表示・計測属性は変更なし（もともと全件「探す」表示）。
  - `check-affiliate-links.js`: Amazonの着地URLの `tag=` が設定値と違えば「要確認」。
  - 新規ASIN直リンクは作っていない（PA-API未使用・スクレイピングしない方針のため、ASINを正確に確認できる手段が無い）。
- **影響範囲**: Amazonの購入ボタンを出す全ページ（GPU GUIDE・PC BUILD CHECK・GAME GUIDE・PC BUILDER・upgrade・pc-builds-hub）。リンク先は同じGPUの検索結果のまま、tag だけ新IDに。
- **検証**: 新規 `test-amazon-links.js` 825件成功（全149商品の生成URLが amazon.co.jp・tag=sippo11-22 ちょうど1つ・/dp/ はASINのある商品だけ、旧ID/短縮URL/tag直書きの残存なし、必須表記）。旧IDに戻すと失敗することも確認。既存テスト全件成功（`scripts/catalog/test-catalog.js` のみ変更前から失敗＝既存の不具合）。生成URL5件に実アクセスし HTTP 200・tag 維持を確認。
- **未対応・次にやること**:
  - アソシエイト管理画面で `sippo11-22` が有効なトラッキングIDか、運営者が確認する（公開後、レポートにクリックが計上されるか）。
  - 旧ID `sippo79-22` の短縮URLはAmazon側で生きているため、SNS等サイト外に貼った分は旧IDのまま。
  - ASIN直リンクは、運営者がアソシエイト管理画面（SiteStripe 等）で商品を確認したものだけ `asin` に入れる。
- **別AIへの引き継ぎ注意点**:
  - Amazonの `url` に `amzn.to` を入れない（IDが固定される）。直リンクは `asin`。`test-amazon-links.js` が検出する。
  - アソシエイトIDを変えるときは `affiliate-config.js` の1行だけ＋SWのキャッシュ版を上げる。

## 2026-11-18（4回目）— RTX 5070・RTX 5060 の紹介製品を発行画像リンクの商品へ変更

- **修正目的**: 保留していた2製品について、カードの製品を発行リンクの商品に変え、写真・案内のどちらからも書かれた製品にたどり着けるようにする。
- **変更ファイル**: `shared/affiliate/affiliate-master.json`（rtx5070・rtx5060 の rakuten を image-only に、`_meta.imageOnlyNotes`）・`affiliate.js`（`imageOnlyItem()`、画像リンクだけのカード、`buildRakutenUrl` で image-only はボタン・検索なし）・`affiliate.css`（`.sippo-aff-item-hint`）・`README.md`・`scripts/test-affiliate-cards.js`（219件）・`pc-builder/index.html`（20261118d）・`gpu-guide/sw.js`（v20）・`game-pc-guide/sw.js`（v20）・`pc-build-check/sw.js`（v19）・`PROJECT_STATUS.md`
- **変更内容**:
  - 照合（2026-11-18、ブラウザで現ページ確認）: SPW楽天市場店「【新品】… MSI GeForce RTX 5070 12G VENTUS 2X OC … VD9071」状態「新品 正規品」・かごに追加可。パソコン工房「MSI GeForce RTX 5060 8G VENTUS 2X OC V1」商品番号 4711377460880・かごに追加可・中古／訳あり／並行輸入の表記なし（メーカー型番は「-」のため model は空、`jan` に記録）。
  - 発行HTMLは前回貼付の原文（scratchpad の issued-pict-2.txt）をそのまま再利用。
  - 旧モデル行きの楽天短縮リンク（価格比較）は `previousUrl` に退避。新製品の短縮リンクは無いので楽天ボタン・検索リンクは出さない。
  - GPUの性能・価格帯・寸法などは変更していない（カードは製品名・型番・写真のみ）。
- **影響範囲**: GPU GUIDE の RTX 5070／5060 詳細、upgrade の買い替え候補（full カード）。一覧（PC BUILD CHECK・PC BUILDER）では2製品の楽天リンクが消え、Amazon・Yahoo!検索のみ。
- **未対応・次にやること**: 新製品（VD9071／OC V1）の楽天短縮リンクを発行すれば一覧にも楽天を出せる。`pc-build-check/index.html` の再生成は別作業。
- **別AIへの引き継ぎ注意点**: スクリーンショットは `_control/exports/affiliate-card-imageonly-20261118/`。確認スクリプトは 68 OK / 0 NG。

---

## 2026-11-18（3回目）— 楽天商品カードの仕上げ（残り3製品の照合・ボタン文言・販売状態）

- **修正目的**: 残り3製品の発行画像リンクの照合と登録、楽天ボタンの文言を実際の行き先に合わせる。
- **変更ファイル**: `shared/affiliate/affiliate-master.json`（rtx5070ti に imageLink、全8件に destinationType、3件に saleNote、2件に imageLinkHeld、`_meta.destinationTypeNotes`）・`affiliate.js`（`destinationKind()`、ボタン文言の出し分け、saleNote 表示）・`affiliate.css`（`.sippo-aff-item-note`）・`README.md`・`scripts/test-affiliate-cards.js`（198件）・`pc-builder/js/pb-app.js`（案内文）・`pc-builder/index.html`（20261118c）・`gpu-guide/sw.js`（v19）・`game-pc-guide/sw.js`（v19）・`pc-build-check/sw.js`（v18）・`PROJECT_STATUS.md`
- **変更内容**:
  - RTX 5070 Ti: 転送先 palmsamerica「msi Gaming RTX 5070 Ti 16G Ventus 3X PZ OC（16GB GDDR7）」で一致 → 登録。
  - RTX 5070: 転送先が「12G VENTUS 2X **OC** VD9071」（SPW楽天市場店）で、カードの OC なし（EAN 4711377308229）と別モデル → 保留。
  - RTX 5060: 転送先が「8G VENTUS 2X OC **V1**」（パソコン工房、JAN 4711377460880）で、ボタン先の製品ページ（EAN 4711377344272）と JAN 不一致 → 保留。
  - ボタン文言: 価格比較ページ（RTX 4060・5060・5070・5080・RX 9070 XT）→「楽天市場で価格を比較」、ショップ商品ページ（RTX 3080・4070 SUPER・5070 Ti）→「楽天市場で商品を見る」。リンク先・計測は不変。
  - 販売状態: palmsamerica / americagoodvibes は「個人輸入扱い・米国から発送」→ 詳細カードに注記（一覧には出さない）。
- **影響範囲**: 共通アフィリエイトのカード（詳細・一覧の文言）。一覧・PC BUILDER の行の高さは不変。GA4 `affiliate_click` は不変。
- **未対応・次にやること**: RTX 5070（OC なしの 12G VENTUS 2X）・RTX 5060（JAN 4711377344272 の通常新品）の画像リンクを発行し直す。RTX 5070 Ti の写真は白いカードだが、ショップのページに色の記載がない（要目視確認）。`pc-build-check/index.html` の再生成は別作業。
- **別AIへの引き継ぎ注意点**: 短縮リンクを差し替えたら転送先を確認して `destination` と `destinationType` を一緒に更新する。確認用スクリーンショットは `_control/exports/affiliate-card-final-20261118/`。

---

## 2026-11-18（2回目）— 商品カードに楽天の発行画像リンク（画像のみ）を表示

- **修正目的**: GPU詳細ページの購入欄で、読者が実物の写真と型番を見て目的の商品を選べるようにする。
- **変更ファイル**: `shared/affiliate/affiliate-master.json`（5件に `rakuten.item.imageLink`、型番3件追加、`_meta.imageLinkNotes`）・`affiliate.js`（`issuedImageLink()` で発行HTMLを検査してそのまま挿入、`bindTracking()` で外側の枠から計測、画像失敗時の処理）・`affiliate.css`（`.sippo-aff-item--issued` 列幅132px、スマホも同じ）・`README.md`・`scripts/test-affiliate-cards.js`（166件）・`gpu-guide/sw.js`（v18）・`game-pc-guide/sw.js`（v18）・`pc-build-check/sw.js`（v17）・`pc-builder/index.html`（版番号 20261118b）・`PROJECT_STATUS.md`
- **変更内容**:
  - 運営者が発行した「画像のみ」128×128 リンク6件の転送先（`pc=`）を楽天商品ページで照合。一致5件（RTX 3080 VD7358／RTX 4060 VENTUS 2X BLACK 8G OC VD8560／RTX 4070 SUPER 12G VENTUS 3X OC／RTX 5080 16G VENTUS 3X OC G5080-16V3C／ASRock RX 9070 XT Steel Legend 16G）を登録。
  - RTX 5060 の1件は製品は一致するが「外箱ダメージ・未使用」の訳あり品のため保留（登録しない）。
  - 型番を転送先ページから追加: rtx4060=VD8560、rtx5080=G5080-16V3C、rx9070xt=RX9070XT SL 16G。
  - 発行HTMLは改変せずに挿入。画像の拡縮なし（カード側の列幅で合わせる）。一覧（compact）では非表示。
- **影響範囲**: 共通アフィリエイトの大きいカード（GPU GUIDE 詳細など）。一覧・PC BUILDER の行の高さは不変。GA4 `affiliate_click` のイベント名・パラメータは不変（写真クリックは link_url＝画像リンクURL）。
- **未対応・次にやること**: RTX 5070・RTX 5070 Ti の画像リンク発行、RTX 5060 は通常の新品商品で発行し直し。`pc-build-check/index.html` の再生成（作業前からの未コミット変更。今回の変更とは無関係）。
- **別AIへの引き継ぎ注意点**: `imageLink.html` は絶対に編集しない（楽天ガイドライン）。追加手順は `shared/affiliate/README.md` の「楽天の発行画像リンク」。確認用スクリーンショットは `_control/exports/affiliate-photo-check-20261118/`（非公開）。

---

## 2026-11-18 — アフィリエイトの商品カード化（リンク先のメーカー名・製品名を表示）

- **修正目的**: 購入ボタンを押すと「どの商品が開くか」が初心者に分からない問題の解消。
- **変更ファイル**: `shared/affiliate/affiliate.js`（商品カード描画・`getItemCards`・写真の読み込み失敗時の処理）・`affiliate.css`（カード／一覧用1行カード／スマホ）・`affiliate-master.json`（楽天の直リンク8件に `item`、別製品だった4件を `retiredUrl` へ）・`README.md`・`scripts/test-affiliate-cards.js`（新規）・`pc-builder/js/pb-app.js`（compact 指定・案内文）・`pc-builder/index.html`（版番号 20261118a）・`gpu-guide/sw.js`（v17）・`game-pc-guide/sw.js`（v17）・`pc-build-check/sw.js`（v16）・`PROJECT_STATUS.md`
- **変更内容**:
  - 楽天の `exact` 直リンク12件の転送先を確認。8件は表示GPUと一致する特定製品（MSI VENTUS 7件・ASRock RX 9070 XT Steel Legend 1件）→ `item` に記録しカード表示。
  - 4件は**別GPUの商品**（RTX 4060 Ti→MSI RTX 5060 Ti 8G、RTX 4070→MSI RTX 4070 SUPER、RTX 4070 Ti SUPER→MSI RTX 4070 Ti、RTX 4080 SUPER→MSI RTX 4080）→ `retiredUrl` に退避し検索へ。
  - 検索リンクの文言を「RTX 5070搭載製品をAmazonで探す」「〇〇の検索結果が開きます（特定の商品ではありません）」に。直リンクは「楽天市場で商品を見る」。
  - 写真は利用許諾付き（source・license）のみ表示する仕組みを用意。現時点で使える写真は0件。
- **影響範囲**: 共通基盤を使う全ページ（GPU GUIDE 詳細・GAME PC GUIDE・PC BUILD CHECK・PC Builds Hub・UPGRADE・PC BUILDER）。GA4 `affiliate_click` のイベント名・パラメータは不変。
- **未対応・次にやること**: 写真素材の入手（楽天アフィリエイトの画像付き商品リンク等）。退避した4件の正しい商品リンクの取得。`pc-build-check/index.html` が builds.json と不一致（作業前からの未コミット変更、今回は未対応）。
- **別AIへの引き継ぎ注意点**: 直リンクを追加・変更したら、転送先の商品名を確認して `item` を付ける（無いと従来ボタン表示）。`node scripts/test-affiliate-cards.js` が製品名とGPU名の一致（SUPER/Ti/XT違い）を検査する。共通 affiliate.js/css を変えたら3サイトの SW 版を上げる。

---

## 2026-11-15（2回目）— 表示価格と、おすすめ・予算・コスパ判定の根拠の整合

- **修正目的**: 1回目の対応後に残っていた「表示は新しい価格・評価は古い価格」「古いBTO価格で予算内に見える」「価格の根拠を再現できない」を解消する。
- **変更ファイル**:
  - 価格の根拠: `scripts/catalog/kakaku-gpu-evidence.js`（新規）・`shared/catalog/evidence/kakaku-gpu-2026-11-15.json`（新規）・`shared/catalog/gpu.json`・`sources.json`・`schema.json`・`README.md`・`scripts/catalog/validate.js`（取得記録から再計算して照合・対象VRAMの一致）・`lib.js`（gpus.json に marketPriceSampleSize、GPU_PRICE に vram）・`test-catalog.js`
  - GPU GUIDE: `script.js`（コスパ順位は確認済み・5製品以上の掲載価格だけ、表示名「掲載価格の目安」「価格目安（未確認）」、根拠の無い「コスパ◎」バッジを削除）・`generate-gpu-pages.js`（同じ規則で長所・注意点、比較した価格の確認日を明記、16GB版の明記）・`index.html`・`sw.js`（v15）・`test-gpu-feature.js`、生成物（個別65ページ）
  - UPGRADE: `upgrade-engine.js`（目標を満たす候補どうしで安い方を選ぶとき VRAM を減らさない）・`upgrade-diagnose.js`（掲載製品の中央値・保証しない旨・16GB版）・`index.html`（予算はGPU本体の価格だけ）・`test-upgrade-engine.js`（境界・価格なし・VRAM）
  - PC BUILD CHECK: `shared/parts/build-price.js`（priceBasisStatus）・`part-prices.json`（`_meta.btoCheck`。値は不変）・`shared/parts/evidence/bto-dospara-2026-11-15.json`（新規）・`build-profile.js`・`compute-prices.js`・`compute-profiles.js`・`generate-index-sections.js`・`generate-builds.ps1`・`script.js`・`style.css`・`sw.js`（v14）・テスト2本、生成物（静的75ページ・index.html）
  - CONTROL: `lib/issues.js`（件数を除いた安定ID・旧IDの照合）・`parts-audit.js`（key・legacyTitles）・`report.js`・`ga4-metrics.js`（同じ日数にそろえた参考比較）・`test/test-control.js`
- **変更内容**:
  - GPU 掲載価格: 取得HTMLから製品ごとの記録を作り再計算。外付けBOX・BTF・水冷ブロックのみを除外（RTX 5090 1,280,000→1,265,000円）。10/31 の値は記録が無く再計算できない履歴として残す。
  - PC BUILD CHECK: ドスパラ一覧（181製品）と照合し、CPU・GPUが同じ15構成は9月時点の概算の1.25〜1.85倍。19件の値は変えず、静的75ページを含めて「9月時点の概算・この予算で購入できるとは限りません」に統一。静的ページは一時フォルダで生成→変更前コードで完全一致を確認→差分だけ反映。
  - UPGRADE の影響切り分け（20,160ケース）: 旧価格＋旧ロジック→新価格＋旧ロジックで5,625件変化（おすすめ 5,363→3,284 はすべて価格の影響）、ロジック変更は248件（同じVRAMで目標を満たす安い候補へ）。予算超過0・より安く目標を満たす同VRAM候補の見落とし0。
  - CONTROL: issue ID は件数を除いたキーから作り、旧ID（例 ecc781d0ea45・c6328385ac3c・タイトル変更前の 18c468819e4c）でも引ける。GA4 は今期間の末尾が未取得なら同じ日数どうしの参考比較を出す。
- **影響範囲**: GPU GUIDE（一覧のコスパ順位は11件→9件、価格の表示名）、UPGRADE（GPU推奨248件・表示文言）、PC BUILD CHECK（全75ページ・診断画面の価格表示と構成タイプ）、CONTROL（ID・GA4比較）。全テスト成功。
- **未対応・次にやること**: PC BUILD CHECK の予算区分と構成の見直し、UPGRADE の VRAM 条件の設計（現在は「VRAMを減らさない」だけ）、メモリ/SSD等の PRICE_HINT（確認日なし）、PC BUILDER の「同等品の相場」の表示名、アフィリエイト検索リンクが16GB版に絞られていない。
- **別AIへの引き継ぎ注意点**: 掲載価格を更新するときは価格.comのHTMLを保存して `kakaku-gpu-evidence.js` で記録を作り、正本の値を記録に合わせる（validate.js が照合）。PC BUILD CHECK の静的ページは「一時フォルダで生成→現行と比較→差分だけ反映」の手順で。

---

## 2026-11-15 — CONTROL の指摘8件の調査と修正（GPU価格の共通原因・電源仕様の出典・BTO基準価格・画像・GTA5・CONTROL）

- **修正目的**: Sippo CONTROL が出力した8件（18c468819e4c / a77d4bd694ce / ecc781d0ea45 / a046ed2ad828 / c6328385ac3c / 28f344e735a3 / a0ad419c5cc4 / 9e6abe23b09a）を、実不具合・仕様差・重複・外部操作待ちに分けて対応する。
- **変更ファイル**:
  - 正本・生成: `shared/catalog/gpu.json`・`sources.json`・`config.json`・`README.md`、`scripts/catalog/lib.js`・`validate.js`・`test-catalog.js`、生成物（`gpu-guide/gpus.json`・`upgrade/upgrade-engine.js` の生成ブロック・`shared/catalog/revisions.json`・GPU GUIDE 個別65ページ・UPGRADE 記事）
  - GPU GUIDE: `gpu-guide/generate-gpu-pages.js`・`script.js`・`gpu-detail.js`・`index.html`・`style.css`・`sw.js`（v13）・`test-gpu-feature.js`
  - UPGRADE: `upgrade/upgrade-engine.js`（GPU_PRICE 生成ブロック・目標を満たす候補どうしは安い方）・`upgrade-diagnose.js`・`test-upgrade-engine.js`
  - PC BUILDER: `pc-builder/js/pb-compat.js`（推奨電源は製品値とチップ公式値の高いほう）・`index.html`（版 20261115a）・`data/prices.json`（消えていた出典 kakaku-gpu を復元）・`test-pc-builder.js`・`README.md`
  - PC BUILD CHECK: `shared/parts/build-price.js`（priceBasisNote）・`pc-build-check/script.js`・`sw.js`（v13）・`test-build-price.js`
  - PC BUILDS HUB: `pc-builds-hub/images/Test1.jpg`（git 履歴 ac422b2 の PC-builds-site/images/Test1.jpg から復元）
  - GAME PC GUIDE: `game-pc-guide/content/gta5/guide.json`・`head.html`・`top.html`・`body.html` → 再生成（`games/gta5.html`・`sitemap.xml`・`data/page-dates.json`）
  - CONTROL（ローカル）: `_control/lib/parts-audit.js`・`issues.js`・`report.js`・`metrics.js`・`ga4-metrics.js`・`public/app.js`・`test/test-control.js`
- **変更内容**:
  - GPU価格（18c4・ecc7・a77d は同じ原因）: 確認日なしの reference（2026年6月ごろの値）と手書き PRICE_HINT が実売より3〜6割安かった。価格.com 2026/11/15 更新ランキングで11件の market-median を再確認して追加。GPU GUIDE は有効な実売相場を見出し・meta・一覧・予算絞り込み・価格順に使い、UPGRADE の GPU 交換費用は正本から生成。reference は値を変えず、PC BUILD CHECK の BTO 計算とコスパ順位（全GPU共通の基準）に残す。
  - 電源仕様（a046）: 9件とも NVIDIA / AMD 公式ページで値が一致。GPUごとの出典URLを登録し確認日を 2026-11-15 に（旧記録は note に残す）。補助電源に Gen 5 ケーブルの容量条件（300/450/600W以上）を追記。ASUS RTX 5060 Ti 2製品（公表550W／チップ公式600W）は公表値を保持し、PC BUILDER は高いほうで判定・両方を表示。
  - BTO基準価格（c632）: 19件は小売相場と比べたが BTO 基準の値を検証できないため値・日付は変えず、診断画面に基準時期の注記。
  - UPGRADE: 実売相場への切り替えで、目標を満たす安いGPUより過剰なGPUを選ぶケースが判明 → 目標を満たす候補どうしは安い方（設計方針どおり）。
  - CONTROL: 同じ原因の指摘を rootCause / related で結ぶ、指摘ごとに検査日時（checkedAt）、periodBasis.endSource を速報値の有無で正しく、GA4 は今期間に未取得日があれば比較しない、低CTRは小さい母集団の中央値を根拠にしない、製品とチップの推奨電源差は仕様差（info）。
- **影響範囲**: GPU GUIDE（表示価格・meta）、UPGRADE（GPU の費用・推奨。2万160ケース中 約6千ケースで推奨が変化。交換をおすすめ 5,363→3,284）、PC BUILDER（電源判定の根拠表示）、PC BUILD CHECK（注記のみ。金額・予算判定は不変）、PC BUILDS HUB（画像）、GTA5 ページ（title・description・結論ボックス・GTA6 の確認日）。テストはすべて成功。
- **未対応・次にやること**:
  - GitHub Pages の「Enforce HTTPS」を有効化（ユーザー操作）。
  - PC BUILD CHECK の予算区分の見直し（BTO 計算を実売に替えると75構成中68構成が予算超過）と part-prices.json 19件の再設定。静的75ページの再生成。
  - reference 65件・PRICE_HINT のメモリ/SSD/電源等は確認日なしのまま。GPU の market-median は 2026-12-30 で期限切れ（再確認が必要）。
  - GTA5 の公式要件ページ（Rockstar サポート）は 2026-11-15 に取得がタイムアウトし再確認できていない（本文の値は 2026-10-14 確認）。GTA6 は 2026-11-19 発売予定のため発売後に該当節を見直す。
- **別AIへの引き継ぎ注意点**: GPU の価格は `shared/catalog/gpu.json` だけを直し `node scripts/catalog/build.js --pages`。`gpus.json` の `price`（reference）と `marketPrice` は意味が違うので同じ値にしない。CONTROL の issue ID はタイトル（件数を含む）から作るため件数が変わると変わる。

---

## 2026-11-15 — Sippo CONTROL：start-control.cmd 起動時にログインURLを Edge で自動で開く

- **修正目的**: 起動後にターミナルのURLを手でコピーする手間をなくす。
- **変更ファイル**: `_control/server.js`, `_control/start-control.cmd`, `_control/README.md`
- **変更内容**:
  - `server.js` に `--open` オプションを追加。起動完了後、ワンタイムのログインURL（10分・1回限り）を `start "" msedge "<URL>"` で Edge に渡す。Windows 以外・URL形式不一致では何もしない。失敗時は手動で開くよう案内を表示。
  - `start-control.cmd` は `node server.js --open %*` で起動するよう変更。
- **影響範囲**: `_control/`（ローカル専用・非公開）のみ。`node server.js` を直接実行した場合は従来どおりブラウザを開かない。テスト 254件すべて成功。
- **未対応・次にやること**: なし。
- **別AIへの引き継ぎ注意点**: ブラウザを開かずに起動したいときは `node _control/server.js`（`--open` なし）を使う。

---

## 2026-11-14 — PCパーツ統合データ管理（shared/catalog/）：GPU・CPU の仕様・価格・出典・確認日を正本化し、GPU GUIDE・PC BUILDER・UPGRADE を共通参照に

- **修正目的**: GPU・CPU の仕様・価格・性能スコアが gpus.json / pc-builder の parts.json・prices.json・rules.json / upgrade-engine.js に分散し、サイト間で値が食い違う・更新漏れが起きる状態を解消する。
- **調査で見つかった重複・矛盾**:
  - GPU消費電力：gpus.json と upgrade-engine.js の GPU_POWER が2件で不一致（RX 590 225W/175W、RX 6650 XT 180W/176W）。Wikipedia（二次情報・AMD公式はタイムアウトで未確認）で 225W・180W を確認。175W は中国向けの別製品 RX 590 GME の値と一致（名前が似た別製品の混同の可能性）→ 正本は 225W・180W（basis secondary）とし、UPGRADE にも反映。
  - RTX 5050 の公式推奨電源（550W）が pc-builder/data/rules.json の gpuChipPower にだけあり、GPU GUIDE 個別ページは概算「550W-650W以上」、PC BUILDER は公式550W と食い違っていた → 正本に移し、GPU GUIDE・UPGRADE も公式550Wに統一。
  - GPU価格が3系統（gpus.json の price＝確認日なし・PRICE_HINT＝確認日なし・prices.json gpuChips＝価格.com中央値 2026-10-31）。基準が違うため統合せず、正本で reference / market-median に種類分け。30%以上の差が9件（要確認として表示。どちらが正しいかは判定しない）。
  - CPU仕様：parts.json と part-prices.json（cores/threads/x3d）は7件とも一致（重複は残し、一致を検証）。
  - 性能尺度：gpus.json の rasterScore と upgrade-engine.js の GPU_TIERS は別尺度（値が違うのは意図どおり）→ 統合しない。
- **変更ファイル**:
  - 新規: `shared/catalog/`（gpu.json・cpu.json・sources.json・config.json・schema.json・revisions.json・catalog.js・README.md）、`gpu-guide/data/gpu-editorial.json`、`scripts/catalog/`（lib.js・build.js・validate.js・test-catalog.js）
  - 変更: `gpu-guide/gpus.json`（生成物化。値は65件とも移行前と完全一致・キー順と改行のみ変化）、`gpu-guide/generate-gpu-pages.js`（価格・公式推奨電源を正本から）、`gpu-guide/gpu/rtx-5050/index.html`（再生成）、`gpu-guide/content/rx-9070.json`（_meta の説明のみ）、`gpu-guide/test-gpu-feature.js`、`upgrade/upgrade-engine.js`（GPU_POWER・GPU_POWER_SPEC を生成ブロック化）、`pc-builder/js/pb-db.js`（正本の互換アダプター）・`pb-app.js`（正本を直接読む）・`index.html`（catalog.js 読み込み・版番号 20261114a）、`pc-builder/data/parts.json`（CPU 56件と CPU専用の出典5件を削除）・`prices.json`（CPU価格・gpuChips・staleAfterDays を削除）・`rules.json`（gpuChipPower を削除）、`pc-builder/validate-parts.js`・`test-pc-builder.js`、`_config.yml`（shared/catalog/README.md を配信除外）、`README.md`・`PROJECT_STATUS.md`・`pc-builder/README.md`
  - git 管理外: `_control/lib/parts-audit.js`・`views.js`・`report.js`・`public/app.js`・`test/test-control.js`（データ品質の確認を追加）
- **変更内容**:
  - 正本: 値を根拠ごとのまとまり（specGroups）に分け、basis（official / secondary / measured / estimated / unverified）・出典ID・確認日を持たせた。移行しただけの値は unverified・確認日 null（「本日確認済み」にしていない）。今回実際に確認した2件（RX 590・RX 6650 XT）だけ確認日 2026-11-14。
  - 価格: 金額・通貨・新品/中古・対象・種類・確認日・出典（税込・送料は出典ごとの条件）。代表価格ルールと有効期間（45日）は config.json。価格不明は登録せず 0円にしない。
  - PC BUILDER は shared/catalog/ を実行時に直接読む（IDは不変。移行前の全パーツID・共有URLが読めることをテスト）。GPU GUIDE・UPGRADE はビルド時反映（`node scripts/catalog/build.js`）。
  - 検証: 致命的（ID重複・参照切れ・型/単位・不正な価格や日付・二重管理・PC BUILD CHECK との矛盾・生成物の不一致）／要確認（古い価格・出典URLなし・価格差）／把握用（未確認値）。
  - CONTROL: パーツデータ画面に「共通パーツデータの品質」（優先順）、GPT分析出力に catalog_validation.json・catalog_issues.csv（ID・項目・現在値・出典・確認日・理由・影響先）。
- **検証**: 全テスト成功（test-catalog 337・test-pc-builder 4751・test-gpu-feature 305・test-gpu-pages 1644・test-gpu-data 75・CONTROL 254 ほか既存すべて）。実ファイルで RTX 5070 の実売相場と消費電力を一時変更 → GPU GUIDE 個別ページ・RX 9070 比較表・gpus.json・UPGRADE・PC BUILDER すべてに反映 → 元に戻して全ファイルがテスト前とバイト一致を確認。Chrome ヘッドレスで代表9ページ×PC/スマホ幅：コンソールエラー0・読み込み失敗0・横はみ出しなし。生成処理の再実行で差分なし。
- **影響範囲**: 表示が変わるのは GPU GUIDE の RTX 5050 個別ページ（推奨電源）と、UPGRADE 診断の RX 590・RX 6650 XT の消費電力（電源判定の目安）だけ。PC BUILD CHECK・GAME PC GUIDE は値の変更なし。
- **未対応・次にやること**: GPU GUIDE の価格目安（reference）の見直し（PC BUILD CHECK の構成見直しとセット）／公式推奨電源9件の出典URLの記録／GPU の VRAM・消費電力・発売年の公式確認／CPU・GPU 以外のパーツの正本化（同じ形で shared/catalog/<category>.json に追加可能）。
- **別AIへの引き継ぎ注意点**: `gpu-guide/gpus.json`・`upgrade-engine.js` の GENERATED ブロック・`shared/catalog/revisions.json` は生成物。直すのは `shared/catalog/*.json` と `gpu-guide/data/gpu-editorial.json`。手順は `shared/catalog/README.md`。公開前に `node scripts/catalog/build.js --check` と `node scripts/catalog/validate.js`。

## 2026-11-14 — Sippo CONTROL：GA4 の取得条件・アクセス指標・充足率・確定日・サイトマップ・検査証拠を改善

- **修正目的**: Sippo CONTROL の分析用出力（GPT 用 JSON）の不足と判定の整合性を直す。特にアフィリエイトの商品・ショップ・掲載位置が全件 `(not set)` になる原因の調査。
- **変更ファイル**（すべて `_control/`。git 管理外）: `lib/ga4.js`（全面改修）、`lib/ga4-metrics.js`・`lib/events.js`（新規）、`lib/metrics.js`、`lib/store.js`、`lib/revenue.js`、`lib/report.js`、`lib/gsc.js`、`lib/health.js`、`lib/settings.js`、`public/app.js`、`README.md`、`test/test-control.js`。公開サイトのファイルは変更なし。
- **調査結果（`(not set)` の原因）**: ※同日の追記で訂正：**原因は未確定**。以下は確認できた事実と仮説で、断定ではない。
  - リポジトリと本番に配信中の `shared/affiliate/affiliate.js` に、product_id / shop / placement / link_url を送る記述がある（コードの記述確認。ブラウザでの実際の送信内容は未確認）。同じ呼び出しで送る link_url は GA4 の linkUrl に全件届いている（間接的な根拠）。
  - GA4 のカスタム定義（3件）は登録済み。CONTROL が登録を初めて確認したのは 2026-11-14 だが、**登録日そのものは不明**（Admin API 無効）。したがって 11/10 以前のクリックが登録前だったとは断定できない。「登録前のクリックだった」は仮説の一つ（他に登録内容の誤り・本番で値が送られていない可能性）。確定には、登録確認後のクリックに有効値が入るか、DebugView で ep.product_id 等を確認する必要がある。
  - カスタム定義付きの問い合わせは GA4 が「2026-09-13 以降のみ完全」（DATA_TRUNCATION_TYPE_PROPERTY＝データ保持期間）として古い日を返さない。90日分32件中13件しか返らなかった。
  - 組み込みの `linkUrl` には全件値が入っている → ショップはリンク先ドメインから判定可能。
  - 別問題として、`127.0.0.1`（ローカル確認）の計測が混入していた（今期間で73件。pcb_add_part 14件・affiliate_click 4件など）。
- **変更内容**: GA4 を本番ホストに絞り込み・除外件数を記録／全体・日別・ページ別・流入元・ランディングページ・エンゲージメントと前期間比較を追加。ユーザー数は期間指定で取得（日別合算しない）／確定日の説明をデータソースごとの実際の最終確定日から生成し、「欠損なし」「速報値を含まない」「保持期間外を含まない」を別の状態に／Sitemaps API の非推奨 `contents[].indexed` を保存・使用せず、URL 検査ベースで未取得・一部・実測を区別／イベントの定義・取得条件・対象ホスト・計測開始日・変更日を明示し、回数・ユーザー数・成約（未取得）を分離、少数データと計測開始前の期間に注意を付けた／検査の実行状態と指摘を分け、HTTPS 転送の指摘に元の応答・転送先・確認日時を付けた。
- **追記（同日・レビュー対応）**: GA4 の「確定済み最終日」を「推定確定最終日（処理待ち期間を除外した推定。値は後から変わりうる）」に改め、各データソースに `finalityBasis`（api / estimated）を追加。欠損（取得範囲）と確定判定を別の文に分離。アフィリエイト詳細に `causeAnalysis`（事実・確認項目ごとの verified / failed / unverified・仮説・確かめ方）を追加し、断定的な診断文を削除。本番応答確認で配信中の affiliate.js の記述を確認する処理を追加。検証スクリプトを「合格／不合格（実際に検査）」「参考表示」「未確認」に分け、再検証は 合格69・不合格0・参考表示15・未確認7。
- **検証（初回。表示だけの項目も OK に数えていたため上の追記で訂正）**: 実データで再取得・再出力した JSON を65項目で検証しすべて OK（PV：日別合計＝ページ別合計＝期間集計 288、期間内アクティブユーザー116 ≦ 日別合計126、チャネル別セッション合計＝全体 151、有効値＋(not set)＝取得件数、linkUrl 5/5件）。テスト：CONTROL 243件・test-analytics 1071件すべて成功。
- **影響範囲**: Sippo CONTROL（ローカル専用ツール）のみ。公開サイト・計測タグへの影響なし。
- **未対応・次にやること**（運営者側の作業）:
  - **http://sippo-pc.jp/ が HTTPS に転送されていない**（2026-11-14 03:18 UTC 確認：HEAD → 200、Location なし、Server: GitHub.com）。GitHub のリポジトリ設定 > Pages > 「Enforce HTTPS」をオンにする。
  - GA4 管理画面 > データの保持 を「14か月」にする（カスタム定義付きの集計が2か月で切れるのを防ぐ。過去分は戻らない）。
  - 次の affiliate_click 以降に product_id / shop / placement に値が入るか確認（入らなければパラメータ名の綴りとスコープを確認）。登録日を機械的に確認したい場合は Google Analytics Admin API を有効化。
  - URL 検査（`cli.js sync inspection`）が未実行のため、サイトマップのインデックス件数は「未取得」。
- **別AIへの引き継ぎ注意点**: GA4 の取得条件を変えたら `lib/ga4.js` の `SCHEMA` を上げる（全期間を取り直す）。イベントを追加したら `lib/events.js` の EVENT_DEFS と MEASUREMENT_CHANGES にも追記する。ユーザー数を日別データから合算しないこと。

## 2026-11-14 — 特商法表記の支払方法に Apple Pay（対応環境のみ）を追加し、公開前チェックを完了

- **修正目的**: 運営者が Square 管理画面で Apple Pay の有効を確認したため、/legal/ の支払方法に反映し、公開前ゲートを閉じる。
- **変更ファイル**: `legal/index.html`（支払方法「クレジットカード、Google Pay、Apple Pay（対応環境のみ）」）、`scripts/release-checklist.json`（applePay: status=enabled、adminSetting=confirmed〔運営者の申告＋Square 設定値 apple_pay:true〕、deviceDisplay=unverified）、`scripts/test-legal.js`（enabled は管理画面確認が前提／実機未検証の間は「対応環境のみ」の記載を必須に。94件）、`PROJECT_STATUS.md`。
- **管理画面と実機の区別**: 管理画面の有効設定＝確認済み（運営者）。Safari での Apple Pay ボタンの実機表示＝未検証（Claude・運営者とも）。
- **検証**: `--release` 成功（94件）。全18テスト成功。Git 管理対象に _control・認証情報なし。
- **未対応・次にやること**: 公開後、iPhone/Mac の Safari で Apple Pay ボタンの表示を確認し deviceDisplay を verified に。
- **別AIへの引き継ぎ注意点**: deviceDisplay を verified にしても「（対応環境のみ）」は消さなくてよい（Apple Pay は Safari 等の対応環境でしか出ないため）。

---

## 2026-11-14 — 500円相談の Square 決済リンクを数量固定の新リンクへ切り替え、決済画面の販売条件を確認

- **修正目的**: 数量を1に固定するため運営者が「支払いを受け付ける」型で作り直した新リンク（`https://square.link/u/HBIZ6W7r`）へ切り替え、公開前の Square 側確認を済ませる。
- **変更ファイル**: `pc-consult/index.html`（500円ボタン2か所の href を新リンクへ。data-track="click_square_500"・data-location・target/rel は維持。申し込みセクションのコメントを更新）、`scripts/release-checklist.json`（paymentLink を追加。各確認に verifiedOn＝確認したリンクと根拠を記録）、`scripts/test-legal.js`（相談室の Square ボタンが全部現行リンクで GA4 計測付き／旧リンクが公開ファイルに無い／確認記録が現行リンクのもの、の検査を追加。90件）、`PROJECT_STATUS.md`。
- **決済画面の確認（表示のみ・入力/支払いなし）**: 金額500円・明細数量1で数量欄なし・小計/注文合計 ￥500（税・手数料・チップの行なし、金額入力欄なし）・定期課金ではない（subscription_only=false）・説明文（サービス内容/500円税込/流れ/7日以内〔翌日起算・土日祝含む〕/キャンセル返金/問い合わせ/legal URL）・加盟店ポリシー「キャンセル・返金ポリシー」（確定条件と一致）・カード入力欄・Google Pay ボタン。決済後の遷移先は旧リンクと同じ Google フォーム（forms.gle/GY2qzrXtGMRTFFSv9 と KfEsjsgaL49My3gu5 は同じフォームIDに解決）。
- **Apple Pay**: Square の設定値（digital_wallets）は apple_pay: true だが、Windows の Chrome では表示されないため実機未確認として release-checklist は unconfirmed のまま。/legal/ には記載しない。
- **旧リンク**: `https://square.link/u/f9NW4Ctc` は Square 側で有効なまま（運営者の指示があるまで無効化しない）。サイトからの参照は0件。
- **検証**: 全18テスト成功。`--release` は Apple Pay 1件のみで失敗（緩めていない）。生成スクリプト再実行で内容の変化なし（PC BUILD CHECK の ps1 は改行コードだけ変わるため戻した）。静的チェック 208 HTML／リンク7,009件、切れは既存の /pc-builds-hub/images/Test1.jpg のみ。PC/スマホ表示確認。公開サイトで内部ファイル（AI_WORK_LOG.md・_control・scripts・README 等）が404であることを確認。
- **未対応（運営者）**: iPhone/Mac の Safari で Apple Pay 表示を確認 → release-checklist 更新（enabled なら /legal/ に追記）。説明文の「数量は「1」を選択してください」は数量欄がなくなったので削除推奨（任意）。
- **別AIへの引き継ぎ注意点**: 決済リンクを替えたら release-checklist.json の paymentLink.url と各 verifiedOn を更新し、確認をやり直す（テストが照合する）。Square の加盟店ID・ロケーションID等の管理用の値は公開ファイルに書かない（短縮URLのみ使用）。

---

## 2026-11-14 — 回答期限を「7日以内」に統一、キャンセル・返金と支払方法を確定、公開ゲートを運営者確認リストに分離

- **修正目的**: 運営者が正式決定した販売条件（回答期限＝決済とフォーム送信の両方の完了から7日以内・暦日）に統一し、Square 側で必要な設定を明確にする。
- **変更ファイル**: `legal/index.html`（販売価格「500円（税込）・1件」、支払方法「クレジットカード、Google Pay」、提供時期＝7日以内・暦日・翌日を1日目・例「11月2日（月）→11月9日（月）」、情報不足は速やかに追加依頼し期限を一方的に延ばさない・変更は同意を得て、キャンセル/返金6項目）、`pc-consult/index.html`（500円ボタン下を同じ条件に）、`scripts/test-legal.js`（7日・暦日・起点と例・延長しない・旧表記の全ページ検査・支払方法と確認状況の一致・公開ゲート）、新規 `scripts/release-checklist.json`（運営者が Square で確認する4項目。Pages では scripts/ ごと非配信）。
- **支払方法の根拠**: クレジットカード＝Square 公式ヘルプ（カード決済は自動受付）。Google Pay＝運営者が決済画面で確認（運営者の申告。Claude は決済画面の2画面目を開いていない）。Apple Pay＝Square の告知（2025-11-04「自動的に有効化」）とヘルプ（設定 > 一般で切り替え）が食い違い、実際の状態は未確認のため記載していない。
- **最終確認画面**: 消費者庁の申込み段階ガイドライン（分量・価格・支払時期/方法・提供時期・撤回/解除・申込期間）。リンク先に委ねる場合は最終確認画面に参照箇所を明確に示すこと、制限的な解約条件は画面上に明示が必要 → Square の説明文・加盟店ポリシーに要点を直接載せ、詳細は /legal/ へ（運営者が設定）。Square の決済ページ1画面目は現状「ワンコイン診断 ￥500・数量ボタン・お会計」のみ。
- **数量**: Square の公式ヘルプに数量固定の記載なし。「支払いを受け付ける」型のリンクは消費税設定が自動適用されるため、作り直す場合は合計500円を必ず確認。数量2以上の扱いは運営者未決定（勝手に決めていない）。
- **検証**: 全18テスト成功（test-legal 83件）。`--release` は運営者確認4件で失敗（緩めていない）。生成スクリプトの再実行で変化0件。コミット候補233ファイルに _control と秘密情報なし。/legal/ と相談室を PC・スマホで表示確認。
- **未対応（運営者）**: release-checklist.json の4項目（Apple Pay・説明文/加盟店ポリシー・数量・合計500円）、Enforce HTTPS。

## 2026-11-14 — 特商法表記の販売条件を確定（回答期限・キャンセル/返金）、公開前の最終検査（※回答期限「5営業日」は旧案。同日に「7日以内」へ変更済み＝下の記録は履歴）

- **修正目的**: 運営者が決めた販売条件を /legal/ と相談室ページに反映し、公開前の残課題を検査する。
- **変更ファイル**: `legal/index.html`（支払方法・提供時期・キャンセル/返金）、`legal/legal.css`（箇条書き）、`pc-consult/index.html`（500円ボタン下の回答期限・キャンセルの説明を表記と一致させた）、`scripts/test-legal.js`（確定条件と相談室ページとの一致を11件追加）、`_control/README.md`（非公開リポジトリでのバックアップ手順）。
- **確定した内容**: 回答期限＝決済と相談フォームの送信が両方完了してから原則5営業日以内（土日祝日を除く）。入力不足・不備のときはメールで確認し、5営業日は必要な情報がそろった日から数える（この扱いは期限ルールから導いた文言。運営者確認を推奨）。キャンセル/返金＝送信前は原則全額、送信後の利用者都合は原則不可、期限超過・運営者都合は全額、法令上の権利は制限しない、原則 Square 経由、連絡先 sippo.pc@gmail.com。
- **支払方法**: クレジットカードは Square 公式ヘルプで「決済リンクではカード決済は自動で受け付ける」と確認。Apple Pay・Google Pay はリンク設定ごとのオン/オフで、実際の状態は確認できず（決済ページは最初の画面だけ閲覧。「お会計」を押すと注文が作られる可能性があるため押していない）→ ページに【要確認】を1件残した。
- **Square の決済ページ（閲覧のみで確認）**: 表示は「シッポ相談室／ワンコイン診断／￥500／数量の増減ボタン／合計はお会計時に計算されます」のみ。説明文・提供時期・キャンセル条件・/legal/ へのリンクは無い。数量を2以上にできる。
- **Pages の除外設定**: リポジトリの workflow は GitHub 管理の pages-build-deployment（dynamic）だけ、.github/ と .nojekyll は無し＝ブランチ公開の Jekyll 3.10（pages.github.com/versions.json）でビルドされるため _config.yml の exclude が効く構成。Pages 設定 API は認証が必要で build_type は直接未確認。
- **検証**: 全18テスト成功（test-legal 71件）。`--release` は【要確認】1件で失敗（想定どおり）。
- **未対応・次にやること（運営者）**: ①Square の決済リンク設定で Apple Pay・Google Pay の状態を確認し legal/index.html に反映 ②Square の決済リンクに説明文（提供時期・キャンセル条件・/legal/ のURL）を追加し、数量を1に固定できるなら固定 ③「合計はお会計時に計算されます」で税・手数料が加算されないことを確認（表記は「500円・総額」）④Enforce HTTPS ⑤公開後に除外ファイルが 404 になることを確認。
- **別AIへの引き継ぎ注意点**: 販売条件を変えるときは legal/index.html と pc-consult/index.html の両方を直し、test-legal.js の期待文言も更新する。

## 2026-11-14 — 公開準備：特定商取引法に基づく表記（/legal/・未決定3項目あり）と内部ファイルの公開防止

- **修正目的**: 有料相談（500円＝Square・1,500円＝ココナラ）の特商法表記を用意し、内部ファイルが GitHub Pages・公開リポジトリから出ないようにする。
- **変更ファイル**: 新規 `legal/index.html`・`legal/legal.css`・`_config.yml`（Pages の exclude）・`scripts/test-legal.js`。変更 `pc-consult/index.html`（500円ボタン下とフッターにリンク）・`pc-consult/style.css`（.apply__legal-link）・`index.html`（フッター）・`privacy/index.html`（本文とフッター）・`sitemap-main.xml`（/legal/）・`.gitignore`（_control/ をフォルダごと除外）・`scripts/test-analytics.js`（_control が無い環境でも動く）・`_control/lib/health.js`（test-legal を追加）。
- **特商法表記の根拠**: 消費者庁「通信販売広告について」「通信販売広告Q&A」（Q15・Q17：氏名・住所・電話番号は、請求時に遅滞なく〔電子メール等で〕提供する旨を表示し、実際に提供できる措置があれば省略可。屋号のみは不可。「遅滞なく」は申込みの意思決定に先立つ十分な余裕）。相談室ページの記載（500円・前払い・Square→フォーム・1件1回の3段階判定）、ココナラのサービスページ（1,500円・お届け日数「要相談」・有料オプション・キャンセルはココナラの安心保証）。Square の決済ページは JavaScript 描画で内容（支払方法・規約）を確認できず。
- **未決定（運営者が決める・ページ上に【要決定】で表示）**: ①Square で使える支払方法 ②回答までの期限 ③キャンセル・返金の条件。`node scripts/test-legal.js --release` は【要決定】が残る限り失敗する（公開前のゲート）。
- **内部ファイル**: リポジトリは公開。sippo-pc.jp で AI_WORK_LOG.md・PROJECT_STATUS.md・README.md・Supabase の手順書と SQL・.ps1 が配信されていた（200）→ `_config.yml` の exclude で配信対象外に（公開ページから参照されていないことを test-legal.js が検査）。ただし GitHub 上では引き続き読める（履歴含む）。_control/ はルート .gitignore でフォルダごと除外（未追跡のまま。管理したい場合は非公開リポジトリへ）。
- **検証**: 全18テスト成功（test-legal 60件・--release は未決定3件で失敗＝想定どおり）。/legal/ を PC・スマホで表示確認、相談室の500円ボタン下のリンクが白地で見えない不具合を修正。コミット候補232ファイルに秘密情報なし。
- **未対応・次にやること（運営者）**: 上記①〜③の決定と反映、請求時開示に約1週間以内で応じられる体制の確認、Square の決済ページ（最終確認画面）に価格・提供時期・キャンセル条件を表示するか /legal/ へのリンクを載せる、GitHub の Enforce HTTPS、Jekyll の exclude は公開後に URL が 404 になることを確認（ローカルに Jekyll が無く事前ビルド不可）。
- **別AIへの引き継ぎ注意点**: 特商法表記の【要決定】を推測で埋めない。_config.yml に公開ページが使うファイルを入れない。_control/ をコミットしない（git add -f 禁止）。

## 2026-11-14 — 公開前の最終総合確認（GA4・プライバシーポリシー・Sippo CONTROL）

- **修正目的**: 公開前に、セキュリティ・GA4計測・プライバシーポリシー・既存サイトを横断で検証する。
- **変更ファイル**: `.gitignore`（新規・ルート。_control/data・secrets・exports とサービスアカウント鍵の二重の除外）、`shared/analytics/sippo-analytics.js`（本番ドメインなら http でも計測。https 限定だと HTTPS 強制が未設定の現状で http の訪問が計測から漏れる＝今回の変更で生じた計測漏れの修正）、`shared/analytics/README.md`、`scripts/test-analytics.js`（http 本番・偽ドメインのケース追加）、`_control/test/test-control.js`（認証情報・管理データが git で追跡されていないこと／ルート .gitignore の検査を追加）。
- **検証結果**:
  - セキュリティ：リポジトリは**公開**。_control/ は未追跡で、data/・secrets/（サービスアカウント鍵・ログイン用トークンが既に置かれている）・exports/ は git の除外対象であることを確認（中身は開いていない）。Pages は Jekyll のブランチ公開で、_ 始まりのファイルは本番で 404（pc-builds-hub/_config.yml で確認）＝_control/ は配信されない。追跡予定のファイルに秘密情報なし。
  - GA4（実ブラウザ・本番URLをローカルファイルで再現し、Google への送信は横取りして届けずに確認）：送信先は G-NDQ8GTKGHC のみ、各ページ page_view 1回・content_group 付き・# とトークン/メール除去、affiliate_click は1クリック1回（GA4 の拡張計測の click は別名で併送）、consult_cta_click / cross_service_click は正しく1回、相談室内リンクは数えない、URL 書き換え（replaceState/pushState）でページビューは増えない＝現在のプロパティでは「履歴イベントに基づくページの変更」はオフと推定、?sippo_ga=off で停止し別ページへ移動しても送信0、?sippo_ga=on で再開、http の本番でも計測、ローカルは送信0。
  - 既存サイト：生成スクリプトを再実行しても変更が消えない（差分なし）、canonical / og:url / robots の変更なし、サイトマップの変更は /privacy/ 追加と sitemap-main の lastmod のみ、GAME PC GUIDE の lastmod は HEAD と同一。PC・スマホでフッターと /privacy/ の表示を確認。全17テスト成功。
- **未対応・次にやること（運営者）**: ①GitHub の Settings → Pages で「Enforce HTTPS」を有効化（http://sippo-pc.jp/ が 200 のまま）②特定商取引法に基づく表示がサイトに無い（500円相談を Square で自サイトから販売しているため、要否と記載事項を確認。法的判断のため専門家・公的情報で確認）③AI_WORK_LOG.md・PROJECT_STATUS.md は sippo-pc.jp 上でも公開されている（既存の状態。秘密情報は含まないが内部の運用情報。非公開にするなら _ 始まりへの移動や Jekyll の exclude を検討）。
- **別AIへの引き継ぎ注意点**: リポジトリは公開。commit 前に `git status` で _control/data・secrets・exports が出ていないことを確認（2重の .gitignore と test-control.js が検出）。`git add -f` は使わない。

## 2026-11-14 — プライバシーポリシー（/privacy/）を新設し、全サイトのフッターからリンク

- **修正目的**: GA4・アフィリエイト・アカウント機能・相談受付の情報の取り扱いを公開する（GA4 の利用規約上も告知が必要）。GPT が修正した下書き（`_control/docs/privacy-policy-draft.md`）をベースに、実装と照合して整えた。
- **変更ファイル**: 新規 `privacy/index.html`・`privacy/privacy.css`・`privacy/privacy.js`・`scripts/test-privacy.js`。フッターへのリンク追加：親サイト index.html、pc-consult、GPU GUIDE（index・gpu.html・個別65件・generate-gpu-pages.js）、PC BUILD CHECK（index・builds 75件・generate-builds.ps1・直下の旧 generate-builds.ps1）、GAME PC GUIDE（index・game.html・30件・generate-games.js）、PC BUILDER、UPGRADE（11件・generate-pages.js）、PC Builds Hub（10件）。フッターのリンクに下線：`gpu-guide/common.css`・`pc-build-check/style.css`・`pc-builds-hub/style.css`。`sitemap-main.xml`（/privacy/ を追加）・`sitemap.xml`（sitemap-main の lastmod）。`game-pc-guide/data/page-dates.json`（ハッシュのみ）。`_control/lib/health.js`（既存テスト一覧に test-privacy を追加）。
- **下書きからの補完（コードで確認できた事実）**: アフィリエイトは Amazon アソシエイト・楽天アフィリエイト・Yahoo!ショッピング（affiliate-master.json の3ショップ）／PC構成投稿サイトは Supabase の認証（メール＋パスワード）と profiles（表示名・アイコンURL・自己紹介）・posts（パーツ構成・画像等。承認制）・likes、投稿はマイページから削除可・アカウント削除機能は無い→問い合わせで対応／相談は Square・Google フォーム・ココナラ・X/Instagram DM（pc-consult と親サイトの導線）／問い合わせ先は sippo.pc@gmail.com（2026-11-14 運営者指定。親サイトのフッターの mailto も同じアドレスに差し替え）／計測停止は共通ローダーの ?sippo_ga=off・on（ボタンと状態表示をページに設置）／ブラウザ内保存（PC BUILDER の保存構成・PC BUILD CHECK の比較リスト・Hub のログイン状態）／外部サービス（GitHub Pages・Google Fonts・jsDelivr を追記）。
- **SEO への配慮**: GAME PC GUIDE はフッター変更で全30ページの lastmod が今日に動いたため、page-dates.json の日付を HEAD に戻して再生成し、sitemap.xml とページ内の更新日が HEAD と同一であることを確認（フッターのリンクは内容の更新ではないため）。GPU GUIDE・UPGRADE は再生成して編集結果と完全一致。PC BUILD CHECK の ps1 は実行せず、テンプレートと75ページの一致を確認。親サイトの /script.js はトップ専用の相対パス画像を読むため /privacy/ では読まず、必要なヘッダー処理だけ privacy.js に持たせた。
- **検証**: 既存テスト14本＋test-analytics（1,063件）＋test-privacy（60件）＋Sippo CONTROL（203件）すべて成功。フッターを持つ公開ページ200件すべてにリンク（重複なし）。Chrome で /privacy/ を PC・スマホ幅で表示（横はみ出し・JSエラーなし、計測停止ボタンで「停止中」表示に切り替わることを確認）、主要8サイトのフッターを目視確認。
- **影響範囲**: 新規URL /privacy/ の追加と、各サイトのフッターに1リンク。既存URL・canonical・既存サイトマップのURLは不変。
- **未対応・次にやること（運営者の確認）**: 制定日／「運営者の氏名・住所は請求時に遅滞なく回答」とする方針／相談情報の保管期間／Hub の Discord 通知を本番で使っているか／Yahoo!ショッピングのアフィリエイトの提供元（バリューコマース等）を明記するか。
- **別AIへの引き継ぎ注意点**: 新しいページ・生成スクリプトを作るときはフッターに `<a href="/privacy/">プライバシーポリシー</a>` を入れる（test-privacy.js が全公開ページを検査）。外部サービス・計測・保存項目を増やしたらポリシー本文も直す。

## 2026-11-13 — GA4 の測定IDを従来の G-NDQ8GTKGHC に戻した（G-M8SF678NH0 は使わない）

- **修正目的**: 旧プロパティ（G-NDQ8GTKGHC）のデータが使えることをユーザーが確認したため、同日に行った測定IDの置き換えを取り消す。未公開のうちに戻したので、旧プロパティへの計測は途切れない。
- **変更ファイル**: `shared/analytics/sippo-analytics.js`（MEASUREMENT_ID のみ）、`scripts/test-analytics.js`（使う/使わない測定IDを入れ替え）、説明文（`shared/analytics/README.md`・`shared/affiliate/README.md`・`PROJECT_STATUS.md`・`_control/README.md`・`_control/lib/ga4.js`・`_control/public/app.js`・`_control/test/test-control.js`）。
- **変更内容**: 測定IDだけを戻した。共通ローダー化（全ページの head はローダー1行）・本番以外で送信しない・URLのトークン/メール除去・content_group・追加イベント（consult_cta_click・cross_service_click・gpu_search_select・game_filter）・SW の版上げ・GAME PC GUIDE の lastmod 互換はそのまま。HTML 199件・生成スクリプトは測定IDを持たないため変更なし。
- **影響範囲**: 公開後も計測先は従来どおり G-NDQ8GTKGHC。
- **未対応・次にやること**: GA4 管理画面の設定（拡張計測の「ブラウザの履歴イベントに基づくページの変更」オフ・カスタムディメンション・データ保持14か月）は**従来のプロパティ G-NDQ8GTKGHC に対して**行う。不要になったプロパティ（G-M8SF678NH0）は GA4 管理画面で削除してよい（サイトからは何も送っていない）。
- **別AIへの引き継ぎ注意点**: 測定IDは `shared/analytics/sippo-analytics.js` の1か所。G-M8SF678NH0 を使わないこと（test-analytics.js が全公開ファイルで検出する）。

## 2026-11-13 — GA4 の計測を共通ローダーに集約（※測定IDは同日に G-NDQ8GTKGHC へ戻した。下の記録の「置き換え」は取り消し済み）

- **修正目的**: SippoPC 全体の GA4 を新しいプロパティ（測定ID G-M8SF678NH0）に切り替え、サービス単位の分析・アフィリエイト/相談導線の計測・二重計測防止・ローカル操作の除外・個人情報の非送信を整え、Sippo CONTROL で分析できるようにする。
- **調査結果**: 既に旧ID G-NDQ8GTKGHC の gtag.js が公開HTML 206件中199件に直書きされていた（未設置7件は部品HTML・offline・ツール・rls-test・未使用の 4k-creative-30man-2.html）。依頼時に提示された貼り付けコードは gtm.js 読み込み＋config 行なしで、そのままでは計測されない形だったため使っていない。ユーザー確認のうえ旧IDは**置き換え**（併用しない）。
- **変更ファイル**: `shared/analytics/sippo-analytics.js`（新規・測定IDはここだけ）、`shared/analytics/README.md`（新規）、公開HTML 199件（gtag.js 7〜9行 → ローダー1行）、生成スクリプト4本（gpu-guide/generate-gpu-pages.js・game-pc-guide/generate-games.js・upgrade/generate-pages.js・pc-build-check/generate-builds.ps1）＋旧コピー generate-builds.ps1、`gpu-guide/gpu-search.js`（gpu_search_select）、`game-pc-guide/script.js`（game_filter）、SW 版上げ（pc-build-check v12＋ローダーをキャッシュ対象に／gpu-guide v12／game-pc-guide v15）、`pc-build-check/test-build-profile.js`（GA4 タグ確認をローダーに変更）、`scripts/test-analytics.js`（新規）、`game-pc-guide/data/page-dates.json`（ハッシュのみ。日付は不変）、Sippo CONTROL（イベント一覧・相談誘導の集計・設定画面の説明・健康診断に test-analytics を追加）、`_control/docs/privacy-policy-draft.md`（下書き）。
- **変更内容**:
  - ローダー: 本番（https の sippo-pc.jp / www）だけ gtag.js を読み込み config。ローカル・http・github.io・?sippo_ga=off のブラウザでは送信しない（gtag 関数は残すので既存コードは無変更で動く）。page_view に content_group（サービスID・CONTROL と同じ判定）。page_location / page_referrer / link_url から # とトークン類クエリを除去、イベントのメールアドレス・email/password 等のキーを除去・100文字に切る。相談室へのリンク consult_cta_click・別サービスへのリンク cross_service_click をクリック委譲で計測（data-track / data-affiliate-track / 外部リンクは除外＝既存イベントと二重にならない）。二重読み込みでも1回だけ動く。
  - GAME PC GUIDE: 計測タグを内容ハッシュから除外し、旧タグで計算済みのハッシュとも一致判定する互換を入れたため、再生成しても lastmod・sitemap は変わらない（全30ページの日付を維持）。GPU GUIDE・UPGRADE は再生成して置き換え後のファイルと完全一致を確認。PC BUILD CHECK の ps1 は過去の事故を踏まえ実行せず、テンプレートと75ページの一致を確認。
- **検証**: 既存テスト14本すべて成功（test-service-worker は 45→47件）、`node scripts/test-analytics.js` 1,058件成功、Sippo CONTROL テスト 203件成功。ローカル配信の主要13ページを Chrome で開き、ローダー1回・サービス判定・JSエラー0・**Google への通信0件**を確認。
- **影響範囲**: 公開後、計測先が新プロパティに変わる（旧プロパティへの送信は止まる）。見た目・機能・URL・canonical・サイトマップは不変。
- **未対応・次にやること（ユーザー側）**: GA4 管理画面で ①拡張計測「ブラウザの履歴イベントに基づくページの変更」オフ（必須）②カスタムディメンション登録 ③データ保持14か月 ④運営者のブラウザで ?sippo_ga=off。プライバシーポリシーの公開（下書きあり）。デプロイ後の確認項目は shared/analytics/README.md と完了報告を参照。
- **別AIへの引き継ぎ注意点**:
  - **gtag.js のタグをページに直書きしない**。測定IDを変えるときは sippo-analytics.js だけを直し、SW 3本の版を上げる。新しいページ・生成スクリプトもローダー1行を入れる（test-analytics.js が全公開HTMLを検査し、未設置・重複を検出する）。
  - 新しいクリック計測を足すときは SippoAnalytics.track(name, params) を使い、入力文字列・個人情報を送らない。data-track 付きリンクはローダーの導線計測から外れる。
  - Sippo CONTROL が API で読むのは GA4 の**数字のプロパティID**（測定IDではない）。認証はサービスアカウント鍵（_control/secrets/、公開しない）。

## 2026-11-13 — Sippo CONTROL（運営管理システム）を新規構築（ローカル専用・_control/）

- **修正目的**: サイト全体の検索流入・技術的な状態・パーツデータの鮮度と整合性・クリック・改善履歴を一元管理し、GPT に渡す詳細レポートを出力する。人間用の簡潔な画面と GPT 用の全件データを同じ集計基盤から出し分ける。
- **変更ファイル**: `_control/` 一式（新規。server.js / cli.js / start-control.cmd / lib/*.js 21本 / public/ 6本 / test/ 2本 / README.md / .gitignore）。**既存サイトのファイルは1つも変更していない**（PROJECT_STATUS.md と本ファイルの追記のみ）。
- **変更内容**:
  - 方式: GitHub Pages では認証を置けないため、**127.0.0.1 だけで待ち受けるローカルの Node サーバー**（依存パッケージなし・npm install 不要）。フォルダ名を `_` 始まりにして Jekyll の公開対象から外した。data/ secrets/ exports/ は .gitignore。
  - 認証: 初回起動でトークン生成（secrets/access-token.txt）、起動時に1回限りのログインURLを表示。HttpOnly・SameSite=Strict のセッション、Host 検査（DNSリバインディング対策）、変更系は専用ヘッダー＋Origin 検査（CSRF対策）、CSP（インラインスクリプト・外部読み込み禁止）、ログイン失敗10回で5分ロック。
  - データ: Search Console API（日別・ページ・クエリ・ページ×クエリ・デバイス・国、サイトマップ、URL検査）、GA4 Data API（既存イベント affiliate_click / click_square_500 / click_coconala_1500 / consult_memo_copy ほか・ページビュー）、PageSpeed Insights API。サービスアカウント（読み取り専用スコープ）で JWT を自前署名。月別 JSON 保存、取得期間の入れ替えで重複なし、未確定日・欠損日・取得条件・リクエスト数を記録、429/5xx は指数バックオフ再試行、取得前に自動バックアップ7世代。**集計に使う GSC プロパティは1つだけ**（二重集計防止）。
  - 画面（10画面）: 全体状況（状態バナー・変化の理由の文章・KPI・推移グラフ・サービス別・要対応）／改善候補／検索分析／サービス別／健康診断／パーツデータ／クリック・収益／GPT分析出力／改善履歴・効果測定／設定。ダークテーマ・PC/スマホ対応。未接続時は「未取得」と表示し架空値を出さない。
  - 判定: ルールベース（しきい値は設定画面で変更可）。流入減は最小件数＋z≤−2 で偶然の揺れを除外、前期間が揃わない比較はしない、クリック変化を表示回数とCTRの寄与に分解（原因は断定しない）。
  - 健康診断: ファイル検査（206 HTML・リンク6,722本・サイトマップ189URL・JSON・canonical/noindex/title。**大文字小文字を区別**して GitHub Pages と同じ判定）、既存テスト14本の実行、ローカル Chrome/Edge で主要9ページ×PC/スマホの JS エラー検査（GA4 等の計測はブロック）、本番の HTTP 応答、外部リンク（アフィリエイトは対象外）。
  - パーツ検査: gpus.json / prices.json / parts.json / part-prices.json / price-bands.json / guide.json / affiliate-master.json / upgrade-engine.js を読み取りのみで突き合わせ、確認日の古さ（基準日数はデータ別に設定可）とサイト間の価格・消費電力・VRAM・コア数の食い違いを表示。
  - GPT 出力: ZIP（report.md＝GPT への分析指示・要点・問題候補・制限、README.md、manifest.json＝行数とSHA-256、data/*.json・*.csv 全件、10万行で分割）、MD 単体、JSON 単体。対象はサイト全体／サービス／ページ／検出された問題。出力前に鍵・トークン・SAアドレス・ローカル絶対パスの混入を機械検査。
  - 改善履歴: 手動登録・JSON 取り込み（重複除外）・commit 候補表示。改善日を除いた前後 N 日（既定7/28/56）を比較し、同期間のサイト全体の変化を併記（因果関係を断定しない注記つき）。
  - 収益: クリック数（GA4）と収益額を分離。収益は ASP 管理画面の確定額の手入力のみ（推定しない）。
- **検証**: `node _control/test/test-control.js` 202件成功（モックの Google API でページ送り・未確定日・差分取得の重複なし・再試行・権限エラー、認証・CSRF・Host・パストラバーサル、レポートの全件性と秘密情報の非混入など）。既存テスト14本すべて成功（変更前後で同じ）。テスト用データで全10画面を Chrome の PC(1366px)・スマホ(390px) 幅で撮影し、横はみ出し・コンソールエラー・CSP 違反なしを確認。
- **実データで見つかったこと**（本番モードで実行）:
  - `http://sippo-pc.jp/` が https へリダイレクトされず 200（GitHub Pages の「Enforce HTTPS」を確認。2026-07-24 の調査メモと同じ）。
  - `/pc-builds-hub/` の `images/Test1.jpg` が存在しない（onerror で no-image.svg に置き換わるため見た目は崩れない）。
  - `shared/parts/part-prices.json` の19項目が確認日 2026-09-03 のまま（60日超）。gpus.json の価格が PC BUILDER の価格.com 中央値より30%以上低いGPUが9件（既知の課題）。RX 590・RX 6650 XT の消費電力が gpus.json と upgrade-engine.js で違う。
  - 本番のサイトマップ193URLはすべて正常応答（中央値472ms）。主要ページで JS エラーなし。
- **影響範囲**: 公開サイトへの影響なし（`_control/` は Jekyll により公開されない。既存の HTML/JS/JSON は未変更）。
- **未対応・次にやること**:
  - ユーザー側: Google Cloud でサービスアカウント作成 → `_control/secrets/google-service-account.json` に配置 → Search Console（制限付き）と GA4（閲覧者）にそのアドレスを追加 → 設定画面でプロパティを入力（手順は `_control/README.md`）。
  - 任意: GA4 で product_id / shop / placement をカスタムディメンション登録（商品別クリック用）。
  - 上記の実データの指摘（http→https、Test1.jpg、part-prices の更新）は CONTROL 上の「改善候補」として残してある。
- **別AIへの引き継ぎ注意点**:
  - `_control/` は**公開しない前提**。リポジトリ直下に `.nojekyll` を置くと `_control/` が公開されてしまう（テストで検出）。分析データ（data/ exports/）や secrets/ をコミットしない。
  - CONTROL はリポジトリのデータを**読むだけ**。パーツデータの修正は従来どおり各サービスの生成元・データファイルで行う。
  - 画面とレポートは同じ集計関数（`_control/lib/metrics.js` / `issues.js`）を使う。表示用に数値を別計算しないこと。
  - 有料 AI API は使わない方針。外部送信は Google 公式 API と、ボタンで実行した本番応答・外部リンク確認だけ。

## 2026-11-10 — GPU GUIDE：ヘッダーに検索（🔍）を追加し、全ページからGPUを探せるように

- **修正目的**: GPU名の検索欄がトップの比較表（ページ中ほど）にしか無く、使いにくかった。GPU個別ページからは検索できなかった。
- **変更ファイル**: `gpu-guide/gpu-search.js`（新規）、`gpu-guide/common.css`（`gpu-qs-` 接頭辞のスタイルを末尾追記）、`gpu-guide/index.html` / `gpu-guide/gpu.html`（script 1行）、`gpu-guide/generate-gpu-pages.js`（script 1行）、`gpu-guide/sw.js`（v10→v11・キャッシュ対象に gpu-search.js）、`gpu-guide/gpu/*/index.html`（再生成65件）
- **変更内容**:
  - 固定ヘッダー（sticky）の右端に「🔍 検索」ボタン（スマホはアイコンのみ）を JS で差し込み。押すとヘッダー直下に検索パネルが開き、GPU名の一部（例: 5070 / 9070xt）で候補を最大8件表示→選ぶと `/gpu-guide/gpu/<id>/` へ移動。
  - 表記ゆれは index.html の `?gpu=` 解決と同じ正規化（GeForce/Radeon/AMD・記号を無視）。先頭一致→スコア順。gpus.json は初回に開いたときだけ読む。
  - トップでは候補の最後に「比較表で「○○」を絞り込む」を出し、既存の #gpuSearch に入れて比較表へスクロール（既存の比較表検索はそのまま）。
  - キーボード: 「/」で開く、↑↓で選択、Enterで移動、Escで閉じる。パネル外クリックで閉じる。
  - スマホ（≤520px）のトップでは、ヘッダーが375px幅からはみ出していたため（変更前から約11px超過）「ランキング」リンクを非表示に。
- **影響範囲**: GPU GUIDE のトップ・gpu.html・個別65ページのヘッダー。URL・canonical・sitemap・本文・データは不変。
- **検証**: test-gpu-pages 1,644 / test-gpu-feature 304 / test-gpu-data 75 すべて通過。ヘッドレスChrome（1280px・375px）でトップと RX 9070 ページを確認：候補表示・Enterで個別ページへ移動・横はみ出しなし。
- **未対応・次にやること**: 他の子サイト（PC BUILD CHECK等）への横展開は未実施。
- **別AIへの引き継ぎ注意点**: 個別ページへの読み込みは `generate-gpu-pages.js` のテンプレートにある。生成物を直接編集しないこと。gpu-search.js はヘッダーの `.header-nav` を前提にしている。

## 2026-11-09 — GPU GUIDE：RX 9070 詳細ページを購入判断ページへ強化（比較・実機レビュー・ローカルAI・Steel Legend・FAQ）

- **修正目的**: RX 9070 のページがスペックとスコアの羅列で、RTX 5070 との違い・弱点・実際の使用感が分からず購入判断に使えなかった。あわせて全GPUページ共通の不整合（AMDページへのDLSS表記、公式値を下回る推奨電源、スコアをFPSと誤認させる説明、CPU相性の過度な断定）を修正。
- **変更ファイル**: `gpu-guide/content/rx-9070.json`（新規。結論・比較・実機レビュー・VRAM/AI・Steel Legend・FAQ・出典・逆リンク）、`gpu-guide/generate-gpu-pages.js`（content 読み込み・差し込み `{{種類:id}}`・各セクション描画・FAQPage・検証追加・共通表記修正）、`gpu-guide/style.css`（`gf-` 接頭辞のスタイルを末尾追記）、`gpu-guide/sw.js`（v9→v10）、`gpu-guide/cpu-recommendations.json`（rx-9070 の6文のみ）、`gpu-guide/test-gpu-feature.js`（新規・304件）、`gpu-guide/gpu/*/index.html`（再生成65件）
- **変更内容**:
  - GPU個別の追加コンテンツを `content/<id>.json` に置く仕組みを追加。数値は直書きせず `{{raster:id}}` `{{psu:id}}` `{{price:id}}` などで gpus.json / `pc-builder/data/prices.json`（gpuChips・確認日つき）/ `upgrade-engine.js` の `GPU_POWER_SPEC` から引く。解決できない差し込みは例外で生成停止。
  - RX 9070：ヒーロー直下の一行結論、結論（おすすめ／向かない）・評価カード・スコアの意味・目次・PC BUILDER導線、RTX 5070比較表（スマホはカード化）＋RX 9070 XT／RX 7800 XT／RTX 2080、独立した実機レビュー（使用環境・理由・良かった点・気になった点・計測なしの注記）、VRAMとローカルAI（ROCm の Linux/Windows 対応状況）、Steel Legend（GPU共通＝AMD公式／製品固有＝ASRock公表値を分離、650W と 700W を区別、ケース確認ポイント）、購入前チェック＋FAQ7問、出典と確認日。title/description を実態に合わせ、FAQPage（画面と同一）と dateModified を追加。Review/AggregateRating は入れない。
  - 逆リンク：rtx-5070 / rx-9070-xt / rx-7800-xt / rtx-2080 のヒーローに RX 9070 ページへの案内を追加。
  - 全GPU共通：スコアは相対評価で実測FPSではないと明記／機能スコアの説明を「アップスケーリング」に／解像度表と長所の DLSS 表記をブランド別（AMD・GTXはFSR）に／推奨電源は GPU_POWER_SPEC にある11GPUで公式値表示（RTX 5070 Ti 650-750W→750W 等）／gpuChips がある現行GPUの価格カードに実売の参考（確認日つき）を併記／比較カードの%とCPUボトルネック説明に注記。
- **影響範囲**: GPU GUIDE 個別65ページの文言（上記の共通修正）。URL・canonical・sitemap（66URL）は不変。gpus.json・スコア計算・他GPUの数値は変更なし。一覧・比較・PC BUILD CHECK・UPGRADE・PC BUILDER は無変更。
- **検証**: 既存テスト全通過（gpu-pages 1,644 / gpu-data 75 / cross-links 63 / upgrade 209+73 / pc-build-check 5本 / PC BUILDER 4,625 / game-pc-guide 2本）、新規 test-gpu-feature 304件（混入テストで fps・温度・aggregateRating・生成物直接編集を検出することを確認）、再生成の決定性、Playwright 6ページ×5幅（360〜1440）で横はみ出し・重なり・CLS・JSエラー0、FAQ開閉・目次ジャンプ、PC BUILDER `?gpuid=rx-9070` で RX 9070 が選択済み。html-validate のエラー2件は変更前と同一（既存）。
- **未対応・次にやること**:
  - ASRock 公式ページは自動取得不可（Incapsula）。Steel Legend の寸法・700W等は運営者提供の公表値。公開前に公式ページで目視確認を。
  - note レビュー記事の実在URLが分かれば `content/rx-9070.json` の sources などに追加（推測URL禁止）。
  - prices.json の gpuChips は 2026-10-31 確認。45日で古くなるので更新時に再生成。
  - cpu-recommendations.json の他GPUにも「ボトルネックになることはなく」等の断定が約38件残る（今回は rx-9070 のみ修正し、全ページに注記を追加）。
  - 既存：GPU一覧の360px幅で ranking-tab が12px横はみ出し／PC BUILDER 初期描画の CLS が大きい／header nav と score-breakdown の aria 指摘（いずれも変更前から）。
- **別AIへの引き継ぎ注意点**:
  - 生成物 `gpu-guide/gpu/<id>/index.html` を直接編集しない。RX 9070 の文章は `content/rx-9070.json`、数値は各情報源を直す。`test-gpu-feature.js` が再生成との一致を検査する。
  - 実機レビューに実測値（fps・温度・騒音・W・AI速度）を足さない（テストで検出）。運営者の体験を一般化しない。
  - style.css を変えたら `gpu-guide/sw.js` の CACHE_NAME を上げる。

---

## 2026-11-08 — PC BUILDER の画面を整理し、完成イメージ（模式図）を右列へ移して高品質化（未コミット）

- **修正目的**: 製品カードの情報が多く（1枚約330px・スペック4枠）、検索条件も常に5つ出ていて、初心者がどれを選べばよいか判断しにくかった。模式図はページ下部（PCで約3,500px下）にあり、選んでいる最中に完成形を確認できなかった。
- **変更ファイル**: `pc-builder/index.html`（右列の先頭に「完成イメージ」・検索バー・詳細フィルターの折りたたみ・スマホの「完成図」ボタンとシート・詳しいグラフの折りたたみ・版番号 20261108a）、`pc-builder/js/pb-app.js`（`renderList` のカード・`priceCard`・`renderFilterUi`・`previewParams`/`previewFacts`/`renderPreview`・シート・非対応の確認）、`pc-builder/js/pb-charts.js`（`preview()` を全面改修・`radMount()` を追加）、`pc-builder/js/pb-flow.js`（`cardBrief()` を追加・`MISSING_ONLY` を公開）、`pc-builder/style.css`、`pc-builder/test-pc-builder.js`（4,380→4,625件）、`pc-builder/README.md`
- **カード**: 1行で「製品名・互換性（対応／要確認／非対応）・メーカー・主要仕様1〜2個（`cardBrief`：CPU=ソケット、GPU=VRAM、マザボ=ソケット＋サイズ、メモリ=規格＋容量、SSD=容量＋種類、電源=W、ケース=対応サイズ、クーラー=空冷/水冷〔＋ラジエーター〕）・価格と価格の種類・選ぶ」。要確認／非対応は理由の1行目を表示（隠さない）。コア数・クロック・性能指数・価格の時点と出典・全仕様は「詳細を見る」（`<details>`・初期は閉）。詳細を開いたままでも選べる。
- **フィルター**: 初期表示は 検索・並べ替え・詳細フィルター（件数バッジつき）の1行と「非対応を隠す」スイッチ。メーカー・スペック・価格上限・互換性（3段階）・中古GPUは折りたたみの中に残した（削除なし）。「絞り込みを解除」を追加。
- **非対応の扱い**: 初期値を「非対応を隠す」に変更（件数はスイッチ横に表示、1タップで全件）。選択中の製品は隠さない。非対応の製品を選ぶときは理由つきの確認を出す（選ぶこと自体はできる）。
- **判定の表示の修正**: カードの判定から「映像出力（GPU未選択）」「CPUクーラー未選択」の“まだ選んでいない”知らせを外した（カテゴリの状態と同じ扱い。`pb-flow.js` の `MISSING_ONLY`）。以前はマザボ選択後・GPU未選択だと内蔵GPUの無いCPUがすべて「非対応」になり、初期値を「非対応を隠す」にすると一覧から消えてしまうため。知らせは詳細の中に「まだ選んでいないパーツについて」として残す。互換性判定ロジック（`pb-compat.js`）は変更なし。
- **完成イメージ**: 右列（900px以上かつ高さ620px以上で追従。低い画面では固定しない）の先頭に、模式図・実データの補足・合計・互換性の概要。スマホは上部バーの「完成図」でシート表示（一覧のスクロール位置を保つ）。模式図はSVGのみで、奥行きのある内壁・ガラスの反射・シュラウド・影。データで分かる範囲だけ形に反映：マザボの大きさ、メモリのスロット数と枚数、GPUの長さ（ケース上限に対する比率＋上限線・超過は赤）・厚さ（スロット数）・ファン数・16ピン/8ピン、空冷＝ヒートシンク＋ファン、簡易水冷＝ポンプ＋ホース＋ラジエーター（長さはサイズ、位置はケースの対応位置データから一例）、電源のW・奥行き、M.2/SATA/HDD、ケース付属＋追加ファン、拡張カード、ケースに入らないマザボは赤い点線。グラボ製品が未選択なら点線の汎用表現。未選択は点線のプレースホルダー。今選んでいるカテゴリを光らせ「○○はここ」と表示、パーツを押すとそのカテゴリへ。新しく入ったパーツだけ短く出現（常時アニメーションなし・reduced-motion で無効）。「模式図（イメージ）」と寸法比・取り付け位置を保証しない旨を常に表示。
- **その他**: 「このパーツは何をするもの？」は初期で閉じる。選び終えたら「次へ」ボタンを強調。詳しいグラフ（7タブ）は折りたたみ（構成Bを作ると自動で開く）。下の結果エリアから模式図を削除。
- **検証**: test-pc-builder 4,625/4,625（`cardBrief` 全製品、模式図 ケース形状×クーラー×グラボ製品の全組み合わせで NaN なし、GPU長さの比率、id の衝突なし ほか）、validate-parts（形式エラーなし）、test-cross-links 63/63。ヘッドレスChrome（CDP）の操作テスト 119/119：CPUから11カテゴリを順に選ぶ・全カテゴリのカード・検索/詳細/フィルター/並べ替え・互換性3状態と非対応の確認・模式図の更新とデータ整合（GPU長さ比 0.856=304/355、ファン数、16ピン、メモリ枚数、電源W、ラジエーター位置）・保存/復元/共有URL・A/B比較・グラフ7タブ・購入リンク・GPU GUIDE/PC BUILD CHECK/GAME PC GUIDE/UPGRADE/PC Builds Hub からの引き継ぎ・320〜1920pxの9幅で横スクロールなし・JSエラー/404なし。改善前（HEAD）との計測（メモリ一覧）：カード平均 332→89px（PC）/335→134px（スマホ）、1画面に見えるカード 4→8 / 2→5、一覧の高さ 2,077→1,200px / 4,150→1,742px。
- **未対応・次にやること**: 実機（iPhone Safari・Android Chrome・タブレット）での目視は未実施（ヘッドレスChromeのみ）。Mini-ITX のマザボがデータに無いため、Mini-ITX ケース（Terra）は常に「入らない」表示になる。ケースのファン取り付け位置はデータが文章（fanMountText）なので、模式図のファン位置は一例（前面→背面→天面の順）。
- **別AIへの引き継ぎ注意点**: 模式図の形は `pb-charts.js` の `preview(p, {id})`。同じページに2枚描く（右列 `pvA`・スマホのシート `pvS`）ので id 接頭辞を必ず変える（`display:none` 側の `<defs>` を参照するとグラデーションが消える）。データに無い値で形を作らないこと（ファン数不明なら `fan--generic` の点線）。

## 2026-11-01 — PC BUILDER に一括リセットを追加・価格まわりの言葉をわかりやすく

- **修正目的**: 選んだパーツを一度に外せるようにする。「確認日なし」「実売確認価格」「参考中央値」「未確認」など、初めての人に意味が伝わらない表示をやめる。
- **変更ファイル**: `pc-builder/js/pb-app.js`（`resetBuild`・`dateJa`・`plainLabel`、価格・合計・購入先・比較の文言）、`pc-builder/js/pb-score.js`（コスパが評価不可の理由の文言だけ。計算は変更なし）、`pc-builder/index.html`（FAQ・並べ替えの文言、下のリセットボタンの名前、版番号 20261101a）、`pc-builder/style.css`、`pc-builder/test-pc-builder.js`（4,372→4,380件）、`pc-builder/README.md`
- **言い換え**: 実売確認価格→最安値の目安／参考中央値→同等品の相場／参考価格（未確認）→おおまかな目安／「2026-10-30確認」→「10月30日時点」／確認日なし→表示しない（「合計には含めません」だけ）／仕様の未確認→情報なし／参考価格 未登録→価格情報なし。価格の3区分・45日ルール・合計とコスパの扱いは変更なし。
- **一括リセット**: 左の進み具合の下（何か選んだときだけ）と構成パネルの下に「↺ 選んだパーツをすべて外す」。確認後に編集中の構成のパーツを外し、CPUから選び直す状態に戻す。
- **検証**: test-pc-builder 4,380/4,380（画面文言に内部の呼び方が残っていないかの検査を追加）。ヘッドレスChrome（1440 / 390px）で、詳細を全部開いた状態でも「確認日・日付なし・未確認・参考中央値」が画面に出ないこと、リセットで選択0・CPUに戻ること、空のときはボタンが出ないことを確認。コンソールエラー0・スマホの横スクロールなし。
- **未対応**: 互換性の理由文の「未登録です」（Sippoのデータに値が無いという意味）はそのまま。

## 2026-10-31（2）— PC BUILDER の画面（UI/UX）を全面改善・5角形グラフの欠け方を修正

- **修正目的**: パーツをよく知らない人でも、製品の違いを見ながら迷わず1台を完成させられる画面にする。5角形グラフが途中で欠けて見える問題を直す。
- **変更ファイル**: `pc-builder/index.html`（画面の骨組み：左カテゴリ／中央カード／右グラフ・合計・構成／下に詳細。スマホ上部バー。FAQに N/A の説明）、`pc-builder/style.css`、`pc-builder/js/pb-app.js`、`pc-builder/js/pb-charts.js`（レーダー）、新規 `pc-builder/js/pb-flow.js`（案内の判定）、`pc-builder/test-pc-builder.js`（4,106→4,372件）、`pc-builder/README.md`
- **5角形が欠けた原因**: 前回（2026-10-31）の修正で、評価不可の軸が1つでもあると塗りを消し、その軸の両側の辺を描かない仕様にしていた。作りかけの構成（マザボ・メモリ未選択で拡張性やコスパが評価不可）や、確認日つきの価格が無い構成で頻繁に起き、「形が壊れている」ように見えた。
- **修正**: 基準枠は常に描き、点数のある隣り合う軸の区間（中心と2頂点の三角形）だけを塗る。評価不可の軸は点線・N/A札・「N/A」ラベル。0点や推測値で閉じない。スコアの計算式は変更なし。
- **案内の改善**: 必須／おすすめ／任意を構成で判定（内蔵GPUのCPUではGPUを「おすすめ」、付属クーラーのCPUではクーラー任意）、必須パーツの進み具合、「次へ：○○を選ぶ」、選んだあとのトーストで次を案内。カテゴリの役割（パソコンの頭脳 など）と「このパーツは何をするもの？」。
- **カードと絞り込み**: 主要スペック4つのカード、価格区分つきの短い価格表示、互換性の状態と理由1行、スペック別・互換性モード（すべて／非対応を隠す／対応だけ）の絞り込み、12件ずつの表示。
- **その他**: 合計の注意は1行＋折りたたみ、互換性の概要に上位2件の理由、構成一覧の各パーツから購入リンクへ移動、スマホは上部バーで3画面を切り替え（選択数・ゲーム性能・合計を表示）。
- **検証**: test-pc-builder 4,372/4,372、既存12本すべて成功。ヘッドレスChrome（1440 / 1024 / 390 / 375px）で、空の状態→自由に組む→「次へ」で必須パーツ完成までの操作、スペック・互換性の絞り込み、選択中の表示、購入リンクへの移動、2構成比較、プリセット、6サイトからの引き継ぎ、不正URLを確認。コンソールエラー0・横スクロールなし。改善前後のスクリーンショットは作業用フォルダに保存（リポジトリには入れていない）。
- **既存機能への影響**: データ・価格の扱い・互換性チェック・スコア計算・共有URL形式・保存形式・アフィリエイト・他サイトからの引き継ぎは変更なし（旧URLの `?b=` もそのまま復元）。
- **未対応・次にやること**: 実機での目視確認、製品画像（権利確認が必要）、カードの比較表示（2製品を並べる）、ヒーロー部分のさらなる簡略化。

## 2026-10-31 — PC BUILDER 公開前の最終改善（GPU価格・コスパの公平性・メモリ/SSD拡充）（未コミット）

- **修正目的**: 古いGPU価格でコスパが高く見える問題、評価不可が0点に見えるレーダー、メモリ・SSDの実在製品不足を解消し、公開可能な品質に近づける。
- **変更ファイル**: `pc-builder/data/prices.json`（`gpuChips` 11チップ・型番一致の価格7件追加・価格の3区分 `_meta.tiers`）／`pc-builder/data/parts.json`（メモリ実在 4→15、NVMe SSD 1→12）／`pc-builder/js/pb-db.js`（`tier`・`valid`、GPUは gpuChips 優先・`guidePrice` 別保持）／`pc-builder/js/pb-score.js`（合計は有効な価格だけ、コスパの分母を固定・両方の性能が必要・±10/30/50%）／`pc-builder/js/pb-charts.js`（評価不可の軸で線を途切れさせる）／`pc-builder/js/pb-app.js`・`style.css`（価格の区分表示、合計の限界、BTOとの違い、購入リンクの注意、型番で検索）／`pc-builder/js/pb-import.js`（PC BUILD CHECK 引き継ぎ時の価格基準の説明）／`pc-builder/test-pc-builder.js`（3,762→4,106件）／`pc-builder/README.md`
- **変更内容**:
  - GPU価格: 価格.com ランキング1〜5ページ（2026-10-31確認）で、gpus.json の新品GPU 11チップの「掲載製品の最安値の中央値」を `prices.json` の `gpuChips` に登録（3製品以上のみ、GRE・VRAM違いは除外）。gpus.json は変更せず、PC BUILDER 上では「GPU GUIDE掲載 約○円（別基準・日付なし）」と並べて表示。中央値が無いGPU（主に旧世代）は「参考価格（未確認）」で合計・コスパに入れない。
  - 価格の3区分（実売確認価格／参考中央値／参考価格〔未確認〕）を全価格に付け、合計は有効な価格だけ。古くなった価格（45日超）も合計・コスパから外す。
  - コスパ: 分母を CPU・GPU・マザボ・メモリに固定（価格未登録のパーツが多いほど高得点になる偏りを解消）、ゲーム・動画編集の両方が必要（内蔵GPU構成が100点になる問題を解消）、有効な価格が無ければ評価不可。変更前後の比較は最終報告を参照。
  - レーダー: 評価不可の軸があると中心まで線を引いて0点に見えていたため、塗りつぶさず評価できた軸どうしの辺だけ描くよう変更。「算出」表記を「計算値」に。
  - メモリ11・SSD11を追加（Corsair・TEAMGROUP・CFD公式、Crucial は国内正規代理店CFD販売、KIOXIA公式）。Crucial/ KIOXIA は CFD・KIOXIA の日本語仕様表。Samsung・WD・Lexar・G.SKILL・ADATA は読めず（404/403/JS描画）登録せず。
- **影響範囲**: PC BUILDER のみ（未公開）。gpus.json・part-prices.json・upgrade-engine.js・他サイトのファイルは変更なし（git diff 0）。PC BUILDER に Service Worker は無い。
- **検証**: test-pc-builder 4,106/4,106、既存12本すべて成功。`scripts/check-affiliate-links.js` 58件すべて正常。ヘッドレスChrome（1440 / 375px）で全操作・6サイト引き継ぎ・不正URL・購入リンクのURL（tag=sippo79-22・楽天ID・型番検索）を確認、コンソールエラー0・横スクロールなし。
- **未対応・次にやること**: gpus.json の価格更新（GPU GUIDE側。候補は PROJECT_STATUS）、memory/SSD の価格（型番一致は6件のみ）、AMD GPU のエンコーダー照合、実機での目視確認。
- **別AIへの引き継ぎ注意点**: `prices.json` の gpuChips は gpus.json の id がキー。価格の `tier` と `valid` を見ずに合計・コスパを計算しない。

## 2026-10-30（2）— PC BUILDER のデータ拡充・価格の扱いの見直し・評価式の再検証（未コミット）

- **修正目的**: 公開前に、実在製品の仕様をそろえて「要確認」「評価不可」を減らし、古い価格で合計やコスパを安く見せないようにする。
- **変更ファイル**: `pc-builder/data/parts.json`（CPU 29→56、マザボ実在 5→8、グラボ製品 5→7、電源実在 5→13、ケース 8→15、クーラー実在 11→13。既存の CPU 28件・電源4件・ケース3件・クーラー2件の仕様を補完）／新規 `pc-builder/data/prices.json`（小売目安の価格表）／`pc-builder/data/rules.json`（B850 チップセット、`pricing`、エンコーダーの照合記録）／`pc-builder/js/pb-db.js`（価格の優先順位・古い価格・ゲーム指数の兄弟型番借用・エンコーダー照合フラグ）／`pc-builder/js/pb-score.js`（コスパの価格変動±10%、理由の追記）／`pc-builder/js/pb-app.js`・`style.css`（価格の出典表示・「＋未登録n点」）／`pc-builder/validate-parts.js`（主要仕様の不足を別集計）／`pc-builder/test-pc-builder.js`（1,978→3,762件）／`pc-builder/README.md`
- **変更内容**:
  - CPU仕様: Wikipedia 世代別ページの製品表を MediaWiki API で展開し、結合セルを展開して読んだ（版を固定した `oldid` URL を出典に）。AMD・Intel 公式は自動取得できず（amd.com タイムアウト、intel.com 404リダイレクト）。CPUの主要仕様不足 24件→0件。
  - 実在製品の追加: 公式ページで読めたものだけ（ASUS マザボ3、ASUS グラボ2、Corsair 電源5・Cooler Master・Antec・Super Flower 各1、Corsair・LIAN LI・Fractal ケース7、DeepCool・Corsair クーラー2）。MSI・GIGABYTE・Crucial・Kingston・Seasonic・be quiet!・Noctua・NZXT・Thermaltake は 403/429/WAF で読めず、迂回はしていない。ASRock は本文が空（JS描画）。
  - 価格: 2026-10-30 に価格.com の人気ランキングを手で確認。メモリは既存の参考価格（part-prices.json 2026-09-03）の約2〜5倍、SSD 約2.5〜3倍、GPU（gpus.json）約1.3〜1.7倍。PC BUILDER は `prices.json`（製品・同クラスの小売目安、千円単位、確認日・出典つき）を優先し、メモリ・SSDは既存の目安に戻らない（未登録表示）。GPUは gpus.json が唯一の情報源のため値は変えず、実売との差の注意を表示。
  - 評価式: 同条件のベンチマークを合法的に使える出典が無く（TechPowerUp は robots.txt で禁止、PassMark は拒否）、係数は変えていない。コスパに価格±10%時の点数・GPU価格の注意・既存目安の使用・古い価格を追加。動画編集に「世代差を含まない」注意。エンコーダー表は NVIDIA 公式表と38件照合し一致。
- **影響範囲**: PC BUILDER のみ（未公開）。共有データ（gpus.json・part-prices.json・upgrade-engine.js）は変更していない。PC BUILDER に Service Worker は無いのでキャッシュ版上げは不要。
- **検証**: `node pc-builder/test-pc-builder.js` 3,762/3,762。既存12本（gpu-data 75 / gpu-pages 1,643 / build-check 145 / build-profile 6,555 / build-price 349 / service-worker 45 / motion 39 / upgrade-engine 73 / gpu-article 209 / game-content OK / new-release 95 / cross-links 63）すべて成功。ヘッドレスChrome（1440 / 390 / 375px）で検索・追加・数量・削除・比較・全タブ・保存・共有・6サイトからの引き継ぎを確認、コンソールエラー0・横スクロールなし。
- **未対応・次にやること**: ①gpus.json・part-prices.json の価格更新（PC BUILD CHECK / GPU GUIDE 側の判断）②メモリ・SSD の実在製品（Crucial・Kingston・WD は読めず）③AMD GPU のエンコーダー照合④ケース3件のベイ数・SF850 の奥行き⑤価格は45日で「古い」表示になるので、公開後も定期的に `prices.json` を手で更新。
- **別AIへの引き継ぎ注意点**: `prices.json` は手動更新（スクレイピング基盤を作らない方針）。価格.com の数値は人気ランキング掲載の最安値で、型番が一致したものだけ `items` に入れる。`scratchpad` の一時スクリプトはリポジトリに入れていない。

## 2026-10-30 — 新サービス PC BUILDER（/pc-builder/）を新規作成し、既存6サイトから導線を設置（未コミット）

- **修正目的**: パーツを自由に選び、互換性（対応／要確認／非対応）と5角形の性能グラフ（ゲーム・動画編集・配信・拡張性・コスパ）で確認できる自作PCシミュレーターを追加し、既存サイトの利用者を誘導する。
- **変更ファイル**:
  - 新規 `pc-builder/`：`index.html` / `style.css` / `js/pb-db.js`（DB）/ `js/pb-compat.js`（互換性）/ `js/pb-score.js`（スコア）/ `js/pb-codec.js`（共有URL・保存）/ `js/pb-import.js`（引き継ぎ）/ `js/pb-charts.js`（SVGグラフ・模式図）/ `js/pb-app.js`（画面）/ `data/parts.json` / `data/rules.json` / `data/presets.json` / `sitemap.xml` / `test-pc-builder.js`（1,978件）/ `validate-parts.js` / `README.md`（計算式・判定表・データの決まり）
  - 導線: `shared/nav/sippo-nav.js`（SERVICES に PC BUILDER）、ルート `index.html`（サービス直下にNEWカード・フッター）、`gpu-guide/generate-gpu-pages.js`＋再生成65ページ（「このGPUを使ってPCを組む」`/pc-builder/?gpuid=`）、`pc-build-check/script.js`（診断結果「この構成をカスタマイズする」）、`game-pc-guide/generate-games.js`＋`style.css`＋再生成30ページ（「このゲーム向けにPCを組む」）、`upgrade/upgrade-diagnose.js`（GPU交換を提案したとき「交換前と交換後を比べる」）、`pc-builds-hub/post.js`（「この構成を再現する・編集する」）
  - SEO: ルート `sitemap.xml`（インデックスに pc-builder を追加）、`llms.txt`
  - SW版上げ: `pc-build-check/sw.js` v11（script.js・shared/nav はキャッシュ優先のため）、`game-pc-guide/sw.js` v14
- **データの方針**: GPUチップは gpus.json、CPUゲーム指数・GPU公式推奨電源・電源/クーラー価格は upgrade-engine.js、CPU/メモリ/SSD/マザボ価格は part-prices.json を参照し、parts.json には書かない。新規パーツの仕様は今回メーカー公式ページ（一部CPUは Wikipedia＝二次情報と明記）で**実際に読めた値だけ**を入れ、読めなかった値は null（互換性は「要確認」、スコアは「評価不可／参考値」）。MSI・Seasonic・be quiet!・Noctua・NZXT・Crucial・Kingston の公式サイトは自動取得が拒否・タイムアウトで確認できなかったため、それらの製品は登録していない。AMD・Intel の公式ページも読めなかったため、CPUは Wikipedia の表で読めた値だけを登録（出典は二次情報と明記）。
- **登録数**: GPUチップ65（gpus.json）／グラボ製品5／CPU29／マザボ12（うち機種未指定7）／メモリ10（同6）／ストレージ6（同5）／電源9（同4）／ケース8／CPUクーラー13（同2）／ケースファン4／拡張1（同1）。
- **生成物の確認**: GPU GUIDE・GAME PC GUIDE とも、変更前に再生成して差分0を確認してから生成スクリプトを修正。差分は導線カードと、既存の仕組みどおりの CSSハッシュ・更新日（page-dates.json）だけ。
- **検証**: `node pc-builder/test-pc-builder.js` 1,978/1,978。既存テスト（test-gpu-data 75 / test-gpu-pages 1,643 / test-build-check 145 / test-build-profile 6,555 / test-build-price 349 / test-service-worker 45 / test-motion 39 / test-upgrade-engine 73 / test-gpu-article 209 / test-game-content OK / test-new-release 95 / test-cross-links 63）すべて成功。ヘッドレスChrome（CDP）で、6サイトからの導線クリック→引き継ぎ、検索・絞り込み・数量・削除・合計・A/B比較・詳細7タブ・保存・共有URL・不明ID・壊れたURL・構成名のXSS無害化、PC 1440/1280px・スマホ 390/375px で横スクロールなし・コンソールエラーなしを確認。
- **未対応・次にやること**: 下記 PROJECT_STATUS の「PC BUILDER」課題を参照（公開前の目視確認、null 項目の公式確認、PC BUILD CHECK 静的75ページへの導線、専用OGP画像、ショップ価格の登録、外観プレビューの高度化）。
- **別AIへの引き継ぎ注意点**: parts.json に推測値を入れない（validate-parts.js が未確認一覧を出す）。計算式・定数を変えたら README.md の式も直す。GPU GUIDE からのパラメータは `?gpuid=`（`?gpu=` は scripts/test-cross-links.js の旧形式検出に当たるため使わない）。pc-builder は自前のSWを持たない（ルートSWはネットワーク優先）。

## 2026-10-23（2）— GAME PC GUIDE 新作判定を発売日と生成日だけで行うよう修正

- **修正目的**: 「新作・正式版」欄の判定が、発売日と関係のない日付（価格の確認日・全ページの公式スペック確認日の最新）を「今日」の代わりにしていた問題を解消する。
- **修正前の問題**: 基準日＝max(価格確認日, 各 guide.json の checked)。古いゲームの確認日を更新してもそのゲーム自体は新作にならないが、基準日が暦とずれるため、確認日しだいで①新作が載らない（10/18基準でMW4が漏れた）②期限切れが残る③確認日を先の日付で書くと他の新作が早く消える④発売予定タイトルが「発売」と表示される、が起きる。静的生成のため、生成し直さないかぎり新作表示は終わらない。Palworld の「正式版」ラベルは id 名指しの特例だった。
- **変更ファイル**:
  - 新規 `game-pc-guide/new-release.js`（判定の本体）、`game-pc-guide/test-new-release.js`（回帰テスト95件）
  - `generate-games.js`（判定を new-release.js に置き換え。基準日は生成日〔日本時間〕。テスト用に GAME_GUIDE_TODAY で固定できる。releaseDate / fullReleaseDate の形式・status の検査を追加。新作欄の並びは日付の新しい順・同日は登録順。新作欄と一覧カードの「新作」チップに掲載最終日 data-new-until を出力）
  - `script.js`（一覧ページで、掲載最終日を過ぎた新作欄の項目・「新作」チップを閲覧時に外す。新作欄が空なら欄ごと隠す）
  - `data/games.json`（Palworld の releaseDate を fullReleaseDate に移動。値 2026-07-10 は変えていない）、`sw.js`（v13）、再生成物（index.html・page-dates.json）
- **判定基準**: 判定日＝fullReleaseDate（正式版の日）があればそれ、なければ releaseDate。当日〜365日後（両端含む・既存の期間のまま）が新作。upcoming・未来の日付・日付なしは新作にしない。不正な形式は生成を止める。early-access は従来どおり期間に関係なく新作欄に載せる（新作チップは付けない）。
- **表示の変化**: なし（2026-10-23 時点の新作欄は修正前後とも MW4・WARDOGS・鬼武者・Palworld・バイオ レクイエム・CoD・Tarkov の7件、同じ順）。ゲーム詳細ページ30件の差分は0。
- **検証**: test-new-release 95/95（旧ロジックに戻すと3件NGになることを確認）、test-game-content OK（4,982件）、test-cross-links 63/63、test-build-profile 6,555/6,555。Chrome で日付を固定し、2026-11-16 0:00 JST に Tarkov、11-22 に CoD、2027-10-24 に MW4 が外れることと、検索・絞り込み7パターンを確認。
- **別AIへの引き継ぎ注意点**: 詳細ページのヒーローと関連ゲーム欄のカードの「新作」チップは、生成し直すまで残る（閲覧時に外すのは一覧ページだけ）。新しく発売されたタイトル（upcoming→released）を新作欄に出すには、データの更新と再生成が必要。早期アクセスから正式版になったら status を released にして fullReleaseDate を書く。

## 2026-10-23 — GAME PC GUIDE に Call of Duty: Modern Warfare 4 を30タイトル目として追加

- **修正目的**: 2026-10-23発売のMW4を、既存のCoDページ（BO7・Warzone向けシリーズページ）とは別の個別ページとして追加する。CoDページに残っていたMW4の推奨GPU「RTX 3060」（Steamの表記）を、Activision公式の「RTX 3060 Ti」に合わせる。
- **一次情報（2026-10-23確認）**: Activisionサポート「Modern Warfare 4のPCシステム要件」、Call of Duty公式ブログ（2026-09-29 PC版技術情報）、公式サイト（発売日）、Activisionサポート「Call of Duty向けのTPM 2.0およびSecure Boot」。表記の食い違い：推奨Intel CPUはサポートページ i7-8700／ブログ・Steam i7-8700K。Steamの推奨GPUは今も RTX 3060（Activisionの2ページは 3060 Ti）。ページ上で両方を注記した。
- **変更ファイル**:
  - 新規: `game-pc-guide/content/modern-warfare-4/guide.json`（公式スペック3段＋共通必須条件・解像度別目安・ポイント・追加セクション3つ・FAQ8件）、生成物 `games/modern-warfare-4.html`
  - データ: `data/games.json`（MW4を末尾に追加。cod の aliases から mw4 を外し、カード文言・point を訂正）、`data/image-rights.json`（MW4＝判定C・displayBasis operator-decision で表示）、画像 `images/modern-warfare-4.jpg・.webp(1200×675)・-thumb.webp(640×360)・-mini.webp(192×108)`（運営者が用意した codMW4.webp 1200×676 を16:9に1px切り詰めて4サイズ化。元ファイルは削除）、`content/cod/guide.json`（MW4の旧Steam表と出典を削除、lead・ポイント・FAQ を訂正、MW4への案内 seeAlso、related に MW4、確認日を10-23に。BO7のSteam表記は再確認して変化なし）
  - 仕組み: `generate-games.js`（任意項目 `sections`＝追加の解説セクション・`seeAlso`＝別ページへの案内枠・builds[].`who`＝「こんな人に」を追加。新作判定の基準日を「価格の確認日と各ページの公式スペック確認日のうち最新」に変更）、`style.css`（上記の見た目のみ）、`test-game-content.js`（一覧カードの画像判定を display 設定に合わせる）、`sw.js`（v12）
  - 掲載数: ルート `index.html`（3か所）、`game-pc-guide/index.html` の meta description、`tools/post-release-checklist.md` を29→30
- **構成**: ①Ryzen 5 7500F＋RTX 5060 / RX 9060 XT・16GB・fhd帯 ②Ryzen 7 7800X3D＋RTX 5070 / RX 9070・32GB・wqhd-x3d帯（推定） ③Ryzen 7 7800X3D＋RTX 5070 Ti / RX 9070 XT・32GB・high帯。迷ったらこれ＝①。fpsの数値は載せていない（未実測）。
- **影響範囲**: 既存29ページは任意項目を使わないため、生成物はCSSの `?v=` 以外変化なし（追加前に確認済み）。CoDカードを関連欄に表示する battlefield / rainbowsixsiege / wardogs はカード文言の変更で更新日が10-23に動いた。新作欄の顔ぶれは MW4 が増えただけ（基準日の変更で既存の判定は変わらない）。
- **検証**: test-game-content OK（30ページ・検査4,932件・注意0）、test-cross-links 63/63、test-build-profile 6,555/6,555。Chrome ヘッドレスで一覧の検索・絞り込み13パターン、MW4ページのPC幅・390px幅（横はみ出しなし）、一覧の新作欄、CoDページの案内枠を目視確認。
- **未対応・次にやること**: 公開後は MW4 ページ・CoDページ・一覧の本番表示と SW v12 を確認する。Steamの推奨表記（RTX 3060 / i7-8700K）がActivision側に揃ったら注記を外す。
- **別AIへの引き継ぎ注意点**: MW4の画像は利用条件を確認できていない（判定C）。表示は運営者の判断（2026-10-23）で、許諾を得たものではない。セキュアブート等の説明は「設定変更を促さない・BitLocker回復キーの注意」を崩さないこと。

## 2026-10-18（6）— GAME PC GUIDE 7タイトルを除くゲーム画像の復活

- **修正目的**: 運営者の判断で、7タイトル（ff14 / cyberpunk2077 / fortnite / minecraft / gta5 / eldenring / overwatch2）を除く22タイトルの既存画像を一覧カード・ヒーロー・新作欄に戻す。7タイトルは画像なしのまま。OGP・構造化データは全ページ共通の自作 ogp.jpg のまま。
- **変更ファイル**:
  - 復元: `game-pc-guide/images/` に22タイトル×3（.jpg・.webp・-thumb.webp）＝66ファイル（削除前のコミット 6f3a757 から。新規取得なし）。`valorant.jpg` は中身がWebPだったためChromeで同じ画像をJPEGに変換
  - 追加: 22タイトルの `-mini.webp`（192px幅。新作欄の96px表示×2倍密度用。既存サムネの縮小のみ）
  - 修正: `generate-games.js`（表示ルール・srcset/sizes・OGPは常に共通）、`test-game-content.js`（非表示維持の検査）、`style.css`（カードのサムネを画像・タイルとも16:9に統一）、`sw.js`（v11、画像は成功した応答のみキャッシュ）、`data/image-rights.json`（displayPolicy・displayBasis）、`tools/post-release-checklist.md`、再生成物
- **表示ルール**: display:true かつ（grade A/B または displayBasis "operator-decision"）の画像だけ表示。`displayPolicy.neverDisplay` の7タイトルは表示しない（生成・テストで強制、ファイルも置かない）。表示設定でもファイルが欠けていればタイル表示で生成は続ける（テストは検出）。権利の grade（C/D）は変更していない。
- **解像度**: カードは640px版（srcsetで1200px版も候補）、ヒーローは srcset により1倍密度では640px版・高密度では1200px版、新作欄は192px版。
- **検証**: 既存テスト11本成功、test-game-content OK（誤設定3種で検出を確認）、再生成3回一致、html-validate・CSS構文エラー0、31ページ×3幅で横はみ出し・CLS・JSエラー0、全ページ×3幅で7タイトルの画像へのリクエスト0、ヒーローのルール違反0、SW v10→v11 切り替えPASS。
- **注意点**: 復活した22タイトルのうち apex / battlefield / valorant / lol / genshin は調査で判定D（各社ポリシー上、事業者サイトでの利用は対象外）、残り17は判定C（条件未確認）。表示は運営者の判断であり許諾を得たものではない。
- **公開**: commit 6272ab9 を origin/main へ push、Pages デプロイ run 39129011358 success。本番で復活22タイトルの88ファイルが200、非表示7タイトルの21ファイルが404、sw.js v11、トップのカードは画像22・タイル7、og:image は ogp.jpg を確認。

## 2026-10-18（5）— GAME PC GUIDE 正式公開・公開後検証

- **修正目的**: 2026-10-18（1）〜（4）の改修を本番（GitHub Pages）へ公開し、公開後の動作を確認する。
- **公開**: commit `4f62e94`（173ファイル：追加35・削除89・変更49）を `origin/main` へ push（早送り。force push・履歴の書き換えなし）。公開方式は従来どおり main への push による「pages build and deployment」。run 39100830505 が success（2026-10-18 14:32 JST 完了）。
- **公開後の検証（https://sippo-pc.jp）**: 新規ブラウザで26項目すべてPASS（トップ・全29ページの200/h1/新CSS/新OGP/タイトルタイル、検索・絞り込み・戻る、楽天リンク〔APEX直リンク・4商品は検索〕、SW v10 有効化と旧キャッシュなし、ルート「GPU 65枚」「29タイトル」、GPU GUIDE・PC BUILD CHECK・UPGRADE・PC相談が200、C・D画像へのリクエストなし、4xx/5xx・JSエラーなし）。旧画像89件はすべて404。ogp.jpg・style.css・script.js・games.json・affiliate-master.json・ルート index.html は本番とローカルが一致。
- **キャッシュありの状態**: デプロイ直前に訪問したブラウザは、GitHub Pages の `Cache-Control: max-age=600` により最大10分間は旧トップを表示した（旧HTML＋旧CSSで一貫しており崩れはない）。期限切れ後の再訪問で新版になり全項目PASS。同じブラウザでの再訪問ではSW経由で新CSSが配信された。
- **検証できなかったこと**: Playwright の永続プロファイル（ヘッドレス）では Service Worker が有効にならず（新規の空プロファイルでも同じ。検証ツール側の制約と判断）、オフライン表示もツールのオフライン設定がSWの通信に効かないため確認できなかった。実機のスマホ・Safari も未確認。
- **未対応・次にやること**: `game-pc-guide/tools/post-release-checklist.md` の SNS（OGP）・Google画像検索の確認。
- **別AIへの引き継ぎ注意点**: GitHub Pages は max-age=600。公開直後10分は旧版が見える利用者がいる。

## 2026-10-18（4）— GAME PC GUIDE 公開直前の最終整理（C判定画像の削除・OGP作り直し・楽天リンク）

- **修正目的**: 公開前に残った3点（未参照のC判定画像、出所不明のOGP画像、楽天アフィリエイトのリンク切れ）を解消する。
- **変更ファイル**:
  - 削除: `game-pc-guide/images/` のC判定画像54ファイル（18タイトル×jpg/webp/thumb）、旧OGPの派生 `ogp.webp`・`ogp-thumb.webp`（いずれも git 履歴には残る。履歴の書き換えはしていない）
  - 差し替え: `game-pc-guide/images/ogp.jpg`（外部素材なしの新規作成。1200×630）
  - 追加: `game-pc-guide/tools/ogp.html`（OGP画像の元データ）、`game-pc-guide/tools/post-release-checklist.md`（公開後に確認する旧画像URL89件とキャッシュ）
  - 修正: `game-pc-guide/generate-games.js`・`test-game-content.js`（表示を許可していない画像はC・Dとも公開ディレクトリに置かない検査に統一、OGPの高さ630）、`game-pc-guide/index.html`（og:image:height 800→630）、`data/image-rights.json`（ogp を判定Aに更新、運用メモ）、`shared/affiliate/affiliate-master.json`（下記4商品の楽天のみ）、再生成物
- **楽天リンク**: 既存の運用（2026-08-18 の RX 7700 XT / RX 7900 XTX と同じ）に合わせ、url を空にして旧URLを retiredUrl に退避、status:"sold-out"＋note で検索フォールバックへ。対象は RX 7800 XT（ショップ商品ページ404・3回確認）、RTX 5090（「現在ご購入いただけません／販売期間外」）、RX 7900 GRE・RX 7900 XT（「現在こちらの商品は取扱いがありません」）。RTX 5070 は再確認で200・9ショップ出品中（160,050円〜）だったため変更なし（前回の404は一時的と判断）。アフィリエイトIDは変更していない（検索リンクは既存の affiliateId で生成）。GPU GUIDE の旧 `affiliate-links.js` にも同じURLがあるが、描画関数はどこからも呼ばれておらず表示に出ないため触っていない。
- **検証**: 既存テスト11本成功、test-game-content（画像権利の検査を含む）OK、再生成3回一致、html-validate・CSS構文エラー0、Playwright 32ページ×3幅で問題0、操作22項目PASS、SW v9→v10 PASS、`check-affiliate-links.js` 直リンク58件すべて正常、切り替えた4件は実ブラウザで楽天検索結果（商品一覧あり）に着地。作業ツリー全体で旧画像（HEADの89ファイル）とハッシュ一致するファイルなし。
- **未対応・次にやること**: 公開後は `game-pc-guide/tools/post-release-checklist.md` に沿って旧画像URLの404、SNSのOGPキャッシュ、Google画像検索を確認する。
- **別AIへの引き継ぎ注意点**: ゲーム画像を戻すときは `data/image-rights.json` の _readme の手順に従う（画像ファイルを置き、根拠つきで grade・display を更新）。OGP画像を作り直すときは `tools/ogp.html` から書き出す。

## 2026-10-18（3）— GAME PC GUIDE ゲーム画像の権利調査・画像なし表示への切り替え

- **修正目的**: ゲーム画像30枚の利用条件を調査し、確認できない画像を公開ページから外す。あわせて公開前の軽微な表記を直す。
- **変更ファイル**:
  - 追加: `game-pc-guide/data/image-rights.json`（30枚の判定・根拠URL・確認方法の記録）
  - 修正: `generate-games.js`（display:true の画像だけ表示。それ以外はタイトルタイル。OGPはサイト共通画像）、`style.css`（タイトルタイル）、`test-game-content.js`（画像権利の検査）、`content/cod/guide.json`・`data/games.json`（MW4の日本の発売日）、`content/gta5/head.html`（構造化データの画像）、`games/*.html` ほか再生成物
  - 削除: 判定Dの11タイトルの画像33ファイル（`images/<id>.jpg・.webp・-thumb.webp`。git履歴には残る）
  - サイト外: ルート `index.html`（GPU掲載数 28→65 を4か所。BOM・CRLF維持）
- **調査結果**: A 0枚 / B 1枚（ogp.jpg：ゲームIPを含まない自サイトのバナー。作成者・素材の確認が条件）/ C 18枚 / D 11枚（Apex・BF6〔EA〕、VALORANT・LoL〔Riot〕、FF14〔Square Enix〕、GTA5〔Rockstar〕、Cyberpunk〔CDPR〕、Fortnite〔Epic〕、Minecraft〔Mojang〕、ELDEN RING〔FromSoftware〕、原神〔HoYoverse〕）。各社の許諾は個人・非商用のファン活動が中心で、広告と有料相談への導線を持つ事業者サイトは対象外。画像の入手元の記録も無い。装飾的な掲載は著作権法32条の引用にも当たりにくいと判断。
- **対応**: 29タイトルすべてを、ゲームの著作物を含まないタイトルタイル（ジャンル色・自作の図形アイコン・ゲーム名の文字）に切り替え。D の画像ファイルは公開ディレクトリから削除。C の画像ファイルは残してあるが、どのページからも参照していない（許諾が取れたら image-rights.json の grade・basis・display を更新して再生成すれば表示できる）。
- **その他の修正**: CoD MW4 の発売日を「日本では2026年10月23日」に（Steam英語ストアの表記は10月22日）。PC BUILD CHECK の価格差の注記を「同じくBTO完成品の目安だが、パーツごとの価格からの概算で確認時期も違う」と正確に。ルートトップのGPU掲載数を GPU GUIDE の公開件数（個別ページ65・gpus.json 65）に合わせた。
- **検証**: 既存テスト11本成功、test-game-content（画像権利の検査を追加。誤設定2種で検出を確認）、再生成3回一致、html-validate・CSS構文エラー0、Playwright（ルート含む31ページ×3幅）で問題0、操作22項目PASS、SW v9→v10 テストPASS、トップの転送量 約0.6MB→約0.21MB。`scripts/check-affiliate-links.js` は 62件中 正常58・要確認3・リンク切れ1〜2（RTX 5070 / RX 7800 XT の楽天リンクが404）。
- **未対応・次にやること**:
  - 画像を再び使うには権利者の許諾（またはプレスキット等の利用条件の確認）が必要。C の画像54ファイルは公開ディレクトリに残っており、URLを直接開けば見える。不要なら削除する。
  - affiliate-master.json の楽天リンク（RTX 5070 ほか）を人がブラウザで確認して status を更新する。
- **別AIへの引き継ぎ注意点**:
  - 画像を表示に戻すときは image-rights.json に根拠URLと判定（A/B）を書く。推測で display:true にしない（生成とテストが止まる）。

## 2026-10-18（2）— GAME PC GUIDE 公開前の最終監査・修正

- **修正目的**: 全面改修の公開前に、情報の信頼性・関連サイトとの価格整合・生成処理と Service Worker の安全性を監査し、必要な箇所だけ直す。
- **変更ファイル**:
  - 追加: `game-pc-guide/data/page-dates.json`（ページごとの内容ハッシュと更新日）
  - 修正: `game-pc-guide/generate-games.js`、`test-game-content.js`、`style.css`（末尾に3ルール追加）、`index.html`（解像度表の表記）、`sw.js`（注記のみ・版はv10のまま）、`data/price-bands.json`（各帯に evidence / basis）、`data/games.json`（Fortnite・Tarkov・Starfieldの構成説明）、`content/{eldenring,palworld,fortnite,starfield,rainbowsixsiege}/guide.json`、`images/valorant.jpg`（中身がWebPだったのをJPEGに変換）、`games/*.html`・`sitemap.xml`（再生成）
  - サイト外: ルート `index.html`（「人気25タイトル」→「29タイトル掲載」、本文の25→29を2か所。BOM・CRLFは維持して3行のみ変更）
- **変更内容**:
  - 構成カードのGPUスコアバーを、GPU GUIDEの総合スコア（DLSSなどの機能評価を含む）から描画性能（rasterScore）に変更。総合スコアだと RTX 5060 Ti(75) が RTX 3080(72) を上回って見え、本文「公式推奨（RTX 3080）にわずかに届かない」と矛盾していた（ラスターは68 vs 74で本文が正しい）。テストに「本文の比較表現とラスターの大小の一致」を追加。
  - 誤りの修正: ELDEN RING FAQ（GTX 1660 SUPERは推奨GTX 1070と同程度〜やや上。「間」は誤り）、Palworld FAQ（少し下→やや下）、Starfield（コスパ構成は推奨RX 6800 XTをやや下回る旨を明記）、Tarkov（GPUは公式推奨より下と明記）、Fortnite（結論欄で推奨列GPUと最高品質列のスコアを混同していた不具合を解消・高画質モードの注記）、R6S（最低VRAMにArc A380 6GBを追記）。
  - 予算帯ごとに根拠（販売例を確認＝observed／推定＝estimated）を持たせ、推定の帯はページに「推定」と表示。PC BUILD CHECK の参考価格は算出方法が違い低めに出ることを本文に明記。
  - sitemap の lastmod を「ページ内容が変わった日」に。内容ハッシュが同じなら日付を動かさない（CSS/JSの版番号は除外）。ページ下部に「最終更新／公式スペック確認／価格確認」を表示し、JSON-LD の dateModified と一致させた。再生成3回で全出力がバイト一致することを確認。
  - CSS/JS の URL に内容ハッシュ `?v=` を付与。旧SW（v9）は CSS をキャッシュ優先で返すため、付けないと公開直後の初回表示で新HTML＋旧CSSが混ざることを実ブラウザで再現・確認（付けると初回から新CSS）。
  - 画像の width/height を実寸に合わせた（13枚が16:9以外）。ヒーローの alt を「ゲーム画面イメージ」→「タイトル画像」（キービジュアルのため）。
- **影響範囲**: game-pc-guide 全体とルート index.html の3行。PC BUILD CHECK・GPU GUIDE は無変更。
- **検証**: 既存テスト11本すべて成功（game-pc-guide / cross-links / gpu-guide×2 / pc-build-check×5 / upgrade×2）。Steam公式データ26件を再取得し23タイトルのスペック表を機械照合（不一致0、わざと偽の型番を入れると検出）。出典URL 44件の到達確認（403の3件はボット遮断）。html-validate 構造エラー0、CSS構文エラー0、Playwright 全29ページ×3幅で横はみ出し・CLS・JSエラー0、操作22項目PASS、旧URL転送29/29、SW v9→v10 の切り替えで旧キャッシュ削除と新CSS適用を確認。
- **未対応・次にやること**:
  - PC BUILD CHECK の価格マスター（`shared/parts/part-prices.json`、2026-09-03）がメモリ・SSD相場の上昇を反映しておらず、GAME PC GUIDE の予算より2万〜6万円低い。修正案は PROJECT_STATUS「優先度A」参照。
  - ゲーム画像30枚の出典・利用許諾が記録されていない（git上は「Add files via upload」）。
  - ルートSW（sw.js）は activate 時に自分以外の全キャッシュ（game-pc-guide-v10 を含む）を削除する既存の挙動がある（表示の新しさには影響しない）。
  - ルート index.html の「GPU 28枚掲載」は gpus.json（65件）と食い違う可能性（GPU GUIDE側の数え方を確認）。
- **別AIへの引き継ぎ注意点**:
  - `data/page-dates.json` は生成物。手で日付を書き換えない（内容が変わったときだけ generate-games.js が今日の日付にする）。
  - 本文で「公式推奨を上回る／届かない」と書くときは GPU GUIDE の `rasterScore` で確かめる（テストが矛盾を検出する）。
  - 既存ファイルを sed -i で編集すると BOM が落ちることがある（ルート index.html で発生）。BOM・CRLF のあるファイルは Node でバイト単位に置換する。

## 2026-10-18 — GAME PC GUIDE 全面アップグレード（デザイン刷新・全29ページの情報再調査・生成処理のNode化）

- **修正目的**: テンプレ文の使い回しが多かったゲーム別ページを、ゲームごとの公式スペック（出典・確認日つき）と固有情報で作り直す。2026年の価格高騰に合わせて予算目安を実勢に直す。トップを「ゲームから探して比べられる」構成に刷新する。
- **変更ファイル**:
  - 追加: `game-pc-guide/generate-games.js`（新ジェネレーター）、`game-pc-guide/data/price-bands.json`（予算目安の唯一の情報源）、`game-pc-guide/content/<slug>/guide.json`（29タイトル分。GTA5は最小限）
  - 修正: `game-pc-guide/data/games.json`（全面）、`index.html`（全面）、`style.css`（全面）、`script.js`（全面）、`test-game-content.js`（全ページ＋整合性検査へ拡張）、`Generate-StaticGames.ps1`（Node版を呼ぶラッパーに）、`game.js`（旧URLを静的ページへ転送）、`llms.txt`、`sw.js`（v10）、`content/gta5/head・top・body.html`（予算をプレースホルダー化）、`games/*.html`・`sitemap.xml`（再生成）
  - サイト外: `scripts/test-cross-links.js`（ゲームページの退行検知の対象を `header-link-ext` → 共通ナビ・GPU GUIDE/PC BUILD CHECKへのリンクに変更）、ルート `sitemap.xml`（game-pc-guide の lastmod のみ）
- **変更内容**:
  - 生成処理を PowerShell → Node（`generate-games.js`）へ。データ不整合（存在しない予算帯・関連ゲーム・解像度表記漏れ・プレースホルダー残り）を検出したら何も書き出さず止まる。sitemap の lastmod は実行日ではなく各ページの確認日。
  - 予算は `price-bands.json` のバンド（entry / fhd / fhd-x3d / fhdplus / wqhd / wqhd-x3d / high / ultra）で管理し、生成時に games.json の price・budget・budgetMin/Max に書き戻す。本文中は `{{band:fhd}}` `{{priceChecked}}` で参照。
  - 2026年10月時点のBTO実勢に合わせて予算を引き上げ（例: RTX 5060構成 15万→17万〜21万円前後、RTX 5070構成 20万→25万〜32万円前後）。
  - 全タイトルの公式スペックを再調査（Steam公式API・Riot・Epic・Mojang等）。主な修正: スト6の「144fps」構成を廃止（対戦は60fps固定）、Battlefield→Battlefield 6を明記、CoD→BO7/Warzone＋10/22発売予定のMW4、Overwatch 2→Overwatch（2026年2月改称）、ARKはASE/ASAを区別、Palworldは1.0正式版、Tarkovは1.0（推奨メモリ64GB）、ボダラン4は8コアCPU必須のため6コアCPU構成を廃止、Minecraftは2026年7月の新公式要件、鬼武者/WARDOGS（早期アクセス）/バイオRE:Rの発売状況。
  - 新規購入向け構成から古いCPU（Ryzen 7 5700X / 5600G など）と RTX 3050 を外し、AMD GPU（RX 7600 / 9060 XT / 9070 / 9070 XT）の候補を全構成に併記。
  - トップ: 一覧カードを静的HTML化（JSはデータ取得をやめ絞り込みのみ）。検索（別名・ひらがな・全角対応）＋ジャンル・負荷・予算・用途の絞り込み、条件はURLに保存（戻るで復元）。「人気」バッジを廃止し「新作・正式版」（確認日から1年以内）に。初心者ガイドを GPU/CPU/メモリ/VRAM・解像度・fps・最低と推奨の違い・価格帯 に再構成。Google Fontsの読み込みを廃止。
  - 詳細ページ: パンくず、結論カード、公式スペック表（公式＝インディゴ／Sippo独自＝ティールで区別）、3段階までの構成カード（VRAM・AMD候補・GPU GUIDEスコアと公式推奨GPUの位置）、解像度別表、ゲーム固有ポイント、FAQ（FAQPage JSON-LDと自動一致）、出典と確認日、関連ゲーム、次にやること。BreadcrumbList / WebPage / FAQPage を出力。
- **影響範囲**: game-pc-guide 全体。PC BUILD CHECK は games.json の id/slug/title/builds(gpu, target) を読むため互換を維持（test-build-profile.js 6478件成功）。
- **検証**: `node game-pc-guide/test-game-content.js` OK（わざと144fpsを入れると検出することも確認）／`scripts/test-cross-links.js` 63件成功／html-validate 全30ページ構造エラー0／CSS構文エラー0／Playwright（Chrome）で全29ページ×375・768・1440pxの横はみ出し0・CLS 0・JSエラー0、検索・絞り込み・戻る復元・キーボード操作・旧URL転送の22項目PASS。
- **未対応・次にやること**:
  - 原神は公式一次情報でPC版の最新スペックを確認できず「参考値」表示（`specUnverified`）。黒い砂漠は日本版の動作環境ページを確認できずSteam版の値を掲載。
  - PC BUILD CHECK の予算スケール（例: 15万=RTX 5060）が今回の実勢価格（17万〜）とずれている。PC BUILD CHECK側の見直しが必要（今回は触っていない）。
  - 価格は月1回程度 `price-bands.json` を見直して再生成。MW4発売後（10/22〜）にCoDページを更新。
  - ゲーム画像（images/*.jpg）の利用許諾は未確認のまま（既存アセットを継続使用）。
- **別AIへの引き継ぎ注意点**:
  - `games/*.html` と index.html の `GENERATED:*` マーカー内、llms.txt の一覧は生成物。`node game-pc-guide/generate-games.js`（または従来どおり `Generate-StaticGames.ps1`）で再生成する。
  - 価格を本文に直書きしない。`{{band:キー}}` を使う。公式スペック表で公式に無い項目は「記載なし」と書く。60fps上限のゲームは guide.json に `fpsCap: 60` を付ける（テストが144/240表記を弾く）。
  - GTA5 は `guide.json` の `legacyHtml: true` で旧来の head/top/body.html を本文に使う（FAQPage等は head.html に手書き。FAQを変えたら両方直す）。

## 2026-10-14 — GAME PC GUIDE：GTA5ページを全面強化（Enhanced/Legacy公式スペック・GTA6 PC版の状況・FAQ）

- **修正目的**: クリックが伸びているGTA5ページ（URL据え置き）を、汎用テンプレ文から書き下ろし本文に置き換え、GTA6に向けた買い替え判断まで答えられるページにする。
- **変更ファイル**:
  - `game-pc-guide/Generate-StaticGames.ps1`（ゲーム個別の書き下ろし本文 `content/<slug>/` に対応・GTA5のtitle/description）
  - `game-pc-guide/content/gta5/head.html` `top.html` `body.html`（新規・本文の正）
  - `game-pc-guide/data/games.json`（GTA5：description・budget・caution、4K構成 Ryzen 7 7800X3D + RTX 5070 Ti を追加）
  - `game-pc-guide/games/gta5.html`（再生成）
  - `game-pc-guide/style.css`（末尾に書き下ろし本文用の部品を追加：要点カード・目次・表・FAQ等）
  - `game-pc-guide/test-game-content.js`（新規）
  - `game-pc-guide/sw.js`（v8→v9）、`game-pc-guide/sitemap.xml`（gta5のlastmodのみ）、直下 `sitemap.xml`（game-pc-guideのlastmod）
- **変更内容**:
  - 冒頭に要点カード4枚＋目次。Enhanced/Legacyの公式最低・推奨スペック表と違いの比較表（Rockstar公式サポート 2025-12-10更新版の値）。
  - FHD/WQHD/4K別のSippo推奨構成（NVIDIA/AMD併記）、手持ちGPU別の目安表、軽くする設定表、MOD・GTA Online（規約・BattlEye）の注意、GTA6節（発売日・対応機種・PC版未発表・報道は「報道」と区別）、FAQ 8問、相談室への導線、関連ゲームリンク。
  - JSON-LD（BreadcrumbList / Article / FAQPage）を追加。title は先頭「GTA5 / GTA Online おすすめPC｜」を据え置き、後半を「Enhanced・Legacy必要スペックと快適構成」に変更。H1は据え置き。
  - 生成スクリプトは `content/<slug>/` が無いゲームでは従来と同一出力（他28ページはバイト一致を確認）。
- **影響範囲**: GTA5ページのみ。games.json のGTA5に構成が1件増えたため、PC BUILD CHECK の「遊びたいゲーム」判定（gameFit）に「4K 高画質」段が加わる（test-build-profile 6478件成功）。購入導線はRTX 5070 Tiの商品も出る。
- **未対応・次にやること**:
  - 公開後、Search ConsoleでGTA5ページの順位・CTR・クエリを改修前28日と比較（今回はSearch Consoleに接続できず未分析）。
  - GTA6のPC版・スペックが公式発表されたら GTA6節・FAQ・head.html のFAQPageを更新（情報の確認日も更新）。
  - fps実測値は根拠が無いため未掲載。信頼できるベンチを確認できたら追加を検討。
- **別AIへの引き継ぎ注意点**:
  - `games/gta5.html` は生成物。本文は `content/gta5/*.html` を直して `Generate-StaticGames.ps1` を実行する。FAQを変えたら head.html の FAQPage も一字一句合わせる（`node game-pc-guide/test-game-content.js` が照合）。
  - 生成スクリプトは sitemap.xml の全lastmodを実行日に書き換える。変えていないページの日付まで進めないよう、生成後に該当ページ以外を戻すこと。
  - style.css は CRLF。LFで書き戻すと全行差分になる。

## 2026-09-28 — /upgrade/rtx3060/ を全面強化（判定カード・交換候補・比較表）＋型番記事の共通レンダラー化

- **修正目的**: 検索流入が出始めた RTX 3060 記事を、「今のままでよいか／交換するなら何か／CPU・電源・買い替え」を短時間で判断できるページにする。結論（FHD/60fpsなら交換不要）は維持し、押し売りしない。
- **変更ファイル**:
  - 新規: `upgrade/gpu-article.js`（GPU型番記事の本文レンダラー。生成時のみ使うNodeモジュール）、`upgrade/test-gpu-article.js`（209件）
  - 変更: `upgrade/articles-data.js`（rtx3060 を `gpuUpgrade` 形式に全面書き換え）、`upgrade/generate-pages.js`（gpuUpgrade 記事は専用レイアウト／FAQ に `id="faq"`／`relatedExtra`／記事ごとの `dateModified`／FAQの差し込み記法）、`upgrade/upgrade-engine.js`（`GPU_POWER_SPEC` 追加・電源判定が公式値を下回らない・内部関数を公開）、`upgrade/upgrade-products.js`（候補カードごとの折りたたみ購入ボタン `[data-upgrade-product]`）、`upgrade/style.css`（`u-ga-*` 節を追加）、`upgrade/sitemap.xml`（lastmod）
  - 変更: `gpu-guide/generate-gpu-pages.js`・`gpu-guide/test-gpu-pages.js`（型番記事があるGPUは「次にできること」を記事へ向ける）
  - 再生成: `upgrade/*/index.html`（rtx3060 以外は FAQ セクションに `id="faq"` が付いただけ）、`gpu-guide/gpu/rtx-3060/index.html`（交換導線のリンク先のみ）
- **変更内容**:
  - ファーストビュー: H1直下に「RTX 3060の2026年評価」5枚（FHD60/FHD144/WQHD60/WQHD144/4K60）＋控えめな診断CTA＋目次。
  - 30秒判断フロー（8行・条件→結論）、強み・弱み、DLSS機能の世代別対応表（NVIDIA公式）、8GB版の注意、目的別の交換候補4段（RX 9060 XT 16GB・RTX 5060／RTX 5060 Ti 16GB／RTX 5070・RX 9070／RTX 5070 Ti・RX 9070 XT・RTX 5080）、おすすめしにくいGPU（RTX 5050・4060・3060 Ti）、比較表（スマホはカード化）、CPUボトルネック（GPU使用率の簡易チェック＋CPU×GPU表）、電源チェックリスト＋公式推奨電源表、GPU交換vs買い替え、ゲームのタイプ別、FAQ 3→11件。
  - **◎○△×・「RTX 3060比 小/中/大/非常に大きい」・CPU表・推奨電源はすべて診断エンジンから生成時に計算**（記事と診断が食い違わない）。%や倍率・価格・FPSは載せない。
  - 電源: NVIDIA/AMD 公式の推奨電源・補助電源を `GPU_POWER_SPEC` に登録（2026-09-28確認）。`judgePsu()` は概算式が公式値を下回るとき公式値を使う（例: RTX 5070 は 550W→650W、RX 9070 XT は 650W→750W）。
  - title / description / H1 を検索意図（まだ使える・2026・交換・乗り換え・WQHD・12GB）に合わせて更新。URL・canonical は不変。
  - 商品カードの調査結果: **元から正常に表示されていた**（JSで後から描画。静的HTMLは空の枠）。ただし名前とボタンだけで判断材料が無かった。今回は候補カードの中の折りたたみに移した。
- **影響範囲**: `/upgrade/rtx3060/` の内容全体。診断は「GPU交換時の推奨電源」が上がるケースがある（公式値に合わせたため）。他の upgrade ページは見た目不変。GPU GUIDE は RTX 3060 ページのリンク1か所のみ。
- **テスト**: 全スイート成功（test-gpu-article 209 / upgrade-engine 73 / gpu-pages 1643 / gpu-data 75 / build-check 145 / build-price 349 / build-profile 6478 / motion 39 / service-worker 45 / cross-links 61）。Chrome（CDP）で 320/360/390/768/1280px: JSエラー0・横スクロール0・はみ出し要素0・購入ボタン8/8表示・FAQ構造化データ=画面・ページ内リンク切れ0。他のupgrade 6ページと /upgrade/ 診断も確認。
- **未対応・次にやること**:
  - `check-affiliate-links.js` が Amazon の rtx5070 / rtx5070ti などを「要確認（在庫切れ表示）」と出している（今回の変更前から。検索リンクなので誤検知の可能性。目視確認を）。
  - 価格はページに出していない（GPU GUIDEへ誘導）。`upgrade-engine.js` の PRICE_HINT と `gpus.json` の price が一致していない既存の二重管理は未解消。
  - 他GPU（RTX 3070 / 4060 / RX 6700 XT など）の記事は `articles-data.js` に `gpuUpgrade` 付きで1件足すだけで作れる（文章のみ書けばよい）。候補GPUに `GPU_POWER_SPEC` の公式値が無いと生成時にエラーになる。
- **別AIへの引き継ぎ注意点**: `upgrade/rtx3060/index.html` は生成物。文章は `articles-data.js`、記号・数値のロジックは `gpu-article.js`／`upgrade-engine.js`。電源の数値を記事に手書きせず `{{psu:rtx5070}}` を使う。候補に伸びが「小」以下のGPUを入れると test-gpu-article.js が落ちる（意図した安全装置）。

## 2026-09-24（3）— PC BUILD CHECK 2.0 の見た目・操作感（アニメーション）強化

- **修正目的**: 機能・データは変えずに、診断の手応えと結果を見る楽しさを上げる（初心者向け7〜8割＋遊び心2〜3割）。
- **変更ファイル**: `pc-build-check/script.js`（演出のみ）, `style.css`（モーション節を追加）, `index.html`（比較バーに🐾）, `test-motion.js`（新規）
- **変更内容**: 診断ステップ表示（約0.7秒・データが揃ってから「構成が決まりました！」）、パーツカードが100ms間隔で組み上がる、想定価格のカウントアップ（「約〇万円」表記は維持）、GPUカードに一度だけShine、得意分野バーの時間差＋ラベルのフェード、±5万円タブの方向付きスライド＋変更部品の発光、「診断し直す」で旧結果フェードアウト→演出→新結果、3構成比較のhover立体感（PCのみ）とおすすめカードの一度きりのハイライト、比較バーのスライドアップ/ダウン・上限時の小さな揺れ・列削除のフェード、IntersectionObserver による一度きりのReveal、シッポの反応（選択で跳ねる・診断開始で揺れる・完了でジャンプ・比較追加で反応）、完了時の足跡🐾（PC幅のみ）、選択UIのポップと3項目そろった瞬間の診断ボタンのハイライト、ファーストビュー背景のごく薄い光（32秒周期・スマホ/reduced motionで停止）。
- **reduced motion**: 共通ルール（長さ0）に加えて遅延も0に。JS側の演出（ステップ・カウントアップ・足跡・Reveal・フェードアウト）はスキップ。
- **影響範囲**: 表示のみ。builds.json・判定・価格・URL・GA4・SEOは不変。GA4イベントは既存のまま発火（Chromeで確認）。
- **テスト**: 既存8スイート全通過、新規 test-motion.js 39件、Chrome E2E 108件。
- **引き継ぎ注意点**: 常時ループのアニメを増やすと test-motion.js が落ちる（許可は背景の光と診断中のシッポのみ）。演出の長さを変えるときは合計1秒以内を守る。

## 2026-09-24（2）— PC BUILD CHECK 2.0 公開前のデータ品質調整（予算超過35件・同一構成6組・表記）

- **修正目的**: 予算別診断として、参考価格が選んだ予算から大きく外れる構成と、「5万円上げても何も変わらない」構成を解消する。
- **変更ファイル**: `pc-build-check/builds.json`（39構成）, `builds/*.html`・`index.html`（再生成）, `script.js`, `style.css`, `generate-index-sections.js`, `generate-builds.ps1`, `test-build-profile.js`, `llms.txt`
- **変更内容**:
  - 予算超過（参考価格が予算+15%超＝ build-price.js の OVER_TOLERANCE）: 35件 → **0件**。最大は +14.3%（動画編集30万のFHD/WQHD）。既存7CPU・現行GPU（gpus.json で中古扱いでないもの）だけで調整し、価格データは変えていない。
  - 隣接予算で同一構成: 6組 → **0組**（4K FPS 20/25, FHD RPG 20/25, 4K RPG 20/25, WQHD 配信 20/25, WQHD 編集 20/25, 4K 普段使い 10/15）。
  - 同じ用途・解像度で予算を上げたとき GPU score / rasterScore / CPU_TIERS / メモリ / SSD / 参考価格 が下がらないことをテストで保証。
  - 「人気構成ランキング」は実測データの無い運営の選定だったため「シッポのおすすめ構成」に改称（builds.json の `popular` → `featured`、「1位」→「おすすめ 1」、パンくず「人気構成」→「おすすめ構成」、llms.txt の「多くのユーザーに選ばれた構成」を削除）。アンカー #popular-builds は維持。
  - FHD FPS の説明文にあった「3Dキャッシュ付きCPUとの組み合わせで」（X3Dでない構成にも出ていた）を削除。
  - GA4 の遷移計測を相談室と同じ規約に統一（イベント名 = data-track、掲載位置 = data-location → service_location）。
- **影響範囲**: 39構成の部品・参考価格・一部タイトル（13件の末尾語）が変わる。URL・canonical・sitemap は不変。
- **テスト**: 既存8スイート全通過／test-build-profile.js 6,478件／Chrome E2E 72件。
- **引き継ぎ注意点**: 構成を変えたら test-build-profile.js（予算内・同一構成なし・単調性）と test-build-check.js（同一予算で解像度を上げてGPUが下がらない）の両方を通すこと。

## 2026-09-24 — PC BUILD CHECK を「予算から最終候補を決めるツール」へ強化（構成データ一元化＋±5万円比較ほか）

- **修正目的**: 予算・用途・解像度の3択診断はそのままに、結果から「どんなPCか・なぜこの構成か・5万円上げ下げで何が変わるか」まで分かるようにし、SippoPC全体の入口にする。あわせてトップと個別ページの構成の食い違いを根本解消する。
- **発見した不整合（修正済み）**: index.html の手書き部分が builds.json と不一致。全構成一覧 **75件中27件のGPUが旧表記**、人気構成ランキング **3件すべて旧構成**（例: WQHD FPS 25万＝トップ RTX 4070 SUPER／実データ RX 9070 XT）、Sample Result も旧表記。個別75ページは一致していた。
- **変更ファイル**:
  - 新規: `pc-build-check/build-profile.js`（判定の唯一の場所）, `generate-index-sections.js`, `compute-profiles.js`, `test-build-profile.js`
  - 更新: `pc-build-check/index.html`, `script.js`, `style.css`, `sw.js`（v10）, `builds.json`（人気3件に `popular`）, `generate-builds.ps1`, `builds/*.html`（75件・追記のみ）
  - `shared/parts/part-prices.json`（CPUに `cores/threads/x3d`）
  - `game-pc-guide/data/games.json`（モンハンに `slug`）, `Generate-StaticGames.ps1`, `script.js`, `sw.js`（v8）
  - `pc-consult/index.html`, `main.js`, `style.css`（相談メモ）
- **変更内容**:
  - トップの Sample Result / 人気構成 / 全構成一覧を `generate-index-sections.js` が builds.json から静的生成（マーカー間のみ書換え。SEO用の静的HTMLは維持）。`generate-builds.ps1` の最後で自動実行。
  - 診断結果: 部品カード（CPU/GPU/メモリ/SSD/想定価格/用途/推奨解像度）、構成タイプ、得意分野（6項目・5段階バー）、この構成にした理由、±5万円比較（タブ切替・最低/最高予算は片側のみ・同一構成は正直に表示）、近い予算3構成比較（スマホは横スワイプ）、ゲーム別の目安（games.json×gpus.json）、こだわり条件（8種）と条件に合う近い構成の提案、Upgrade導線、相談導線（診断条件を引継ぎ）。従来の想定fps・電源・マザボは「もっと詳しいデータ」に格納。
  - 比較リスト（localStorage・最大3・`?compare=` で共有可）、診断URL共有（`?b=25&u=fps&r=wqhd&g=apex&p=nvidia`。canonical は据え置き、sitemap に載せない）。
  - 個別75ページに 構成タイプ／得意分野／この構成にした理由／予算を5万円変えると？（前後ページへのリンク）／相談導線 を追記。
  - GA4 イベント追加: `pcbc_diagnose` `pcbc_budget_compare` `pcbc_switch_build` `pcbc_compare_add` `pcbc_compare_open` `pcbc_share` `pcbc_outbound`（target=gpu_guide/game_guide/upgrade/consult）, 相談室 `consult_memo_copy`。
- **影響範囲**: PC BUILD CHECK 全体、GAME PC GUIDE（リンク先ファイル名の決め方のみ・出力不変）、相談室（?from=pc-build-check のときだけ表示が増える）。
- **テスト**: 既存8スイート全通過（145/349/45/61/75/1643/73）＋新規 `test-build-profile.js` 5,993件。ブラウザE2E（Chrome/CDP）56件: 75組み合わせをUIから診断・JSエラー/404なし・モバイル横はみ出しなし等。
- **未対応・次にやること**: 参考価格が予算を超える構成が35件ある（既知・表示で明示済み）。隣接予算でパーツが同一の組が6組あり、構成の見直し余地あり。
- **別AIへの引き継ぎ注意点**:
  - index.html の `GENERATED:*` マーカー内は**手で直さない**。builds.json を直して `pc-build-check/generate-builds.ps1`（または `node pc-build-check/generate-index-sections.js`）。ズレは `test-build-profile.js` が検出する。
  - 得意分野・タイプ・理由・±5万円の文言や閾値は `build-profile.js` だけを直す（診断画面と静的75ページが共用）。直したら generate-builds.ps1 を再実行。
  - CPUを builds.json に足したら part-prices.json に `price/cores/threads/x3d` を必ず追加。

## 2026-09-17 — GAME GUIDE の表示を軽量化（一覧サムネ 3.89MB → 0.87MB）

- **修正目的**: 「GAME GUIDEが重くなった気がする」への対応。レイアウトや構成は変えずに、可能な範囲で軽量化する。
- **変更ファイル**: `game-pc-guide/script.js`, `game-pc-guide/Generate-StaticGames.ps1`, `game-pc-guide/games/*.html`（再生成）, `game-pc-guide/sw.js`, `game-pc-guide/images/*.webp`（新規64枚）
- **変更内容**:
  - **【主因】一覧ページが詳細ページ用の原寸画像をそのまま読んでいた**。サムネの表示サイズは **150px高（スマホ120px）** しかないのに、`1200x675` の画像を29枚ぶん読んでいたため初回表示で **3.89MB** 落ちていた。
    - **640px幅の WebP（`images/◯◯-thumb.webp`）を新規生成**し、一覧だけそちらを読むようにした（`script.js` の `getThumbSrc()`）。**3.89MB → 0.87MB（-78%）**。
    - 原本は消していない。`onerror` で **①原本jpgに戻す → ②それも無ければ従来どおりジャンル名プレースホルダー** の2段フォールバックにしたので、webp生成漏れがあっても表示は壊れない（`handleThumbError()`）。
  - **【副次】詳細ページのヒーロー画像を WebP 化**。1200px のまま再エンコードのみ。**3.89MB → 2.70MB（-31%）**。
    - 生成スクリプトの `Convert-ImagePath` で **webpが実在するときだけ差し替える**ようにした。無い画像を指して画像欠けにしない。
    - ヒーローに `fetchpriority="high"` を付与（LCP改善）。
  - **【発見】新規追加分の画像2枚が拡張子と中身が食い違っていた**。`onimusha.jpg` は実体が **パレットモードのPNG**（448KB＝他の3倍）、`valorant.jpg` は実体が **WebP**。表示はできていたが無駄に重かった。onimusha は WebP化で **448KB → 163KB**。
    - あわせて **`onimusha.jpg` の中身を本物のJPEGに変換**（448KB → 215KB）。この原本は `og:image` として実際に配信されるため、SNSシェア時の転送量も減る。変換前後で見た目の差は無し（寸法 1200x630 も維持）。
    - ⚠️ `valorant` だけは原本が既にWebPのため再エンコードすると劣化＋増量（102→109KB）した。**再エンコードせず原本をそのままコピー**して `valorant.webp` にしてある。
  - 一覧の `<img>` に `width`/`height` を明示（レイアウトシフト防止）。
  - Service Worker を版上げ（`game-pc-guide-v6 → v7`）。`script.js` を precache しているため。
- **影響範囲**:
  - **`style.css` は一切変更していない**（`git status` で未変更を確認）。**生成した画像のアスペクト比は全29枚とも原本と一致**することを検証済みなので、`object-fit: cover` の見え方も含めてレイアウトは変わらない。表示サイズでの目視比較でも劣化は判別できず。
  - 既存テストは **サイト間導線61件すべて成功**。アフィリエイトリンク検査の「要確認2件 / リンク切れ1件」は**商品の在庫都合による既存の指摘**で、今回の変更とは無関係（`shared/` は未変更）。
  - `og:image` は **意図的に jpg のまま**にしてある。SNSのクローラにはWebPを解釈しないものがあるため。**したがって原本jpgは削除できない**。
  - リポジトリ容量は webp 64枚ぶん **+3.67MB** 増える。閲覧者のダウンロード量を減らす代わりにリポジトリが太る、というトレードオフ。
- **未対応・次にやること**:
  - 今回は「大きく変えない」方針のため見送ったが、さらに削るなら `<picture>` + `srcset` でDPR別出し分け、`affiliate-master.json`(93KB) の遅延読み込みあたりが候補。いずれも構造に手が入るので単独で検討したい。
- **別AIへの引き継ぎ注意点**:
  - ⚠️ **画像を追加したら webp も生成すること**。一覧は `images/◯◯-thumb.webp`（640px幅）、詳細は `images/◯◯.webp`（1200px幅）を見る。無くてもフォールバックで壊れはしないが、重いままになる。
  - ⚠️ **原本jpgを消さないこと**。`og:image` とフォールバックで使っている。
  - ⚠️ 拡張子と中身が一致しない画像が紛れ込むことがある（今回2枚）。`head -c 4` でシグネチャを確認すると早い（`ÿØ`=JPEG / `PNG`=PNG / `RIFF`=WebP）。
  - 詳細は [[sippo-game-guide-generated]] の運用（games.json → 再生成）に従うこと。ページを手編集しない。

---

## 2026-09-17 — GAME GUIDE に新作4タイトル（鬼武者 / WARDOGS / バイオRE:レクイエム / ボダラン4）を追加

- **修正目的**: GAME GUIDE に新作ゲームのページが無かったため、鬼武者 Way of the Sword・WARDOGS を中心に新作ページを追加する。デザイン／アフィリエイト導線は既存ページと完全に統一する。
- **変更ファイル**: `game-pc-guide/data/games.json`, `game-pc-guide/games/{onimusha,wardogs,biohazard-requiem,borderlands4}.html`（新規）, `game-pc-guide/index.html`, `game-pc-guide/llms.txt`, `game-pc-guide/sitemap.xml`, `game-pc-guide/sw.js`, `sitemap.xml`, `game-pc-guide/games/{valorant,genshin,fortnite,overwatch2,rainbowsixsiege}.html`（副次的に更新）
- **変更内容**:
  - **ページ本体は手書きせず `Generate-StaticGames.ps1` で生成**。`data/games.json` に4件追記して再生成しただけなので、レイアウト・見出し構成・関連サイト導線・フッターは既存25ページと1バイトも変わらない構造になる（`section-label` / `info-label` / `build-label` の並びが既存ページと完全一致することを検証済み）。
  - **スペックは公式必要動作環境を調べてから決定**（憶測で書いていない）:
    - 鬼武者 WoS（2026/9/4発売）: 最低 i5-8400 / GTX 1660、推奨 i5-10400 / RTX 2060 Super、メモリ16GB、SSD 50GB必須。推奨値は「中設定＋アップスケーリングでFHD 60fps」が前提。
    - WARDOGS（2026/9/10 早期アクセス）: 最低 i5-8600 / GTX 1660（FHD低設定60fps・アップスケール前提）、推奨 i7-12700K / Ryzen 7 5700X / RTX 3070（WQHD中設定70fps+ ネイティブ）。最大100人対戦のためCPU余力を重視した構成にした。
    - バイオRE:レクイエム（2026/2/27発売）: 最低 i5-8500 / GTX 1660、推奨 i7-8700 / RTX 2060 Super、ストレージ70GB。
    - ボーダーランズ4: 公式最低が i7-9700 / RTX 2070（8コア・VRAM 8GB必須）、推奨が i7-12700 / RTX 3080 / **メモリ32GB** / 100GB SSD必須と要求が高いため、予算帯を他より一段上げた。
  - **アフィリエイト導線は既存と同じ仕組みに自動的に乗る**。`game-affiliate.js` は `games.json` の builds から CPU/GPU 名を拾い `shared/affiliate/affiliate-master.json` で商品解決する方式なので、**新規4ページ分の16パーツすべてが商品IDに解決されることを実測で確認済み**（＝「準備中」ボタンは出ない）。構成表のGPU名も3種すべて GPU GUIDE 個別ページへリンクされることを確認。
  - index.html の **JSON-LD `hasPart`（25→29件）と `.static-game-links`（25→29件）の両方**に追記。`llms.txt` のタイトル一覧にも追記。
  - Service Worker を版上げ（`game-pc-guide-v5 → v6`）。**`sw.js` は `index.html` と `data/games.json` を precache しているため、版を上げないと新作が一覧に出ない**。
  - ルート `sitemap.xml` の game-pc-guide 分の `lastmod` を 2026-06-30 → 2026-09-17 に更新（再クロールを促すため）。
- **影響範囲**:
  - 既存25ページのうち5件（valorant / genshin / fortnite / overwatch2 / rainbowsixsiege）に1行差分が出たが、これは**退行ではなく修正**。`gpus.json` に RTX 5050 が追加済みになったため、生成スクリプトが構成表の「RTX 5050」を GPU GUIDE 個別ページへリンクするようになった（リンク先 `gpu-guide/gpu/rtx-5050/index.html` の実在を確認済み）。
  - `games.json` は**全体を再シリアライズせずテキスト追記**した（124行追加 / 0行削除）。既存エントリのインデントが gta5 以降だけ0桁始まりで不揃いなため、整形すると差分が数百行に膨れる。
- **未対応・次にやること**:
  - ⚠️ **ヒーロー画像4枚が未配置**（ユーザーが用意予定）。`game-pc-guide/images/` に `onimusha.jpg` / `wardogs.jpg` / `biohazard-requiem.jpg` / `borderlands4.jpg` を **1200×675 (16:9) JPEG** で置く。置くまでは詳細ページ上部の画像だけが欠けた表示になる（一覧カード側はジャンル名のプレースホルダーに自動で落ちるため崩れない）。
- **別AIへの引き継ぎ注意点**:
  - ⚠️ **`game-pc-guide/games/*.html` を直接編集しない**。`data/games.json` を直してから `Generate-StaticGames.ps1` を実行する。手編集すると次の生成で消える。
  - ⚠️ **`data/game-affiliate.json` は現在どこからも読まれていない死にデータ**。`grep -rn "game-affiliate.json"` の結果が0件。購入導線を変えたいときはここではなく、`games.json` の builds か `shared/affiliate/affiliate-master.json` を触ること。今回もこのファイルには手を入れていない。
  - ⚠️ 生成スクリプトの本文（スペック解説文・解像度別の目安）は `level` と `genre` の値で分岐する。新ジャンル（今回の「サバイバルホラー」）は分岐に無いので汎用文にフォールバックする。専用文が要るなら `Generate-StaticGames.ps1` の `Get-BeginnerText` に追加する。

---

## 2026-09-17 — GPU GUIDEのヘッダーボタンに配色／TOPサイトのドロワー内でサービスボタンだけ左に寄る問題を修正

- **修正目的**: 「GPU GUIDEのヘッダーボタンに色が付いていると見やすい」「TOPサイトのメニューを開くと他サイトへ移動するボタンだけ位置がずれる（何度か直したはずが戻っている？）」への対応。
- **変更ファイル**: `gpu-guide/common.css`, `style.css`, `gpu-guide/sw.js`, `sw.js`
- **変更内容**:
  - **【配色】GPU GUIDE のヘッダーボタンにサイトのアクセント色（シアン `#19e3ff`）を適用**。文字 `#8eeafa` ／ 枠 `rgba(25,227,255,.34)` ／ 背景 `rgba(25,227,255,.10)` ＋ `font-weight:700`。ホバー時はブランドグラデーションを敷いて反転させる。**文字とヘッダー背景のコントラスト比は 14.30:1（WCAG AA 合格）** を実測で確認。
  - **【ドロワーのずれ】原因は「以前の修正が戻った」のではなく、"最初から効いていなかった"**。
    - `style.css` の `.nav__svcnav .sippo-svcnav { width: 100% }` は **git履歴上 `2b0ff7e` で入って以来一度も変わっておらず**、退行ではなかった。
    - 実際の原因は、`.nav__svcnav`（`display:flex`）と `.sippo-svcnav` の**間に、sippo-nav.js が差し込むマウント先 `<div data-sippo-servicenav>` が挟まっている**こと。この div は `sippo-nav.css` で `inline-flex`（＝中身幅）のため、**中の要素にいくら `width:100%` を指定しても、この div 自体が約107pxに縮んで左に寄る**。他のメニュー項目は中央揃えのため、ここだけ左にずれて見えていた。
    - **マウント先の div にも幅指定を追加**して解決（`display:flex` / `width:100%` / `flex:1 1 100%`）。実測で **342px幅・中央 195px** となり、他項目（すべて中央195px）と完全に揃った。320 / 390 / 500 / 820px で確認済み。
  - Service Worker を版上げ（`sippo-pc-v10 → v11` / `gpu-guide-v8 → v9`）。
- **影響範囲**: CSSのみ。HTML・JSは未変更。既存テスト **598件すべて成功**。全195ページを 320 / 390px で再監査し **横スクロール0件 / 重なり0件**。
- **未対応・次にやること**: 特になし。
- **別AIへの引き継ぎ注意点**:
  - ⚠️ **共通サービスナビは「マウント先の `<div data-sippo-servicenav>`」が必ず1階層挟まる**。位置やサイズがどうしても効かないときは、`.sippo-svcnav` ではなく**この div を疑うこと**（`sippo-nav.css` で `inline-flex` 指定）。今回の「何度直しても戻る」の正体はこれ。
  - ⚠️ flex の子に `width: 100%` を指定しても、`flex-basis:auto` / 中身幅の親が挟まると効かない。階層すべてを伸ばす必要がある。

---

## 2026-09-17 — GPU GUIDE のスマホヘッダーが縦書き化していた問題を修正

- **修正目的**: 「GPU GUIDE のヘッダー表示が気になる。ランキングなどのボタンに枠を付けるか、ボタン数を減らしてランキングと比較表のみでもよい」への対応。
- **変更ファイル**: `gpu-guide/common.css`, `gpu-guide/sw.js`
- **変更内容**:
  - **原因**: 520px以下で `.header-link` が `padding: 0 8px` かつ **`white-space` 未指定（= normal）** だったため、ロゴ＋サービスナビ＋リンク4つ（ランキング/比較表/おすすめ/選び方）を1行に詰めた結果、**日本語が1文字ずつ折り返って縦書きのようになっていた**。実測で各リンクは**幅35〜48px・高さ54px**まで潰れ、ヘッダー（61px）からもはみ出していた。
  - **スマホでは主要な2つ（ランキング / 比較表）だけ残し、枠付きの丸ボタンにした**（ユーザー選択）。`white-space: nowrap` を付けて折り返しを止め、`border` + 薄い背景で他サイトのヘッダーと同じ見た目に統一。実測で **幅89px / 64px・高さ44px の1行**に収まった。
  - 「おすすめ」「選び方」はスマホでのみ非表示。**「おすすめ」はヒーローの『用途別おすすめを見る』ボタンから到達できる**。「選び方」はページを下にたどれば到達できる（セクション自体は残っている）。
  - ⚠️ **GPU個別ページ65件は相対パス**（`../../index.html#recommend`）でリンクしているため、属性セレクタは**末尾一致 `[href$="#recommend"]`** にした。前方一致（`[href="#recommend"]`）だと個別ページに効かず、320px で「選び方」が画面外にはみ出したままだった（修正済み）。
  - **PC表示（521px以上）は従来どおり4つとも表示・枠なし**で変更していない。
  - Service Worker を版上げ（`gpu-guide-v7 → v8`）。`common.css` はキャッシュ対象のため。
- **影響範囲**: `gpu-guide/common.css` のスマホ用指定のみ。HTMLは未変更（リンクは残したままCSSで出し分け）。既存テスト **598件すべて成功**。全195ページを 320 / 390px で再監査し **横スクロール0件 / 重なり0件**。
- **未対応・次にやること**: 特になし。
- **別AIへの引き継ぎ注意点**:
  - ⚠️ ヘッダー内の日本語リンクには **`white-space: nowrap` を必ず付ける**。付けないと幅が足りないときに1文字ずつ折り返して縦書き化する（同じ事故が game-pc-guide でも過去に発生している）。
  - ⚠️ GPU GUIDE のヘッダーリンクは**トップと個別ページでhrefの書き方が違う**（絶対 `#compare` / 相対 `../../index.html#compare`）。CSSで出し分けるときは末尾一致セレクタを使うこと。

---

## 2026-09-17 — PC構成投稿サイトのヘッダー追従化／共通ナビのボタン表示を変更

- **修正目的**: 「PC BUILDS HUB でカテゴリから探す〜新規登録までのボタンの配置が揃っていない」「サービスボタンのプルダウンを開いたまま下へスクロールするとボタンが追従せず扱いづらい」「ヘッダーを他ページ同様スクロールしても表示されるようにしたい」「『サービス』ではなく分かりやすい言い回しにしたい」への対応。
- **変更ファイル**: `pc-builds-hub/style.css`, `shared/nav/sippo-nav.js`, `shared/nav/sippo-nav.css`, `game-pc-guide/style.css`, `sw.js`, `game-pc-guide/sw.js`, `gpu-guide/sw.js`, `pc-build-check/sw.js`, `pc-builds-hub/sw.js`
- **変更内容**:
  - **【ヘッダー追従】`.top-header` を sticky 化した**。pc-builds-hub は post.html の `.site-header` だけが sticky で、それ以外の**10ページが使う `.top-header` は sticky ではなかった**ため、下へスクロールするとヘッダーごと流れて消えていた（プルダウンを開いたままスクロールするとボタンが画面外に行く、という報告の原因）。
    - ⚠️ **ただし sticky を指定しただけでは効かなかった**。`.index-page { overflow-x: hidden }` があると **body 自身がスクロール枠**になり、中の sticky が「画面の上」ではなく body 基準になって貼り付かない。`overflow-x: clip` に変更して解決（clip は横はみ出しを抑えつつ sticky を壊さない。この方針はリポジトリ内で既に採用済み）。
    - 背景は半透明（0.94）だと下の文字が透けて読みにくかったため**不透明** `#050709` に。`margin-inline: calc(50% - 50vw)` で画面幅いっぱいに背景を伸ばしつつ、中身の位置は動かさない。
  - **【ボタンの不揃い】ヘッダー内ボタンの見た目を統一した**。「カテゴリから探す」「構成一覧」「ログイン」「新規登録」は `.btn`（16px / weight 400 / padding 8px 18px）なのに、サービスナビのボタンだけ共通CSS側の指定（**14px / weight 700 / padding 9px 14px**）が効いており、**文字サイズも太さも余白も揃っていなかった**。同じ行に並ぶボタンとして基準を合わせ、スマホでは5つとも `min-height: 40px` / `font-size: .85rem` に統一。
  - **【スマホで高さを取りすぎない】** sticky 化でヘッダーが常時見えるため、スマホでは余白とロゴを詰めた（**177px → 144px**、画面の約17%）。
  - **【ボタンの言い回し】「サービス」→ 現在のサイト名（正式名から「PC」を抜いた短縮名）に変更**。`SERVICES` 配列に `short` を追加し、`PC BUILD CHECK → BUILD CHECK` / `GAME PC GUIDE → GAME GUIDE` / `PC UPGRADE → UPGRADE` / `GPU GUIDE` / `PC構成投稿サイト → 構成投稿` / `シッポPC相談室 → 相談室` / `シッポPC → シッポTOP` とした。
    - 補足説明「ほかのSippoサイト」は**画面が広いときだけ**ボタン内に併記し（例: 「BUILD CHECK｜ほかのSippoサイト」）、スマホでは隠してサイト名だけにする。
    - ⚠️ 検討過程で一度ボタン文言を「ほかのSippoサイト」固定にしたが、**game-pc-guide のヘッダーが 107px → 156px に肥大化**し（4列グリッドに収まらず3行になる）、**ロゴとボタンが62px重なる**不具合も出たため取りやめた。短縮サイト名方式なら従来どおり107pxに収まることを実測で確認済み。
  - **Service Worker の版上げ**: `style.css` / `shared/nav/*` を変更したため5本すべて更新（`sippo-pc-v9→v10` / `game-pc-guide v4→v5` / `gpu-guide-v6→v7` / `pc-build-check-v8→v9` / `pc-builds-cache-v11→v12`）。
- **影響範囲**: CSSと共通ナビJSのみ。HTMLの構造・Supabase連携（認証/投稿/Nice/管理者）には触れていない。既存テストは **598件すべて成功**。全195ページを 320 / 390px で再監査し、**横スクロール0件 / 要素の重なり0件**。
- **未対応・次にやること**:
  - ボタン表示は**サイト名のみ**とする方針（ユーザー判断）。スマホでは「今いる場所の表示」に見え、押すと他サイトへ行けることが伝わりにくい可能性は残るため、迷う様子があれば「他サイト：○○」形式への変更を再検討する。
- **別AIへの引き継ぎ注意点**:
  - ⚠️ **`overflow-x: hidden` を親要素に付けると position: sticky が効かなくなる**。横はみ出し対策には `overflow-x: clip` を使うこと。
  - ⚠️ 共通ナビのボタン文言を長くすると **game-pc-guide（520px以下の4列グリッド）が破綻する**。文言を変える前に同ページのヘッダー高さと重なりを必ず実測すること。
  - ⚠️ サイトを追加したら `SERVICES` に `short`（正式名から「PC」を抜いた短縮名）も忘れず入れる。未指定なら `name` にフォールバックする。

---

## 2026-09-17 — 全ページのスマホ表示を監査し、ボタンのずれ・重なりを修正

- **修正目的**: スマホで見るとページによってボタン配置がずれる／重なるという報告への対応。全196ページ（実測195ページ＋offline.html）を実機幅で再確認し、原因を特定して直す。
- **変更ファイル**: `shared/nav/sippo-nav.css`, `shared/nav/sippo-nav.js`, `game-pc-guide/style.css`, `gpu-guide/common.css`, `gpu-guide/style.css`, `pc-build-check/style.css`, `pc-build-check/builds.css`, `pc-consult/style.css`, `upgrade/style.css`, `sw.js`, `game-pc-guide/sw.js`, `gpu-guide/sw.js`, `pc-build-check/sw.js`
- **変更内容**:
  - **【主因】共通サービスナビのパネルがヘッダーに重なっていた**。`sippo-nav.css` のスマホ用指定が縦位置を `top: 56px` と**決め打ち**していたが、実際のヘッダー高さはサイトごとに **48〜107px** とばらついており（pc-build-check 61px / gpu-guide 61px / 親サイト 72px / pc-consult 86px / game-pc-guide 107px）、**6サイトでパネルがヘッダーに重なっていた**（game-pc-guide で最大51px、pc-consult で30px）。`sippo-nav.js` が開くたびにトグルボタンの実座標を測って CSS 変数 `--svcnav-panel-top` に入れ、**ボタンの真下8px**に出すよう変更。resize / scroll でも測り直す。これで全サイトのパネル位置が揃った。
  - **【はみ出し】game-pc-guide のヘッダーでナビボタンが画面外に出ていた**。520px以下で `.header-inner` が4列グリッド、`.header-nav` が `display: contents` のため、サービスナビのマウント先 `<div>` が**配置指定を持たないまま自動で4列目に入り**、ボタン幅（約94px）が1列分（約84px）を超えて **390px幅で右端378px→385px まではみ出していた**。`[data-sippo-servicenav]` に `grid-row: 1 / grid-column: 4 / justify-self: end` を明示して解決。
  - **【ボタンが2行に膨らむ】pc-consult のCTA**。`.btn--lg` の左右40pxパディング＋1.1rem のまま横幅いっぱいに広げていたため、「500円ワンコイン相談を申し込む」が1行に収まらず**語中で折れて約101px高**になっていた。スマホでは余白と文字を詰め（`padding: 16px 20px; font-size: 1rem`）、`word-break: keep-all` を併用。**101px → 55px の1行**に収まり、他のボタンと高さが揃った。
  - **【タップ領域】文字高しかないリンクを押しやすくした**。ヘッダーのロゴ（game-pc-guide は 273×**15px** の薄い帯だった）、パンくず（約17〜20px）、`.back-link`、構成表のGPUリンクに、見た目を変えずに縦の当たり判定を追加（`min-height: 44px` または上下 `padding`）。
  - **Service Worker の版上げ**: `style.css` / `common.css` / `builds.css` / `shared/nav/*` を変更したため、キャッシュ優先配信で旧CSSが配られないよう4本を更新（`sippo-pc-v8→v9` / `game-pc-guide v3→v4` / `gpu-guide-v5→v6` / `pc-build-check-v7→v8`）。
- **影響範囲**: CSSとナビJSのみ。HTMLの構造・文言・リンク先・診断ロジック・Supabase関連には触れていない。既存テストは **598件すべて成功**（診断ロジック145 / 参考価格349 / Service Worker 43 / サイト間導線61）。
- **検証方法**: ヘッドレスChrome（CDP直接操作、追加パッケージのインストールなし）でローカルHTTPサーバー経由に全195ページを読み込み、**320 / 360 / 390 / 414px** の4幅で、①横スクロールの発生 ②操作要素どうしの重なり ③小さすぎるタップ領域 を自動計測した。結果は **横スクロール0件 / 重なり0件**、タップ領域の指摘は **571件 → 22件（約96%減）**。残る22件は本文中のインラインリンクと pc-builds-hub のログイン補助リンクで、いずれも文中に収める必要がある箇所のため意図的に据え置き。
- **未対応・次にやること**:
  - `pc-builds-hub` の認証まわりの補助リンク（`.auth-link` 等、約14件）は44px未満のまま。認証UIの改修時にあわせて検討する。
  - ブレークポイントがサイトごとに **400/420/480/520/560/600/640/720/768/800/820/900/1024px** とばらついている。今回は挙動の不具合のみを直し、統一はしていない（影響範囲が大きいため）。
- **別AIへの引き継ぎ注意点**:
  - ⚠️ **ヘッダー高さを決め打ちした指定を再び入れないこと**。サイトごとに 48〜107px と違う。共通ナビのパネル位置は `sippo-nav.js` の `place()` が実測して `--svcnav-panel-top` に入れる仕組みになっている。
  - ⚠️ `game-pc-guide` の 520px 以下のヘッダーは `display: contents` のグリッド。ここに要素を足すときは **`grid-row` / `grid-column` を明示**しないと自動配置ではみ出す。
  - ⚠️ **`style.css` / `builds.css` / `shared/nav/*` を変更したら、対応する `sw.js` の版を必ず上げること**（キャッシュ優先配信のため、上げないと再訪ユーザーに旧CSSが配られる）。

---

## 2026-09-04 — Service Worker の版上げ忘れを修正（GPU詳細ボタンが旧リンクのままだった）

- **修正目的**: 診断結果の「詳細スペックを見る」を押すと、診断で出たGPUの個別ページではなくGPU一覧に着地する、という報告への対応。
- **変更ファイル**: `pc-build-check/sw.js`, `pc-build-check/test-service-worker.js`（新規）
- **変更内容**:
  - **原因は Service Worker のキャッシュ版上げ忘れだった**。リンク生成のコード（`script.js` / `shared/gpu/gpu-links.js`）自体は Phase 3 以降正しく、ローカルでは11種すべてのGPUが個別ページへ解決できていた。しかし `sw.js` の `CACHE_NAME` が **Phase 6 の `v6` のまま** で、`script.js` はキャッシュ優先配信のため、**再訪ユーザーには Phase 6 時点の古い script.js が配られ続けていた**。その版のボタンは旧 `/gpu-guide/?gpu=` を指すため、GPU一覧に着地していた。同じ理由で Phase 8 の参考価格も表示されていなかった。
  - `CACHE_NAME` を `pc-build-check-v7` へ更新（Phase 7・8 の分をまとめて反映）。旧キャッシュは `activate` で自動削除される。
  - Phase 8 で追加した `/shared/parts/build-price.js` と `/shared/parts/part-prices.json` をキャッシュ対象に追加。
  - `part-prices.json` を `builds.json` と同じ**ネットワーク優先**にした。価格は更新されるデータなので、版上げを待たずに最新を取りに行く必要がある。
  - **テストで検出できていなかったので `test-service-worker.js` を新規追加**（43件）。キャッシュ対象ファイルの実在／`index.html` が読むローカル資産の取りこぼし／更新されうるデータがネットワーク優先か／`activate` での旧キャッシュ削除を検証する。このテストにより、**`affiliate-recommend.js`・`sippo-nav.js`・`sippo-nav.css` の3件がキャッシュ対象から漏れていた**ことも判明したため追加した。
  - 検証: 旧 `v6` キャッシュを持つユーザーが再訪する状況をブラウザで再現し、`v6` が自動削除され `v7` になること、ボタンが個別ページ（`/gpu-guide/gpu/rx-7600/` 等）へ着地すること、参考価格が表示されることを確認した。
- **影響範囲**: PC BUILD CHECK の再訪ユーザー。次回アクセス時に新しいキャッシュへ入れ替わり、GPU詳細ボタンと参考価格が正しく動く。HTMLの内容自体は変更なし。
- **未対応・次にやること**:
  - 公開後、実機で「詳細スペックを見る」を押して個別ページに着地することを確認（ユーザー側で実施）。**もし旧画面が出る場合は、スーパーリロード（Ctrl+F5）か、DevTools > Application > Service Workers の Unregister で確実に更新できる。**
- **別AIへの引き継ぎ注意点**:
  - ⚠️ **`script.js` / `style.css` / `shared/` 配下を変更したら、必ず `pc-build-check/sw.js` の `CACHE_NAME` を上げること。** 上げ忘れると再訪ユーザーだけ古い挙動のままになり、ローカル確認では絶対に気づけない（今回まさにそれ）。
  - `node pc-build-check/test-service-worker.js` はキャッシュ対象の漏れは検出するが、**版上げ忘れそのものは検出できない**（何を変えたら上げるべきかは人の判断のため）。コード変更時の手順として覚えておくこと。

## 2026-09-04 — 構成の参考価格を追加し「予算と実額の食い違い」を解消（Phase 8 / 完了）

- **修正目的**: 「20万円構成」と表示しているのに実際のパーツ合計が大きく20万円を超える、という最重要課題の解消。予算はPC全体価格の意味のまま維持する。
- **変更ファイル**:
  - `shared/parts/part-prices.json`（新規・価格マスター）
  - `shared/parts/build-price.js`（新規・参考価格の計算を集約）
  - `pc-build-check/compute-prices.js`（新規・PowerShellから同じ計算を呼ぶ橋渡し）
  - `pc-build-check/test-build-price.js`（新規・価格テスト349件）
  - `pc-build-check/script.js` / `index.html` / `style.css`（診断結果に参考価格を表示）
  - `pc-build-check/generate-builds.ps1` → `builds/*.html` 75件 + `sitemap.xml`（静的ページに参考価格を表示）
  - **`pc-build-check/builds.json` は変更していない**（Phase 7 の構成内容をそのまま維持）
- **変更内容**:
  - **既存の価格資産をまず調査**した。`gpu-guide/gpus.json` に全65GPUの price（うち43件は中古相場も）、`upgrade/upgrade-engine.js` の PRICE_HINT にメモリ/SSD/電源/クーラーの概算があった。一方 `shared/affiliate/affiliate-master.json` は149商品すべて価格を持たず（アフィリエイト用途のため）、CPUは `cpu_mid`/`cpu_high` の2段階しかなく75構成の7種CPUを区別できなかった。**不足分（CPU7種・メモリ・ストレージ・マザボ・BTO上乗せ）だけ**を新規マスターに追加し、GPU価格は `gpus.json` を唯一の情報源として二重管理を避けた。
  - **価格の基準を「同等構成のBTO完成品の実売目安」に定めた**。当初パーツ個別合計で計算したところ、CPU・GPU以外だけで約71,000円かかり、10万円ではGPUに16,000円しか残らず（現行最安の新品GPUはRTX 5050の35,000円）、「10万円・新品パーツ」は数字上そもそも成立しなかった。サイトは既にBTOメーカーへ誘導しており、affiliate-master も「エントリー/10万円台=RTX 5060」「ミドル/20万円前後=RTX 5070」と想定していたため、BTO実売価格帯を基準に採用した。BTO上乗せ（ケース・電源・冷却・OS・組立）はアンカー2点から逆算し、いずれも約25,000〜26,000円で一致したため25,000円とした（個別小売で同じ枠を買うと43,000円かかる＝BTOの方が安いという実態を反映）。
  - この基準変更で乖離の中央値は **+43%/+37% → +13.5%** に改善し、20万帯 +6%・25万帯 -6% とほぼ一致した。残る乖離は10万帯（中央+28%）と15万帯（+25%）に集中する。
  - **予算を超える構成でも、構成を作り替えず超過を明示する方針にした**。超過29件のうち16件は「10万円×4K」のように予算内では成立しない条件で、既に解像度不足の警告が出ていた。メモリ・SSDを1段階下げても予算内には収まらず性能だけが落ちたため、パーツ削減は採用していない。**「足りない場合は足りないと正直に表示する」というサイトの基本方針に揃えた**。
  - 診断結果と静的75ページの両方に参考価格を表示。計算は `shared/parts/build-price.js` の1か所だけが持ち、静的生成側は `compute-prices.js` 経由で同じ関数を呼ぶ（コピペしていない）。ブラウザ実測で両者の金額が一致することを確認した。
  - 価格は「約〇万円」の粒度で表示し、必ず「※価格は販売店・時期によって変動します。同等構成のBTO完成品のおおよその価格帯を示す目安で、特定商品の販売価格ではありません。」を添える。1円単位で出すと固定価格に見えるため意図的に粗くしている。
  - 価格データが1つでも欠けたら参考価格を出さない（欠けたまま合計すると必ず安く見えるため）。node が無い環境ではページ生成は通り、価格表示だけが省かれる。
- **影響範囲**: PC BUILD CHECK の診断結果と静的75ページに参考価格ブロックが増える。生成ページの差分は **815行の追加のみ・削除0行**（アフィリエイト/PWA/ナビ等の既存要素は全て維持）。既存テスト1,997件は全て通過（回帰なし）。`builds.json` を変更していないため Phase 7 の成果（中古GPU 0件 / GPU比率 最大59% / 単調性違反 0件）はそのまま維持されている。
- **未対応・次にやること**:
  - **PC BUILD CHECK は一旦「完成」として扱う。以降は機能追加を続けず、Search Console・クリック計測・実ユーザー行動を見て必要な改善だけ行う。**
  - 価格は相場変動するため、`part-prices.json` の `_meta.updated` と各 `updated` を定期的に見直す。値を直せば診断結果と静的75ページの両方が同時に更新される（再生成が必要）。
  - 10万帯・15万帯の乖離（中央+28%/+25%）は、予算内で成立しない条件を正直に出している結果であり、数値としては残る。予算選択肢の下限見直しは今回のスコープ外（URL・構成ID・sitemap に波及するため）。
- **別AIへの引き継ぎ注意点**:
  - **価格の計算式を他の場所へコピーしないこと。** `shared/parts/build-price.js` が唯一の実装で、診断画面・静的生成・テストの3者が同じ関数を呼んでいる。片方だけ直すと「診断では約24万円、ページでは約26万円」のような矛盾が起きる。
  - **GPU価格を `part-prices.json` に書かないこと。** GPU価格は `gpu-guide/gpus.json` が正。テストで二重管理を検出している。
  - **アフィリエイトの価格情報と構成参考価格は別物。** `affiliate-master.json` は商品リンク用で価格を持たない。混ぜないこと。
  - 参考価格は「BTO完成品の目安」であって自作パーツ合計ではない。`_meta.basis` に `bto` と明記してある。基準を変える場合は表示文言（PRICE_DISCLAIMER）も必ず揃えること。
  - 予算超過の判定は `OVER_TOLERANCE`（+15%）の1か所だけ。テストの失敗条件は別で、明らかな異常のみを見る +100%（HARD_LIMIT）にしてある。価格改定のたびにテストが壊れないための意図的な二段構え。
  - 予算内に収まっている構成では「予算内です」と言い切らない（価格変動で簡単に嘘になるため、文言を出さない設計にしてある）。

## 2026-09-03 — PC BUILD CHECK 75構成の品質監査（Phase 7）

- **修正目的**:
  PC BUILD CHECK は動的な推薦エンジンではなく**完成構成カタログ**（Phase 6 で確認）。
  この設計を維持したまま、**登録済み75構成そのものが妥当か**を全面監査する。

- **★調査で分かったデータの制約**:
  `builds.json` のフィールドは **id / budget / usage / resolution / title /
  cpu / gpu / ram / storage / comment / motherboardGuide** の11個だけ。
  依頼にあった **PSU・ケース・クーラー・OS・price・badges・warnings は存在しない**。
  そのため「build PSU >= GPU推奨PSU」「パーツ価格合計 vs 表示価格」は
  検証するデータが無い。推奨電源は結果画面で性能プロファイルから出す値なので、
  **その推奨値がGPU消費電力に対して十分か**という形で検証した（不足0件）。

- **監査結果（変更前）**:
  | 項目 | 結果 |
  |---|---|
  | マトリクス完全性 | 5×5×3=75 と一致・欠損0・重複0 |
  | 中古前提GPUの採用 | **4件**（10万円構成） |
  | GPU価格が予算の70%超 | **6件**（最大89%） |
  | 予算↑でGPU性能↓ | **6件** |
  | 予算↑でCPU性能↓ | **5件** |
  | 解像度↑でGPU性能↓ | **11件** |
  | CPU/GPUバランス極端 | 0件 |
  | 推奨電源の不足 | 0件 |
  | 全GPU/CPUの参照解決 | 100% |

- **変更内容（計28件）**:
  1. **中古GPU4件を現行GPUへ置換**（RX 6600 / RTX 3050 / RTX 3060 → **RX 7600**）
     ★RTX 5050 は使わなかった。rasterScore 46 は Phase 4 の内部回帰**推定値**で、
       RX 6600(42) / RTX 3060(43) との差が +4/+3 と僅差。
       推定値が置換の判断を左右するのを避け、実測系の RX 7600(48) を採った。
  2. **予算を圧迫して物理的に成立しない6件のGPUを引き下げ**
     10万/4K に ¥89,000（予算の89%）のGPUが入っており、
     残額¥11,000ではCPU・MB・RAM・SSD・電源・ケースを賄えなかった。
     ★「4Kに届かない」ことは Phase 1 の解像度警告が伝えるので、
       無理に高価なGPUを積む必要はない。
  3. **単調性の是正（GPU 15件 / CPU 5件相当）**
     予算を上げたのに性能が下がる、解像度を上げたのに性能が下がる構成を、
     **下位条件と同じパーツ以上を保つ**という最小限の是正で解消。
     予算を使い切ることは目的にしていないため、据え置きになる組も多い。
  4. **RTX 5050 に `scoreSource: "internal_estimate"` を付与**（Phase 5 からの宿題）。
     既存64GPUには何も付けない（勝手に verified 扱いしないため）。

- **効果**:
  | 項目 | 変更前 → 変更後 |
  |---|---|
  | 中古前提GPU | 4件 → **0件** |
  | GPU価格が予算の70%超 | 6件 → **0件**（最大66%） |
  | 予算↑でGPU性能↓ | 6件 → **0件** |
  | 予算↑でCPU性能↓ | 5件 → **0件** |
  | 解像度↑でGPU性能↓ | 11件 → **0件** |

- **★解決できなかった問題（重要・Phase 8候補）**:
  **概算総額が予算を超える構成が57/75件ある**。
  CPU・MB・RAM・SSD・電源・ケースを控えめに見積もっても、
  例えば「20万円構成」が概算26万円になる。
  ただし **`builds.json` にも他のどのデータにも各パーツの価格が無い**ため、
  これを機械的に正すことができない（GPU価格だけは gpus.json にある）。
  価格を推測で埋めるのは Phase 1 以来の方針（根拠のない数値を作らない）に反する。
  → **パーツ価格データを持つかどうかがサービス設計の判断**になるため、
     今回は構造的な問題として報告に留め、GPU比率という検証可能な指標で
     「明らかに成立しない構成」だけを是正した。

- **変更ファイル**:
  - `pc-build-check/builds.json`（構成28件分の cpu / gpu / comment）
  - `pc-build-check/builds/*.html`（64ページ再生成）/ `sitemap.xml`
  - `pc-build-check/test-build-check.js`（**構成品質テスト**を追加 132→145件）
  - `gpu-guide/gpus.json`（RTX 5050 に `scoreSource` を1行追加）
  - ★`script.js` / `style.css` は無変更。SWも版を上げていない
    （`builds.json` はネットワーク優先で取得するため）

- **今後のズレ防止**（`test-build-check.js` が検証）:
  - 標準構成に `market: "used"` のGPUが入ったら落ちる
    （Phase 6 の「万一入ったら明示する」表示は安全策として残してある＝二重の防御）
  - GPU価格が予算の70%を超えたら落ちる
  - 予算↑・解像度↑で性能が下がったら落ちる
  - CPU/GPUバランスが 0.5〜1.8 を外れたら落ちる
  - comment に実際のCPU/GPU名が入っていなければ落ちる

- **テスト結果**:
  - `node pc-build-check/test-build-check.js` … **145件成功 / 0件失敗**（132→145）
  - `node gpu-guide/test-gpu-data.js` … **75件成功 / 0件失敗**（維持）
  - `node gpu-guide/test-gpu-pages.js` … **1,643件成功 / 0件失敗**（維持）
  - `node upgrade/test-upgrade-engine.js` … **73件成功 / 0件失敗**（維持）
  - `node scripts/test-cross-links.js` … **61件成功 / 0件失敗**（維持）
  - ブラウザ実測（PC 1280px / スマホ 390px・16ケース）:
    **JSエラー0・横スクロールなし・404なし**。中古注意の表示0件、購入導線あり、
    診断→GPU詳細（/gpu-guide/gpu/rx-7600/）の遷移も確認。
  - 解像度警告は 20→22件（10万/15万の4K構成が適正価格のGPUになったため。
    「その予算では4Kは厳しい」と正直に伝える方向の変化）。

- **別AIへの引き継ぎ注意点**:
  - **PC BUILD CHECK に推奨エンジンを足さない**（2026-09-03 決定）。
    現在GPU入力・fps入力・候補ランキングは `/upgrade/` の役割。
  - **`builds.json` を直したら必ず `node pc-build-check/test-build-check.js` を通す**。
    中古GPU・GPU比率・単調性・CPU/GPUバランスを機械検証している。
  - 構成を足すときは comment に実際のCPU/GPU名を入れること（テストが見ている）。

---

## 2026-09-03 — GPU推奨精度の監査と中古GPU表示の修正（Phase 6）

- **修正目的**:
  「この条件なら本当にこのGPUを勧めるべきか」を総当りで検証し、
  説明可能なルールベースを保ったまま推奨の質を確かめる。

- **⚠️ 調査で分かった前提のズレ（重要）**:
  依頼は「PC BUILD CHECK の GPU推奨アルゴリズム」の改善だったが、
  実際には **PC BUILD CHECK に推奨アルゴリズムは存在しない**。
  - 入力は予算・用途・解像度の3つだけ（fps・ゲーム負荷・現在GPUの入力欄は無い）
  - 処理は `builds.json` の3キー完全一致による**表引き1行**のみ
  - `required` / 候補抽出 / 順位付けは1つも実装されていない
  依頼にあった「要求性能→候補→順位付け」「現在GPUからの向上率」
  「予算内での費用対効果」は、すべて **`/upgrade/` の upgrade-engine.js** の機能。
  そこで **Phase 6 は upgrade-engine.js の推奨品質の検証**を主対象とした。

- **推奨アルゴリズム（upgrade-engine.js）の実処理**:
  ```
  required = RESOLUTION_TARGETS[res].base × FPS_MULTIPLIER[fps] × USAGE_WEIGHT[usage]
  ratio    = current / required
    ratio >= 1.00 → keep（交換不要）
    ratio >= 0.70 → keep（十分）
    それ未満       → 候補を探す
  候補: gain(=候補/現在) < 1.15 は除外 → satisfaction=(min(after,1.10)/1.10)^4
        score = satisfaction×100 / (価格/万円)
  並び: ①予算内 ②快適水準(0.55)到達 ③score
  ```
  依頼が求めた headroom（COMFORT_BANDS）・sidegrade防止（GAIN.pointless）・
  overkill防止（usefulRatio の頭打ち）・予算を上限として扱うことは**すべて実装済み**だった。

- **総当り検証の結果（20,160ケース）**:
  現在GPU70種 × 解像度3 × 目標fps4 × 用途4 × 予算6 を全通し。
  | 検証項目 | 違反 |
  |---|---|
  | 現在より遅いGPUを勧める | 0件 |
  | 同一GPUへの交換を勧める | 0件 |
  | 予算を超える提案 | 0件 |
  | 15%未満の伸びを交換として勧める | 0件 |
  | 解像度を上げて推奨性能が下がる | 0件 |
  | 目標fpsを上げて推奨性能が下がる | 0件 |
  | 予算増だけで過剰GPUへ飛ぶ | 0件 |
  | 推奨/必要性能の倍率 1.5超 | 0件（最大1.40倍） |
  → **推奨アルゴリズム自体に修正すべき欠陥は見つからなかった**。

- **★試して取り下げた変更（記録として残す）**:
  「予算未指定だと WQHD/240fps で RTX 5090（45万円）が出るのは過剰では」と考え、
  快適水準に届く候補の中で費用対効果の良い方を選ぶ処理を入れた。
  → 既存テスト2件（ケースE「4K重量級ではハイエンドGPUも候補になる」ほか）が落ちた。
     4K/144fps 重量級に対して afterRatio 0.57 の GPU を勧めてしまう回帰だった。
  → 条件を絞って再試行したが、改めて数値で確認すると
     **RTX 5090 が出るのは「他のどのGPUでも目標に届かず、かつ予算の制約が無い」
     ケースだけ**（RX 9070 XT でも到達0.6〜0.7）。論理的に妥当な答えであり、
     過剰推奨ではなかった。**変更を revert し、エンジンは無修正のまま**とした。
  → 教訓: 既存テストが落ちたときに期待値を書き換えず原因を追ったことで、
     自分の思い込みによる改悪を入れずに済んだ。

- **実際に見つけて直した問題**:
  **PC BUILD CHECK が中古前提GPUを新品構成として黙って提示していた**。
  `builds.json` の75構成のうち4件（すべて10万円構成）が
  RX 6600 / RTX 3050 / RTX 3060 を使っている。これらは `gpus.json` で
  `market: "used"` かつタグ「中古向け」だが、構成ページにも診断結果にも
  中古である旨の記載が**1文字も無かった**。
  「10万円で新品PCを組む」つもりのユーザーが店で新品を探せない食い違いになる。
  - 構成を差し替えず、**事実を伝える**方針で対応（Phase 1〜5 と同じ）。
  - 診断結果に `renderUsedGpuNotice()` を追加。
  - 構成75ページは generator の注意点リストに1行足して再生成（該当4ページのみ変化）。
  - 判定は `gpus.json` の `market` が唯一の材料。GPU名を列挙しないので
    データが変われば自動で追従する。
  - なお **upgrade-engine の交換候補10件には中古GPUは1件も含まれていない**
    （新品前提の提案として正しい）。

- **変更ファイル**:
  - `pc-build-check/script.js`（中古GPU注意書き）/ `style.css` / `sw.js`（v5→v6）
  - `pc-build-check/generate-builds.ps1` → 構成4ページ再生成
  - `upgrade/test-upgrade-engine.js`（**推奨マトリクス20,160ケースの不変条件**を追加）
  - `gpu-guide/test-gpu-data.js`（中古GPUの注意書き整合・候補の価格性能逆転検出を追加）
  - ★`upgrade/upgrade-engine.js` は**無変更**（診断ロジックを触っていない）

- **テスト結果**:
  - `node upgrade/test-upgrade-engine.js` … **73件成功 / 0件失敗**（64→73）
    うち推奨マトリクス20,160ケースの不変条件7項目を含む
  - `node gpu-guide/test-gpu-data.js` … **75件成功 / 0件失敗**（68→75）
  - `node gpu-guide/test-gpu-pages.js` … **1,643件成功 / 0件失敗**（維持）
  - `node pc-build-check/test-build-check.js` … **132件成功 / 0件失敗**（維持）
  - `node scripts/test-cross-links.js` … **61件成功 / 0件失敗**（維持）
  - ブラウザ実測（PC 1280px / スマホ 390px）: **JSエラー0・横スクロールなし・404なし**。
    RTX 5080 に4K/144fpsで「現状維持でOK」、RX 9070 XT に「十分な性能」を返すことを確認
    （過剰な買い替え誘導をしていない）。

- **未対応・次にやること（Phase 7候補）**:
  - **PC BUILD CHECK に推奨アルゴリズムを入れるか**は要判断。
    現状の表引き75通りは「人が選んだ構成」であり、精度の検証ができない。
    ただし入力を増やす（fps・現在GPU）と `/upgrade/` と役割が重なるため、
    設計判断が必要。今回は勝手に作らず報告に留めた。
  - RTX 5050 の `scoreSource`（推定値である旨のデータ上の明示）は今回も未実装。
  - `builds.json` の中古GPU4件を現行GPUへ差し替えるかはデータ方針の判断。
    10万円構成なら RTX 5050（¥35,000・rasterScore 46）が新品で選べ、
    現行3件（RX 6600=42 / RTX 3050=27 / RTX 3060=43）より性能も高い。

- **別AIへの引き継ぎ注意点**:
  - **PC BUILD CHECK に「GPU推奨エンジン」は無い**。表引きである点を誤解しないこと。
    推奨ロジックを触るなら `/upgrade/upgrade-engine.js`。
  - **upgrade-engine の推奨は20,160ケースの不変条件テストで守られている**。
    ロジックを変えたら必ず `node upgrade/test-upgrade-engine.js` を通すこと。
  - 中古GPU判定は `gpus.json` の `market`。GPU名をコードに列挙しない。

---

## 2026-09-03 — GPU解像度適性の基準を統一（Phase 5）

- **修正目的**:
  Phase 4 で見つけた「同じ性能でも `target` の基準がズレている」問題を解消する。
  `target` は **PC BUILD CHECK の「解像度が足りない」警告の唯一の根拠**なので、
  ラベルのズレがそのまま診断の誤りになっていた。

- **調査で分かったこと**:
  - `target` の決め方は**どこにも文書化されていなかった**（README / PROJECT_STATUS になし。
    git履歴も一括アップロードのみで、フィールド単位の経緯が追えない）。
    → 手入力で、入力した時期ごとに暗黙の基準が違っていたと判断。
  - market別に見ると基準が明確に割れていた:
    ```
    現行GPU: FHD上限 raster 68 / WQHD下限 raster 70
    中古GPU: FHD上限 raster 55 / WQHD下限 raster 50
    ```
    同じ raster 68 でも RTX 5060 Ti=FHD、RX 6800=WQHD。
  - **VRAM では説明できない**。RTX 5060 Ti(16GB)=FHD、RTX 4070(12GB)=WQHD と
    VRAMが多い方が下の判定になっていた。
  - PC BUILD CHECK は `rasterScore` を一切見ず **`target` ラベルだけ**で警告を出していた。

- **比較した基準案**:
  | 案 | 内容 | 結果 |
  |---|---|---|
  | A | rasterScore のみ | 採用 |
  | B | rasterScore + VRAMガード | **案Aと結果が1件も変わらない**（8GB未満は既に全てFHDに落ちるためガードが機能しない） |
  | C | rasterScore + featureScore + VRAM | 複雑になるだけで説明できなくなる |
  → **単純で説明できる案Aを採用**。VRAM不足は target を下げるのではなく、
    長所・注意点（Phase 4 で導入したデータ導出）で個別に伝える。

- **採用した基準**（`shared/gpu/gpu-target.js`）:
  ```
  rasterScore >= 85 → 4K
  rasterScore >= 65 → WQHD
  それ未満          → FHD
  ```
  閾値は「境界±1に張り付くGPUが最も少ない」点を選んだ（1点差で判定が変わる不自然さを避ける）。
  候補 62/65/68/70 を比較し、WQHD境界に1件しか無い 65 を採用。
  **market・世代は判定に使わない**（「中古だからWQHD」は説明不能なため）。

- **target の定義**（明文化）:
  - FHD … 最新ゲームをフルHDで現実的に狙える性能帯
  - WQHD … WQHDを主用途として検討しやすい性能帯
  - 4K … 4Kを主用途として検討できる性能帯
  ★「出力できる最大解像度」ではない。RTX 3060 でも4K出力自体はできる。

- **変更ファイル**:
  - `shared/gpu/gpu-target.js`（**新規**・判定の唯一の情報源）
  - `gpu-guide/gpus.json`（target 17件変更。`recommendedResolution` も同時更新）
  - `gpu-guide/generate-gpu-pages.js`（判定理由の一文を追加）→ 65ページ再生成
  - `pc-build-check/script.js` / `index.html` / `sw.js`（共通モジュールを参照）
  - `gpu-guide/test-gpu-data.js`（target整合テストを追加 50→68件）

- **target 変更 17件**:
  ```
  WQHD→FHD  (中古10件) RX 5700 XT(50) RTX 2070 SUPER(51) GTX 1080 Ti(53)
                       RTX 2080(53) RX 6700(53) RTX 2080 SUPER(56)
                       RX 6700 XT(58) RX 6750 XT(61) RTX 3070(62) RTX 2080 Ti(62)
  4K→WQHD   (中古4件)  RX 6900 XT(79) RTX 3080 Ti(80) RTX 3090(82) RX 6950 XT(82)
  FHD→WQHD  (現行1件)  RTX 5060 Ti(68)
  WQHD→4K   (現行2件)  RTX 5070 Ti(88) RX 9070 XT(91)
  ```
  （括弧内は rasterScore）

- **PC BUILD CHECK 診断の変化**:
  - 75パターン中 **23件で表示が変化**、警告は **32件 → 20件**。
  - **新たに警告が出るようになったケースは0件**（緩和方向のみ）。
  - **提示GPU・CPUの変化は0件**（構成そのものは変えていない）。
  - 消えた12件はすべて**誤警告**だった。例:
    `4K/20万/fps` で RX 9070 XT（raster 91）に「4Kは厳しめ」と出ていたのが解消。
  - 「警告を消したのに適性が足りない」ケースは0件（機械検証済み）。
  - ★既存132件のテストは**期待値を1つも書き換えずに通過**した。
    これらは判定結果ではなく整合ルールを検証しているため。

- **今後のズレ防止**:
  - `test-gpu-data.js` に「保存値 === deriveTarget()」を全件検証を追加。
    GPUを追加して target を手入力ミスすると**テストが落ちる**。
  - 同じ rasterScore なら同じ target であること、market間で基準がズレていないこと、
    FHD/WQHD/4K帯が重ならないことも検証。
  - 境界値（64/65/66・84/85/86・0・100）を回帰テストとして固定。

- **テスト結果**:
  - `node gpu-guide/test-gpu-data.js` … **68件成功 / 0件失敗**（50→68）
  - `node gpu-guide/test-gpu-pages.js` … **1,643件成功 / 0件失敗**（維持）
  - `node pc-build-check/test-build-check.js` … **132件成功 / 0件失敗**（維持）
  - `node upgrade/test-upgrade-engine.js` … **64件成功 / 0件失敗**（維持）
  - `node scripts/test-cross-links.js` … **61件成功 / 0件失敗**（維持）
  - ブラウザ実測（PC 1280px / スマホ 390px）: **JSエラー0・横スクロールなし・404なし**。
    全ページでバッジと「得意」行が一致、解像度フィルタは該当targetのみを返すことを確認。

- **他サービスへの影響確認**:
  - Upgrade: `RESOLUTION_TARGETS`（fhd42 / wqhd62 / 4k88）と新targetの対応を確認。
    FHD帯は全てFHD、4K帯は全て4Kで矛盾なし。**エンジンは変更していない**。
  - GAME PC GUIDE: 推奨GPUの適性より高い解像度を勧めているケース **0件**。

- **未対応・次にやること**:
  - `rasterScore` 自体は外部ベンチマーク由来ではなく独自指数のまま。
    今回は既存指数内での整合を優先した（全GPU再採点はしていない）。
  - RTX 5050 の scoreSource（推定値であることの明示）は未実装 → Phase 6 候補。

- **別AIへの引き継ぎ注意点**:
  - **閾値を変えるときは `shared/gpu/gpu-target.js` だけを直す**。
    `gpus.json` の target は導出値と一致していることをテストが保証する。
  - **`gpus.json` の target を手で書き換えない**。rasterScore を直せば target は導出で決まる。
  - GPUを追加したら `node gpu-guide/test-gpu-data.js` で target のズレを検出できる。

---

## 2026-09-03 — GPU GUIDE のデータ精度・比較価値を強化（Phase 4）

- **修正目的**:
  Phase 2 で「GPUごとに検索から入れるページ」、Phase 3 で「他サービスからの導線」を作った。
  Phase 4 は **来たユーザーがそのページだけでGPUの立ち位置を理解し、比較し、
  次の行動を決められる状態**にすること。項目を増やすことは目的にしない。

- **変更ファイル**:
  - `gpu-guide/gpus.json`（RTX 5050 を追加。64→65件）
  - `gpu-guide/cpu-recommendations.json`（RTX 5050 / RX 9060 XT を追加。28→30件）
  - `gpu-guide/generate-gpu-pages.js`（長所・注意点の導出／比較カードの情報追加）
  - `gpu-guide/style.css`（比較カードの性能差バッジ）
  - `gpu-guide/gpu/<id>/index.html`（65件再生成）/ `sitemap.xml`（66URL）
  - `gpu-guide/test-gpu-data.js`（**新規**・データ整合性テスト50件）
  - `scripts/test-cross-links.js`（件数のハードコードを廃し、データ由来に変更）

- **監査結果（変更前）**:
  - フィールド欠損は **中古系9項目が現行GPU21件で欠損**。偏りを調べたところ
    ブランド差ではなく世代差（RTX 40/50・RX 7000/9000 = 現行）で、**意図的な設計**。
  - ただし `pros` / `cons` は中古固有の概念ではないのに現行GPUに無く、
    **新品購入を検討して来た人のページにだけ長所・注意点が1つも出ていなかった**。
  - サイト全体のGPU参照 **205件中10件が未解決**。内訳は
    ① `rtx5050`（Upgradeの交換候補＋ゲーム5件で推奨）＝**実害あり**
    ② `rtx4090` 等5件（upgrade の GPU_TIERS ＝「今持っているGPU」の入力辞書。
       掲載対象外でも診断は成立する）＝実害なし
    ③ affiliate master の3件（掲載していない商品）＝実害なし
  - データ矛盾（重複id/name・範囲外スコア・compare自己参照・存在しない参照・
    brand不一致・価格レンジ逆転）は **0件**。
  - 同一世代内での型番とスコアの逆転も **0件**。

- **変更内容**:
  1. **RTX 5050 を追加**（64→65件）。参照側が実在する以上データ側を埋めるのが筋。
     数値はすべてリポジトリ内データが根拠：
     power 130 / price 35000 は `upgrade-engine.js`、name/brand は `affiliate-master.json`。
     rasterScore 46 は GPU_TIERS(44) と gpus.json の rasterScore を**全65件で最小二乗回帰**
     （raster = 0.9411×tier + 4.809、R²=0.964）して算出。
     score 57 は全件から導いた `score ≒ 0.75×raster + 0.25×feature`（平均誤差1.88）。
     **推測値は作っていない**。
  2. **長所・注意点をデータから導出**。手書きの pros/cons があればそれを優先し、
     無い現行GPU22件は VRAM容量・消費電力・機能スコア・価格性能比という
     **gpus.json にある数値から言える事実だけ**を出す。
     「速い」「おすすめ」のような主観評価もレビュー文も作らない。
     比較の母集団は現行同士・中古同士に分ける（世代混在で割安判定が壊れるため）。
  3. **比較カードに判断材料を追加**。旧実装はブランド名とGPU名だけで
     「なぜ比べるのか」が分からなかった。rasterScore の差を%で示し、VRAMと価格を添えた。
     ±3%未満は「ほぼ同等」として誤差を優劣に見せない。
  4. **CPU相性を現行GPU全件へ**。28→30件。追加した2件は同じFHD帯の現行GPUに
     既に入っている3段構成（コスパ／バランス／ハイエンド）に合わせ、
     文面だけ各GPUの実データ（VRAM・消費電力）に沿って書き分けた。
  5. **テストの件数ハードコードを廃止**。GPU数・構成数・ゲーム数を
     すべて JSON の件数から導くようにした（GPUが増えても追従する）。

- **効果**:
  - 本文が最も薄いページ **1798字 → 2152字**、現行GPU平均 **2382字 → 2661字**。
  - h2が4個しかないページが消滅（全65ページが6〜7個）。
  - title / description は **65/65 すべてユニーク**。

- **あえて変更しなかったもの（重要）**:
  - **`target` の判定基準のズレ**。同じ rasterScore でも現行GPUの方が
    中古GPUより厳しい target が付いている（5組で不一致。例: RTX 5060 Ti raster68=FHD /
    RX 6800 raster68=WQHD）。しかし `target` は
    **GPU GUIDE の解像度フィルタ・ランキングと、PC BUILD CHECK の
    「解像度が足りない」警告の両方を動かしている**。
    ここを触ると診断結果が変わるため、Phase 4 の対象外と判断した。→ Phase 5 候補。
  - **ゲーム別FPS値**。データが無いので作らない（方針維持）。
  - **価格の更新日・出典フィールド**。現在 gpus.json に無い。
    表示は「価格目安」「時期によって変動する」と明記済みで誤認は招かないため、
    フィールド追加は見送り。→ Phase 5 候補。

- **テスト結果**:
  - `node gpu-guide/test-gpu-data.js` … **50件成功 / 0件失敗**（新規）
  - `node gpu-guide/test-gpu-pages.js` … **1,643件成功 / 0件失敗**（65ページ化で増加）
  - `node pc-build-check/test-build-check.js` … **132件成功 / 0件失敗**（維持）
  - `node upgrade/test-upgrade-engine.js` … **64件成功 / 0件失敗**（維持）
  - `node scripts/test-cross-links.js` … **61件成功 / 0件失敗**（維持）
  - ブラウザ実測（PC 1280px / スマホ 390px・GPU10種）:
    **JSエラー0・横スクロールなし・404なし・img alt欠落0**。
    検索5パターン（型番フル/小文字/GeForce付/数字のみ/0件）、
    フィルタ組み合わせと解除、ランキング4種、
    検索→カード→比較GPU→Upgrade の実操作すべて成功。

- **別AIへの引き継ぎ注意点**:
  - **`target` を変更するときは PC BUILD CHECK の警告への影響を必ず確認する**
    （`pc-build-check/script.js` の `getResolutionFit` が参照している）。
  - 長所・注意点は generator が**データから導出**している。
    文章を足したいときは `gpus.json` の `pros`/`cons` に書けばそちらが優先される。
  - **GPUを追加したら `cpu-recommendations.json` にも足す**。
    現行GPUにCPU相性が無いと `test-gpu-data.js` が落ちる（意図的な検出）。
  - テストはGPU数をハードコードしていない。`gpus.json` に足せば期待値も追従する。

---

## 2026-09-03 — サイト間導線をGPU個別ページへ直結（Phase 3）

- **修正目的**:
  Phase 2 で GPU 個別ページを静的化したのに、PC BUILD CHECK などからは
  旧形式 `/gpu-guide/?gpu=<GPU名>` でリンクしたままだった。
  GPU GUIDE トップはこの `gpu` クエリを解釈しないため、
  **「GPU詳細を見る」を押すとフィルタ無しのGPU一覧に着地**し、
  ユーザーが目的のGPUを自分で探し直す状態だった（ボタン文言との不一致）。
  サイト内でGPUが特定できる場所は、すべて個別ページへ直接つなぐ。

- **変更ファイル**:
  - `shared/gpu/gpu-links.js`（**新規**・GPU名→個別ページURLの共通解決）
  - `scripts/test-cross-links.js`（**新規**・導線テスト60件）
  - `pc-build-check/script.js` / `index.html`（診断結果を静的URLへ＋Upgrade導線追加）
  - `pc-build-check/generate-builds.ps1` → 構成75ページ再生成
  - `game-pc-guide/Generate-StaticGames.ps1` → ゲーム25ページ再生成
  - `game-pc-guide/style.css` / `sw.js`（GPUリンクのスタイル・キャッシュ版）
  - `upgrade/upgrade-diagnose.js` / `index.html` / `style.css`（おすすめGPUの詳細リンク）
  - `gpu-guide/index.html`（`?gpu=` 後方互換）/ `gpu.html`（他サービス導線）
  - `pc-build-check/sw.js`（キャッシュ版 v4→v5・`gpu-links.js` を追加）
  - `generate-builds.ps1`（ルート直下の**古いコピー**に実行ガード）

- **変更内容**:
  1. **GPU名→id 解決を1か所に集約** … `shared/gpu/gpu-links.js` を新設。
     サイト内のGPU表記は実測で3系統しかない
     （`GeForce RTX 5070 Ti` / `RTX 5070 Ti` / `rtx5070ti`）。
     小文字化 → GeForce/Radeon/AMD 接頭辞除去 → 英数字以外除去 で同じキーに落ちる。
     **マスターは gpus.json 1つ**。対応表を各ページに手書きしない。
     **部分一致はしない**（`RTX 50` のような入力で誤ヒットさせない）。
     解決できなければ `null` を返し、呼び出し側が「リンクしない」か
     「GPU GUIDEトップへ」を選ぶ。**間違ったGPUページへ送らない**。
  2. **PC BUILD CHECK 診断結果** … `createGpuGuideUrl()` が静的URLを返すように変更。
     ボタン文言も実態に合わせ「Radeon RX 9070 の詳細スペックを見る」に。
     解決できないGPUのときだけ「グラボを比較して選ぶ」＋トップへ。
     あわせて**Upgradeへの導線を新設**（診断結果には1本も無かった）。
  3. **構成詳細75ページ** … generator が生成時にidを解決して直リンクを埋め込む。
     Upgradeカードも追加（4導線に）。`?gpu=` は**0件**になった。
  4. **ゲーム25ページ** … 構成表のGPU名を個別ページへリンク（`.build-gpu-link`）。
     `gpus.json` に無い `RTX 5050` は**リンクにしない**（誤リンクを作らない）。
     関連サイトに PC UPGRADE カードを追加（3サービスへ）。
  5. **Upgrade診断** … おすすめGPU／現状維持時の現GPUから詳細ページへリンク。
     **診断ロジック・エンジンは一切変更していない**（結果でURLも変えない方針を維持）。
  6. **`?gpu=` 後方互換** … リンク元を全部直しても検索結果・SNS・履歴に残るため、
     GPU GUIDEトップでも受け止める。`gpus.json` で**実在確認してから**遷移し、
     不正名・空・fetch失敗・JS無効では**何もしない＝通常のトップが見える**。
     canonicalは書き換えない（`?gpu=` を別ページ扱いさせない）。
  7. **旧 gpu.html に他サービス導線を追加** … 通常は静的ページへ遷移するが、
     JS無効・GPU未発見時はここが最終画面になる。行き止まりにしない。

- **⚠️ 途中で見つけた問題と対処**:
  1. **`game-pc-guide/Generate-StaticGames.ps1` が古かった**（Phase 1 と同じ型の事故）。
     そのまま再生成したところ、25ページから
     **PWA meta・ヘッダーの「GPU比較/PC診断」リンク・戻るナビ・
     `viewport-fit=cover`・画像の loading/decoding が消えた**。
     差分確認で気付き、`git checkout` で戻してから generator 側に復元して再生成。
     → 復元後は25/25で全要素の存在を確認済み。
  2. 同 generator は `$today` がハードコード（2026-05-29）で、
     再生成のたび sitemap の `lastmod` が**過去へ巻き戻っていた**
     （本番は 2026-05-31）。実行日を使うよう修正。
  3. 同 generator は `Set-Content -Encoding UTF8` でBOMを付けていた
     （本番ページはBOM無し）。`UTF8Encoding $false` で書くよう修正。
  4. **ルート直下の `generate-builds.ps1` が旧形式 `?gpu=` を持つ古いコピー**だった。
     H1一意化・廃止スラグ・マザーボード表も欠けており、実行すると75ページが退行する。
     中身は直さず**実行ガード**（`-Force` 無しは exit 1）を追加。

- **テスト結果**:
  - `node scripts/test-cross-links.js` … **60件成功 / 0件失敗**（新規）
  - `node gpu-guide/test-gpu-pages.js` … **1,618件成功 / 0件失敗**（維持）
  - `node pc-build-check/test-build-check.js` … **132件成功 / 0件失敗**（維持）
  - `node upgrade/test-upgrade-engine.js` … **64件成功 / 0件失敗**（維持）
  - ブラウザ実測（PC 1280px / スマホ 390px）: **JSエラー0・横スクロールなし・404なし**。
    クリック導線を実測し、構成詳細→GPU詳細／ゲーム→GPU詳細／診断結果→GPU詳細／
    GPU詳細→4サービス／一覧→GPU詳細 がすべて正しい着地。
    `?gpu=` 有効名→個別ページ、無効名・空→トップ正常表示も確認。

- **未対応・次にやること**:
  - **共通ナビ（`shared/nav/`）は今回も追加しなかった**。
    調査の結果、詳細ページ3種すべてが既に文脈リンクで4サービスへ到達できており
    （今回 gpu.html とゲームページの欠けを埋めて全ページ○になった）、
    ここにドロップダウンを重ねると**同じ導線が二重になりUIを圧迫する**と判断した。
    追加するなら「現在地表示」の価値が主目的になるので、必要性が出てから。
  - `RTX 5050` が `gpus.json` に無い（ゲーム5件・upgrade候補1件で参照）。
    データ追加は Phase 4 以降で判断。

- **別AIへの引き継ぎ注意点**:
  - **GPU詳細のURL仕様を変えるときは `shared/gpu/gpu-links.js` を直す**。
    PowerShell 側（`generate-builds.ps1` / `Generate-StaticGames.ps1`）にも
    同じ正規化規則が入っているので**3か所を必ず揃える**。ズレると
    「一覧には出るのにリンクが解決しない」が起きる。
  - **generator を回す前に必ず生成物とHEADの差分を確認する**。
    今回も game-pc-guide の generator が古く、要素が消える事故が起きた。
  - **ルート直下の `generate-builds.ps1` と `gpu-guide/generate-sitemap.ps1` は
    廃止済み**（実行ガード付き）。使わないこと。

---

## 2026-09-02 — GPU GUIDE の個別ページを静的化（Phase 2）

- **修正目的**:
  GPU詳細が `gpu.html?id=<id>` というクエリURL1本に64件同居し、soft404回避のため
  `noindex` を常設していたため、**「RTX 3060 性能」のような型番検索にまったく載らなかった**。
  GSC上も GPU GUIDE は表示227・クリック3（CTR 1.3%）とトップ1枚で漠然と拾われる状態だった。
  64GPUを `/gpu-guide/gpu/<id>/` として静的化し、GPUごとに検索対象になる構造へ変更する。

- **変更ファイル**:
  - `gpu-guide/generate-gpu-pages.js`（**新規**・生成＋自動検証）
  - `gpu-guide/test-gpu-pages.js`（**新規**・本番ファイルの検証 1,618件）
  - `gpu-guide/gpu/<id>/index.html`（**新規生成 64件**）
  - `gpu-guide/script.js`（一覧カード・ランキング行のリンクを静的URLへ）
  - `gpu-guide/gpu-detail.js`（比較カードのリンクを静的URLへ）
  - `gpu-guide/gpu.html`（**旧URL互換スクリプト**を追加。削除はしない）
  - `gpu-guide/style.css`（個別ページ用のCSSを追記。**197行追加・0行削除**）
  - `gpu-guide/sitemap.xml`（1 → 65URL）
  - `gpu-guide/sw.js`（キャッシュ版 v4 → v5）
  - `gpu-guide/generate-sitemap.ps1`（**廃止ガード**を追加）

- **変更内容**:
  1. **URL設計** … `/gpu-guide/gpu/<id>/`。idは `gpus.json` の既存idをそのまま使う
     （表示名からslugを作らない＝名前が変わってもURLが変わらない）。
  2. **本文を静的HTMLに焼き込み** … GPU名・概要・タグ・スコア内訳・スペック4項目・
     解像度別の目安・長所/注意点・中古情報・ゲーム・CPU・比較GPU・導線をサーバ側で出力。
     **JSが動かなくても主要コンテンツが読める**（購入ボタンだけJSで後付け）。
  3. **一時ディレクトリ → 自動検証 → 本番反映** … Phase 1 の退行事故を踏まえ、
     `.generated-preview/` に生成して検証を通ったときだけ `gpu/` へ反映する。
     `--dry-run` で反映せず検証だけもできる。検証NGなら本番に触れずに exit 1。
  4. **条件付き表示** … 中古情報は `market: used` のGPUのみ（現行GPUに中古見出しを出さない）。
     CPU相性は `cpu-recommendations.json` にある28件のみ。長所/注意点も持つGPUのみ。
     **空見出しを並べない**。
  5. **クロスリンクをCPUデータから完全に切り離した** … 旧 `gpu-detail.js` は
     `renderCpuSection()` の内側にPC BUILD CHECK/GAME PC GUIDEのリンクを置いていたため、
     CPU相性データの無い36GPUでリンクごと消えていた。静的側は「次にできること」を
     独立セクションにし、**全64ページで PC BUILD CHECK / Upgrade / GAME PC GUIDE /
     GPU GUIDE戻り の4導線を必ず出す**（テストで固定化）。
  6. **SEO** … title は `market` で文面を変える（中古狙いのGPUは「中古で買う前に見る目安」、
     現行GPUは「性能・スペック・<target>での目安」）。description はスコア・VRAM・電力・
     価格（中古なら相場レンジ）をデータから組み立てるため、GPUごとに内容が変わる。
     canonical は自己参照のディレクトリURL。**noindexは入れない**。
  7. **構造化データ** … `BreadcrumbList` + `TechArticle`。
     **Product は使わない**（実体は解説ページで offers/review/aggregateRating を持たないため、
     捏造して成立させない）。**FAQPage も出さない**（ページ上に見えるFAQが無いため）。
  8. **旧URL互換** … `gpu.html?id=` は削除せず `noindex, follow` のまま維持。
     `gpus.json` で **実在を確認してから** `location.replace()` で静的URLへ寄せ、
     同時に canonical も静的URLへ差し替える。**不正idは飛ばさず従来のエラー表示**
     （404へ飛ばさないため）。fetch失敗・JS無効でも従来の `gpu-detail.js` 描画が
     残るので行き止まりにならない。
  9. **解像度の表現** … 「FHD向けだからWQHDでは使えない」のような断定をしない。
     target を基準に「余裕あり / 得意 / 狙える / 設定調整が必要」の4段階で表す。
  10. **FPS値を作らない** … `gpus.json` にゲーム別FPSが無いため、ゲーム名は出すが
      具体的なfps数値は書かない（「※フレームレートはゲーム・画質設定・CPUによって
      変わります」と明示）。

- **影響範囲**:
  GPU GUIDE のみ。PC BUILD CHECK / Upgrade / GAME PC GUIDE のロジック・データは無変更。
  アフィリエイトは既存の `shared/affiliate/` をそのまま使い、構造は変更していない。

- **⚠️ 途中で起こした問題と対処**:
  1. `gpu-guide/generate-sitemap.ps1` は `*.html` を再帰的に拾うだけなので、
     実行すると `gpu/<id>/index.html` という**index.html付きURL**で sitemap を
     上書きし、各ページの canonical（ディレクトリURL）と食い違うことが判明。
     → **廃止ガード（`param([switch]$Force)` で既定は exit 1）を追加**。
     sitemap は `generate-gpu-pages.js` が生成する。
  2. その廃止ガードを一度スクリプト置換で入れた際、クォートを壊して
     PowerShellのパースエラーにしてしまった。`git checkout` で戻し、
     編集ツールで入れ直して `-Force` 側の構文も含め動作確認済み。

- **テスト結果**:
  - `node gpu-guide/test-gpu-pages.js` … **1,618件成功 / 0件失敗**（新規）
  - `node pc-build-check/test-build-check.js` … **132件成功 / 0件失敗**（回帰・維持）
  - `node upgrade/test-upgrade-engine.js` … **64件成功 / 0件失敗**（回帰・維持）
  - 64ページ全数チェック: affiliate.css / affiliate-config.js / affiliate.js /
    広告表記 / `data-sippo-theme` / canonical / BreadcrumbList / TechArticle /
    3サービスへのリンク = **すべて 64/64**。noindex混入 **0件**。
  - ブラウザ（Chromium / PC 1280px・スマホ 390px）: **JSエラー0件・横スクロールなし**。
    一覧カード64枚すべて新URLへリンクし、クリック遷移も確認。
    旧URL `?id=rtx-3060` → `/gpu-guide/gpu/rtx-3060/` へ遷移、
    不正id `?id=does-not-exist` は従来のエラー表示のまま（404にしない）を確認。

- **未対応・次にやること**:
  - **Phase 3（導線整備）へ進んでよい状態**。
  - `/gpu-guide/?gpu=<GPU名>` を GPU GUIDE 側が読んでいない問題は**まだ残っている**。
    PC BUILD CHECK の診断結果・構成詳細75ページの「GPU詳細を見る」が
    GPU一覧トップに着地する。静的個別ページができたので、
    **Phase 3 でGPU名→idを引いて `/gpu-guide/gpu/<id>/` へ直リンクするのが本筋**。
  - 共通ナビの101ページ展開（`pc-build-check/builds/*.html` 75 /
    `game-pc-guide/games/*.html` 25 / `gpu.html`）も未着手。
    今回作った64ページには共通ナビを入れていない（Phase 3 で他ページとまとめて判断）。

- **別AIへの引き継ぎ注意点**:
  - **生成物 `gpu-guide/gpu/<id>/index.html` を直接編集しない**。
    内容変更は `generate-gpu-pages.js` を直して再実行する。
  - **`gpu-guide/generate-sitemap.ps1` を実行しない**（廃止・ガード済み）。
    sitemap は `node gpu-guide/generate-gpu-pages.js` が更新する。
  - **`gpu.html` を削除しない**。旧URLの被リンク・ブックマーク受け皿。
  - **`style.css` を更新したら `sw.js` の `CACHE_NAME` を上げる**。
    上げないと再訪ユーザーに旧CSSが配られ、新ページが未スタイルで表示される。
  - GPUを追加するときは `gpus.json` に足して `node gpu-guide/generate-gpu-pages.js`
    を実行するだけでページ・sitemapが増える。

---

## 2026-09-02 — PC BUILD CHECK の診断精度・表示整合性を修正（Phase 1）

- **修正目的**:
  PC BUILD CHECK が「4Kを選んだのにFHD向けGPUを提示し、しかも何の注意も出さない」
  状態だったため、**足りないときは足りないと正直に表示する**（`/upgrade/` と同じ方針）
  形に直す。あわせて型番の部分一致による性能誤判定と、データの重複・矛盾を解消する。

- **変更ファイル**:
  - `pc-build-check/script.js`（プロファイル判定・解像度適性・結果表示）
  - `pc-build-check/style.css`（注意書きUI `.resolution-notice` ほか）
  - `pc-build-check/builds.json`（重複解消・タイトル機械生成）
  - `pc-build-check/generate-builds.ps1`（廃止スラグ対応＋**アフィリエイト記述の復元**）
  - `pc-build-check/builds/*.html`（75件再生成）/ `sitemap.xml`
  - `pc-build-check/index.html`（全構成一覧のリンク差し替え）
  - `pc-build-check/test-build-check.js`（**新規**・回帰テスト132件）
  - `gpu-guide/gpus.json`（Radeon RX 9060 XT を1件追加）

- **変更内容**:
  1. **Ti誤判定の修正**（最長キー優先）
     `getPerformanceProfile()` が `includes()` の先頭ヒットを採用していたため、
     `"rtx 5060 ti".includes("rtx 5060")` が成立して RTX 5060 Ti が
     profile 3 ではなく profile 2 に落ちていた（RTX 5070 Ti も同様）。
     **マッチしたキーのうち最長のものを採用**する方式に変更。
     下位モデル名は上位モデル名の接頭辞なので、Ti / SUPER / Ti SUPER / XT / XTX
     すべてに一般化でき、定義の並び順にも依存しない。19パターンの表示が是正された。
  2. **解像度適性の判定を追加**（`getResolutionFit()`）
     `gpu-guide/gpus.json` の `target` と選択解像度を突き合わせ、
     足りなければ注意書きを出す。**構成は隠さず、高価なGPUへの差し替えもしない**。
     予算を守った結果として足りないなら、その事実と代替案（WQHD/FHDで使う）を示す。
     gpus.json が読めない場合は `unknown` を返し、**勝手に「足りている」と言わない**。
  3. **解像度レベルの導入**（`RESOLUTION_LEVELS` = fhd:1 / wqhd:2 / 4k:3）
     文字列のif文を増やさず大小比較できるようにした。UWQHD等は1行追加で対応可能。
     `"FHD"`（gpus.json）と `"fhd"`（フォーム）を同じ尺度で読む正規化も込み。
  4. **結果表示の役割分離**
     旧「推奨解像度」1項目に全部を詰め込んでいたのをやめ、
     **「選んだ条件」「このグラボの得意な解像度」「推奨電源容量」**の3カードに分割。
  5. **矛盾する文面の抑制**（★調査で追加発見した問題）
     不足警告を出すのに「4Kで最高画質を堪能できます」が並ぶ自己矛盾があった。
     警告時は `comfortMessage` / `whyMessage` を出さず、快適バッジと
     「こんな人に向いています」も実際に快適な解像度に合わせる。テストで固定化。
  6. **builds.json の整理**
     - `4k/creative/300000` の重複（id14 / id66、CPU違いのみ）を解消。
       **id66 を欠番だった `4k/stream/200000` へ振り替え**、
       「該当する構成がありません」になっていた1パターンも同時に解消（74→75件）。
     - タイトルを `解像度 + 用途 + GPUの性格付け` から**機械生成**。
       後半の「最新世代WQHD向け」等はGPUの性格付けであり内容は誤りではなかったが、
       先頭の解像度と別の解像度を並べていたため矛盾に見えていた。
       後半から解像度表記を外して解消（62件書き換え・矛盾0件）。
  7. **Radeon RX 9060 XT を gpus.json に追加**
     builds.json では使われているのに GPU GUIDE に存在せず、詳細ページへ飛べなかった。
     性能値は**リポジトリ内の既存データのみ**を根拠にした（推測値を作らない）:
     rasterScore 61（upgrade-engine の GPU_TIERS 62 を rtx-5060=58 / rtx-5060-ti=68 で線形補間）、
     power 160 / price 55000（GPU_POWER・PRICE_HINT）、
     featureScore 88（同じRDNA4の rx-9070 と同値）、vram 16。
  8. **廃止スラグの仕組みを generator に追加**
     重複解消で不要になった `4k-creative-30man-2.html` は**削除せず**、
     canonical を統合先へ向けた案内ページに置換（既存インデックスURLを404にしない）。
     sitemap には載せない。`$retiredSlugs` に1行足せば今後も同じ扱いにできる。

- **影響範囲**:
  PC BUILD CHECK の診断結果・静的75ページ・sitemap。GPU GUIDE は gpus.json に1件追加のみ
  （表示ロジックは無変更、64件に増加）。**Upgrade・Game PC Guide・アフィリエイト構造は無変更**。

- **⚠️ 途中で起こした事故と復旧（重要）**:
  `pc-build-check/generate-builds.ps1` は**それ自体が古く**、本番ページにある
  アフィリエイト記述（`affiliate.css` / `data-sippo-theme="dark"` /
  広告表記 / `affiliate-config.js` / `affiliate.js` / `build-affiliate.js`）を
  **1つも含んでいなかった**。そのまま再生成した結果、75ページから収益リンクと
  景表法対応の広告表記が消えた。差分確認で気付き、**ページを git checkout で戻し、
  generator 側にこれらを復元してから再生成**した。
  → 復元後は 75/76ページすべてに広告表記・アフィリエイト基盤が入っていることを確認済み。
  **教訓: generator を回す前に「生成物とHEADの差分」を必ず確認すること。**

- **テスト結果**:
  - `node pc-build-check/test-build-check.js` … **132件成功 / 0件失敗**（新規）
  - `node upgrade/test-upgrade-engine.js` … **64件成功 / 0件失敗**（回帰・変化なし）
  - 修正前後の75パターン差分: **GPU変更0件 / CPU変更0件**（意図しない構成変化なし）。
    変化したのは profile 19件・タイトル61件・診断可能になった1件のみ。
  - ブラウザ確認（Chromium / PC 1280px・スマホ 390px）: JSエラー0件・横スクロールなし。

- **未対応・次にやること**:
  - Phase 2（GPU GUIDE 個別ページの静的化）へ進んで問題ない状態。
  - `gpu-guide/?gpu=` のクエリを GPU GUIDE 側が読んでいない問題は**未修正**
    （「GPU詳細を見る」がGPU一覧トップに着地する）。Phase 2 で静的個別ページを
    作ってから直すのが筋なので、今回は意図的に触っていない。
  - 共通ナビの101ページ展開（Phase 3）も未着手。

- **別AIへの引き継ぎ注意点**:
  - **`getPerformanceProfile()` を `includes()` の先頭ヒットに戻さないこと**（Ti誤判定が再発する）。
  - **不足警告を出すときに「選んだ解像度で快適」と断言する文面を足さないこと**。
    テスト（項目11）で固定化してある。
  - **ルート直下の `generate-builds.ps1` は使わない**（さらに古い別コピー）。
    使うのは必ず `pc-build-check/generate-builds.ps1`。
  - builds.json は PowerShell の `ConvertTo-Json` 出力（BOM付き・CRLF・桁揃え）。
    `JSON.stringify` で書き直すと全行差分になるため、値だけをテキスト置換すること。

---

## 2026-08-23 — GPU推奨ロジックを「費用対効果」ベースへ全面見直し（過剰推奨の修正）

- **修正目的**:
  RX 9070 / WQHD / 144fps / 重量級 / 予算20万円 と入力すると
  **RTX 5090（約45万円）を勧め、そのまま「PC買い替え推奨」**に落ちていた。
  高性能GPUを既に持っている人ほど不要な交換を勧めてしまう状態だったため、
  「要求スペックを100%満たす最高性能GPUを選ぶ診断」から
  **「実際にお金を払って交換する価値があるかを判断する診断」**へ変更する。

- **変更ファイル**:
  - `upgrade/upgrade-engine.js`（GPU判定ロジック本体・買い替え判定）
  - `upgrade/upgrade-diagnose.js`（予算オーバー参考候補の表示）
  - `upgrade/style.css`（同上のスタイル `.u-part__over`）
  - `upgrade/test-upgrade-engine.js`（ケースA〜E等のテスト追加 45→64件）

- **変更内容**:
  1. **目標fpsを絶対条件にしない**
     `COMFORT_BANDS`（ideal 100% / recommended 70% / comfortable 55%）を新設。
     144fps指定は「144Hzモニターを活かしたい希望」として扱い、
     重量級ゲームでの常時144fps維持を必須要件にしない。
     目標の70%以上に達していれば `keep`（現状維持）を返す。
  2. **重量級ゲームの係数を緩和** `USAGE_WEIGHT.heavy` 1.25 → 1.12。
     RT/PT指定欄が無い以上、パストレ最高設定という最悪条件を仮定しない。
     高〜最高設定＋アップスケーリング利用を基準にした。
  3. **候補選定を全面刷新** `rankGpuCandidates()` を新設。
     旧: 「要求性能を満たす中でいちばん安いもの」を機械的に選択。
     新: 性能向上率・予算・費用対効果・目標到達度を総合評価してスコア順に並べる。
     並び順は ①予算内 ②快適水準(55%)到達 ③スコア の3段階。
     目標を超える性能は `usefulRatio` で頭打ちにするため、
     **最上位GPUは価格の分だけ自動的に不利**になる（製品名は一切見ていない）。
  4. **性能向上率のしきい値** `GAIN`（pointless 1.15 / small 1.30 / worth 1.50）。
     15%未満の伸びは候補にすら入れない（RX 9070 → RX 9070 XT 等を防ぐ）。
     15〜30%は `consider`（効果小）止まりにする。
  5. **費用対効果** `COST_PER_GAIN`（good 2600 / fair 5200 円/1%）。
     「1%伸ばすのにいくら払うか」で評価し、悪ければ `upgrade` にせず
     `consider`（費用対効果は低め）に落とす。
  6. **予算を強い制約に** 予算内に候補が無い場合は
     **無理に勧めず `keep` を返す**（旧実装は予算フィルタが空振りすると
     そのまま予算外GPUを返すバグがあった）。
     参考として最安候補を `referenceId` で返し、UI側は
     「予算オーバー（参考）」枠に分離して表示（購入ボタンは出さない）。
  7. **到達不能な目標**（4K/240fps/重量級 等）は `recommended`(70%) に
     どの候補も届かないため `consider`＋目標見直し提案を返す。
  8. **買い替え判定** 「4点以上replace」の条件から `cpuWeak` を外した。
     GPU推奨の適正化で交換費用が下がり、金額だけでは
     「実質組み直し」の状況を捕まえられなくなったため。
  9. **GPUデータの欠落を補完** `RTX 4090` / `RTX 4070 Ti` / `RTX 3090 Ti` が
     `GPU_TIERS`・`GPU_POWER` に無く unknown 判定になっていたので追加
     （現在所有GPUとしてのみ。販売終了品なので購入候補リストには入れない）。

- **影響範囲**:
  - テスト 64件すべて成功（既存45件は無改変で通過）。
  - 全2304通り（GPU16 × 解像度3 × fps4 × 用途3 × 予算4）を総当たりで検証し、
    例外0件 / 予算超過の「おすすめ」0件 / 性能が下がる提案0件。
  - 期待結果（ケースA〜E）:
    - A: RX 9070 / WQHD144 / 重量級 / 20万 → **現状維持**（RTX 5090は出ない）
    - B: RTX 3060 / 同条件 → RX 9070 XT（13.5万・予算内）
    - C: GTX 1660 SUPER / WQHD144 / 12万 → RX 9070（11万・明確に交換推奨）
    - D: RTX 4090 / WQHD144 → 現状維持
    - E: RTX 3060 / 4K144 / 予算なし → RTX 5090（ハイエンドも候補になり得る）
  - CPU・メモリ・電源・ストレージ判定は未変更。
    GPU交換時の電源容量判定は `recommendId` 経由なので従来どおり動作。
  - アフィリエイト処理・UI構造・スマホ表示は変更なし
    （追加した `.u-part__over` は既存トークンのみ使用）。

- **未対応・次にやること**:
  - `PRICE_HINT` は手動更新の固定値（日本国内新品実売の中央値寄り）。
    相場変動時は要見直し。外部API連携は未導入。
  - RT/PT・アップスケーリングの利用有無を入力項目にすれば、
    要求性能の推定精度をさらに上げられる。
  - 中古GPU・型落ち品（RTX 4070 SUPER 等）は購入候補に入れていない。

- **別AIへの引き継ぎ注意点**:
  - **特定のGPU名をハードコードで除外してはいけない。**
    RTX 5090が選ばれなくなったのは、費用対効果と
    「目標超過分を価値として数えない」評価の結果であり、
    今後 RTX 6090 等が追加されても同じロジックで自然に処理される。
  - `GPU_CANDIDATES` はおすすめ順ではなく「現行の購入候補一覧」。
    新GPUは `GPU_TIERS` / `GPU_POWER` / `PRICE_HINT` / `GPU_CANDIDATES`
    の4箇所に追加すればロジック変更なしで機能する。
  - `COMFORT_BANDS` / `GAIN` / `COST_PER_GAIN` が判定の要。
    ここを緩めると「過剰推奨」が再発するので、変更時はテスト必須。

---

## 2026-08-19 — アップグレード診断にオートコンプリート・判定情報を追加＋SEO記事3本

- **修正目的**:
  1. GPU/CPUの型番入力を初心者でも使えるようにする（オートコンプリート）
  2. 診断の「確からしさ」と「あと何を調べればよいか」を伝える（判定情報）
  3. 型番検索からの流入を診断へつなげる（SEO記事）

- **変更ファイル**:
  - 新規: `upgrade/upgrade-autocomplete.js`（オートコンプリート）、
    `upgrade/articles-data.js`（記事データ）、
    記事3ページ `upgrade/{rtx3060,ryzen5-5600x,bto-gpu}/index.html`（生成物）
  - 変更: `shared/affiliate/affiliate-master.json`（CPU16件追加）、
    `upgrade/upgrade-engine.js`（tier追加・誤マッチ修正・判定情報）、
    `upgrade/upgrade-diagnose.js`（判定情報の描画）、
    `upgrade/generate-pages.js`（記事対応・Article schema）、
    `upgrade/style.css`、`upgrade/index.html`、`upgrade/sitemap.xml`、
    `upgrade/test-upgrade-engine.js`（29→45件）

- **★調査で見つかった既存の不具合と修正**:
  - **「Ryzen 5 5600X」が「Ryzen 5 5600」として判定されていた。**
    `resolveKey()` の部分一致がCPUのサフィックス（X / X3D / K / F / G）を
    弾いておらず、別CPUを同一視していた。X3Dは通常版より大幅に速いため
    判定結果が変わる。GPU側（Ti / XT）は元から弾いていた。
    → サフィックス判定に CPU 分を追加。登録済み全112型番が
    自分自身に解決できることをテストで担保。
  - **サイトの入力例が「例：Ryzen 5 5600X」なのに、その型番が商品マスターに無かった。**
    → 5600X / 5600X3D / 12600K / 12700F / 13600K / 13700K など
    人気型番16件を追加（CPU 29→45件）。status は `search-only`
    （誤った直リンクより検索フォールバックの方が安全）。既存133商品は無変更。
  - **未登録の型番を入力すると「アップグレードは不要」と表示されていた。**
    メモリ/ストレージ/電源だけが keep になり、GPU/CPUが不明でも
    「問題なし」と読めてしまう状態だった（`insufficient` は unknown 3件以上が条件で、
    このケースは2件のため素通りしていた）。
    → GPUとCPUの両方が不明なら、他が keep でも `insufficient` を返すよう修正。
    判定情報も、GPUが不明なら「簡易診断」以下に制限。

- **変更内容**:
  - **オートコンプリート**: 候補は `shared/affiliate/affiliate-master.json` から生成。
    新しい一覧を持たない（二重管理を作らない）。
    正規化は `affiliate.js` / `upgrade-engine.js` と同じ規則にそろえてあるため、
    `RTX3060` / `rtx 3060` / `3060` / 全角 いずれも一致する。
    ARIA combobox（↑↓ / Enter / Escape / hover）。最大8件でスクロール。
    **候補から選ぶのは任意**で、一覧に無い型番も自由に入力できる。
    選択したときだけ正式名称へ置き換えて表記ゆれを減らす。
  - **判定情報**: 4段階（情報不足 / 簡易診断 / 標準診断 / 詳細診断）。
    **「精度◯%」のような数値は出さない**（統計的な正確さを算出していないため）。
    重み付けは実際に判定へ効く度合いに合わせた（GPU=3、CPU/電源=2、他=1）。
    「あと何が分かると良いか」を理由つきで上位3件表示する。
    既存の `insufficient` 判定を壊さず、そちらを優先する。
  - **SEO記事3本**: 既存サイトとの重複を確認して選定。
    GPU GUIDEは「GPU単体の性能比較」で、「今持っている人が交換すべきか」
    という切り口は無いため重複しない。
    電源W数の記事は `/upgrade/psu/` と重複するため作らず、内部リンクで強化。
    **実測データが無いため、性能の数値は書いていない**
    （「FPSが2倍」等は不可）。記事の結論は診断エンジンの判定と一致させてある
    （例: RTX 3060 + フルHD/60fps はエンジンでも `keep`＝現状維持でOK）。
    購入導線は既存 `shared/affiliate/` のみを使用。

- **影響範囲**:
  - HTMLの `name` 属性・option・診断ロジックの入出力・affiliate処理・
    共通ナビ・canonical・既存sitemapのURLは変更していない。
  - 商品マスターは**追加のみ**（既存133商品はバイト単位で無変更を確認）。
    CRLFを保って書き戻したため、差分は追加380行・削除2行（_metaのみ）。
  - `resolveKey` の変更は全112型番の自己解決テストで回帰なしを確認。

- **テスト内容と結果**:
  - 診断エンジン **45件すべて成功**（29件→16件追加）
  - オートコンプリート: 指定された12ケース（RTX 3060 / RTX3060 / 3060 /
    Ryzen 5 5600X / 5600X / 存在しないGPU / 自由入力 ほか）すべて成功。
    **候補に出る全GPU/CPU（112件）が診断エンジンで解決できることを担保**
  - 診断UI 20項目すべて成功（判定情報の表示・%非表示・XSSエスケープ）
  - 内部リンク609件を検査 → 今回追加分の切れ0件
  - sitemap 11URL すべて実ファイルが存在
  - レスポンシブ: 320〜1440pxで候補リストが入力欄幅に追従しはみ出さないことを確認。
    タップ領域44px以上、入力欄16px（iOS自動ズーム回避）、最大高さ296px＋スクロール。

- **未対応・次にやること**:
  - `/upgrade/` 専用OGP画像は未作成（親共通を暫定流用中）。
  - 記事は今回3本のみ。RTX 4060 / メモリ16→32GB / GALLERIA個別モデルなどは
    `articles-data.js` に追加すれば増やせる。
  - 既存の `pc-builds-hub/posts.json` が参照する `images/Test1.jpg` が
    存在しない（**今回の変更とは無関係の既存問題**）。

- **別AIへの引き継ぎ注意点**:
  - ⚠️ オートコンプリートの候補は**商品マスターが唯一の情報源**。
    GPU/CPUを追加するときは `affiliate-master.json` に足す。
    別ファイルに一覧を作らないこと。
  - ⚠️ **候補の正規化規則は3ファイルでそろえる必要がある**
    （`affiliate.js` / `upgrade-engine.js` / `upgrade-autocomplete.js`）。
    ここがズレると「候補に出たのに診断で認識されない」が起きる。
    テストで全件の解決を確認しているので、変更したら必ず実行すること。
  - ⚠️ 判定情報に**「精度◯%」のような数値を足さない**。
    入力量から統計的な正確さは出せないため、根拠のない数字になる。
  - ⚠️ 記事に**実測していない性能数値を書かない**。
    シッポPCはベンチマークを持っていない。記事の結論は診断エンジンの
    判定と一致させること（食い違うと信用を失う）。
  - 記事の追加は `upgrade/articles-data.js` に1件足して
    `node upgrade/generate-pages.js` を実行する。生成物は直接編集しない。

---

## 2026-08-19 — アップグレード診断フォームの入力欄の縦位置を整列（CSSのみ）

- **修正目的**: 同じ行に並ぶ input / select の縦位置がそろっておらず、
  フォームが崩れて見えていた。補足文の有無・行数に関係なくそろえる。

- **変更ファイル**: `upgrade/style.css` のみ（**HTMLは無変更**）

- **原因**:
  - `.u-field` が `display: block` で、高さが内容依存だった。
  - 補足文（`.u-field__hint`）はラベル内にあるため、補足がある項目は
    ラベル部が約23.6px高くなり、その分 input の開始位置が下がっていた。
  - grid は `.u-field` の外枠を同じ高さに伸ばすが、input はラベル直後に
    置かれるため、開始位置のズレがそのまま残っていた。
  - 補足文が2行に折り返すとズレはさらに拡大する（＝固定値での補正は不可）。

- **変更内容**:
  - `.u-field` を `display: flex; flex-direction: column;` にする。
  - `.u-field > .u-input, .u-field > .u-select` に `margin-top: auto` を付け、
    入力欄を項目の下端へ寄せる。grid の stretch で行内の高さがそろうため、
    **補足の行数に関わらず入力欄の上端が一致する**。
  - `@media (max-width: 520px)` で `margin-top` を 0 に戻す。
    1列表示では隣に並ぶ相手がいないため、auto を残すと余白として見えるため。
  - **固定height / min-height / transform / position でのずらしは使っていない**
    （内容が変わっても崩れないようにするため）。

- **影響範囲**:
  - HTMLを触っていないため、`name` 属性・option・診断ロジック・
    リセット処理・affiliate処理・URL・SEO・構造化データはすべて無影響。
  - JSはフォームを `form.elements[name]` でしか参照しておらず、
    クラス名や入れ子構造に依存していないことを確認済み。

- **テスト内容と結果**:
  - 320/375/390/430/768/1024/1280/1440px で input 上端位置を計算 →
    **全幅でズレ 0.0px**。スマホ（320〜430px）は1列で自然な縦並び。
  - 将来の変更に対する耐性を5パターンで確認（補足2行に折返し／全項目に補足追加／
    ラベル2行／補足を全削除）→ **いずれもズレ0px**。
  - 診断エンジン29件・診断UI16項目 → すべて成功（修正前と同じ）。

- **未対応・次にやること**: なし（レイアウトのみの修正）。

- **別AIへの引き継ぎ注意点**:
  - 入力欄の整列は `margin-top: auto` に依存している。
    `.u-field` の `display: flex` を戻すと再びズレるので注意。
  - 520pxの閾値は `.u-grid-2` の `minmax(220px, 1fr)` と `gap: 14px` から
    逆算した値。カラム幅やgapを変えるならこの閾値も見直すこと。

---

## 2026-08-19 — PCアップグレード診断サイト（/upgrade/）を新設＋サイト全体のサービスナビを共通化

- **修正目的**:
  - 「今のPCが重い」ユーザーが、買い替える前にアップグレードで解決できるかを
    自分で判断できるサイトを新設する（相談・アフィリエイト・SEOの導線を兼ねる）。
  - サイトが6つに増え、各ページに関連サイトのボタンが並び始めていたため、
    サービス間の移動導線を1か所に集約して整理する。

- **変更ファイル**:
  - 新規（サイト本体）: `upgrade/index.html`（トップ＋診断）、
    `upgrade/style.css`、`upgrade/upgrade-engine.js`（判定ロジック）、
    `upgrade/upgrade-diagnose.js`（診断UI）、`upgrade/upgrade-products.js`（購入導線）
  - 新規（生成・テスト）: `upgrade/generate-pages.js`、`upgrade/test-upgrade-engine.js`
  - 新規（生成物7ページ）: `upgrade/{gpu,cpu,memory,ssd,psu,cooler,vs-new-pc}/index.html`
  - 新規（SEO）: `upgrade/sitemap.xml`
  - 新規（共通ナビ）: `shared/nav/sippo-nav.js`、`shared/nav/sippo-nav.css`
  - 変更: `index.html`（アップグレード導線カード＋フッター＋共通ナビ）、`style.css`（ナビの配置調整）、
    `gpu-guide/index.html`、`pc-build-check/index.html`、`game-pc-guide/index.html`、
    `pc-builds-hub/index.html`、`pc-consult/index.html`（各ヘッダーに共通ナビ）、
    `sitemap.xml`（upgrade のサイトマップを追加）

- **変更内容**:
  - **診断エンジン**: GPU/CPU/メモリ/ストレージ/電源を個別に判定し、総合判断を出す。
    設計上いちばん重視したのは「勧めすぎないこと」。
    - 性能が足りていれば `keep`（現状維持でOK）を返す
    - 交換候補は「必要性能を満たす中でいちばん控えめなもの」を選ぶ
    - 交換4点以上＋CPU不安、または合計20万円超なら `replace`（買い替え推奨）
    - 入力が3項目以上不明なら `insufficient`（判定しない）を返す。
      **未入力を「問題なし」と読ませないため**、交換不要より優先して返す
    - GPU交換時は電源容量を必ず判定し、不明なら「要確認」を出す（事故防止）
  - **購入導線**: すべて既存の `shared/affiliate/` を使用。独自のリンク生成は作っていない。
    エンジンが提案しうる商品IDが全件マスターに存在することをテストで担保。
  - **共通サービスナビ**: サービス定義を `sippo-nav.js` の `SERVICES` 1か所に集約。
    「サービス名」ではなく「やりたいこと」を主見出しにし、現在地は
    リンクにせず「表示中」と表示する。サイト追加時はここに1件足すだけ。
  - **既存ヘッダーの整理**: 各サイトの「Sippoに相談」単独ボタンを共通ナビに置換。
    GAME PC GUIDE はヘッダーに並んでいた外部リンク2本（GPU比較／PC診断）も
    共通ナビに集約した。

- **影響範囲**:
  - 既存6サイトの変更は **合計67行の追加のみ**（削除は共通ナビへ置換した分だけ）。
    URL・canonical・OGP・sitemapの既存分・Supabase連携・affiliate処理は一切変更していない。
  - `pc-builds-hub` は `data-auth-ui` を含む認証UIに触れていない
    （`auth.js` が参照するのは `[data-auth-ui]` と `[data-submit-cta]` のみで、どちらも無傷）。
  - 共通ナビはJSで描画する「上乗せ」の導線。JSが動かなくても各ページの
    フッターに静的リンクが残るため、移動できなくなることはない。

- **テスト内容と結果**:
  - `node upgrade/test-upgrade-engine.js` … **29件すべて成功**
    （交換不要の判定・押し売り防止・未入力の非断定・買い替え判定・電源の安全判定・
    型番の取り違え防止・商品マスターとの整合・異常入力）
  - 診断UIをDOMスタブで実行し、判定別の描画・購入ボタン・XSSエスケープを確認
  - 共通ナビを5パターン（各サイト＋自動判定）で描画確認
  - 内部リンク491件を検査 → 今回追加分のリンク切れ **0件**
  - sitemapのXML妥当性と、全URLに実ファイルが存在することを確認
  - レスポンシブ: 320/375/390/430/768/1440px でコンテンツ幅を計算し、
    全グリッドが収まることを確認。入力欄16px（iOS自動ズーム回避）、
    タップ領域44px以上、safe-area対応、テーブルは枠内スクロール。

- **未対応・次にやること**:
  - **`/upgrade/` 専用のOGP画像が未作成**。現在は親共通 `assets/ogp.png` を暫定流用中。
  - アップグレード事例（Before→After の実測FPS）ページは**未作成**。
    実測データが無い状態で数値を書くと嘘になるため、意図的に作っていない。
    実際に交換した事例が集まってから `generate-pages.js` に追加する想定。
  - 既存の `pc-builds-hub/posts.json` が参照する `images/Test1.jpg` が存在しない
    （**今回の変更とは無関係の既存問題**。サンプル投稿データ由来）。

- **別AIへの引き継ぎ注意点**:
  - ⚠️ `upgrade/{gpu,cpu,...}/index.html` は **生成物**。直接編集しないこと。
    内容を変えるときは `upgrade/generate-pages.js` の `PAGES` を編集して
    `node upgrade/generate-pages.js` を再実行する。
  - ⚠️ 診断結果は**URLを変更しない**（ページ内描画のみ）。
    過去にクエリURLをsitemapへ載せて未登録になった経緯があるため、
    `?gpu=...` のような結果URLを作ってsitemapに載せないこと。
  - ⚠️ 診断エンジンの「勧めすぎない」ルール（`enoughTier` / 最も控えめな候補を選ぶ /
    `insufficient` を優先）は**このサイトの信頼性の核**。
    交換提案を増やす方向の変更をするときは `test-upgrade-engine.js` が
    落ちないことを必ず確認すること。
  - サービスを追加するときは `shared/nav/sippo-nav.js` の `SERVICES` に1件足すだけで
    全サイトのナビに反映される。各ページを手で直さないこと。

---

## 2026-08-18 — 旧データのコピーに残っていた売り切れ楽天リンクを一掃（GPU GUIDE / PC BUILD CHECK）

- **修正目的**: GPU GUIDE の RX 9070 で、楽天リンクが売り切れページのままという指摘を受けた。調べたところ、**先の修正は `shared/affiliate/affiliate-master.json` の `products` しか直しておらず、旧データのコピーに同じ死んだURLが残っていた**。リポジトリ全体を総点検して一掃する。
- **前回の見落とし（反省点）**: 「商品マスターは `shared/affiliate/` の1ファイル」という前提で作業していたが、実際には**同じURLが5ファイルに散在**していた。前回の診断スクリプトも `shared` の `products` しか見ておらず、旧コピーは対象外だった。
  - `shared/affiliate/affiliate-master.json` の **`legacy.gpus`**（`products` とは別系統のデータ）
  - `gpu-guide/affiliate-master.json`（GPU GUIDE 専用の旧コピー）
  - `gpu-guide/affiliate-links.js`（さらに古い直書きの定義）
  - `pc-build-check/script.js`（構成診断用に直書きされた定義）
- **変更ファイル**:
  - 修正: `shared/affiliate/affiliate-master.json`（`legacy.gpus` の3件）
  - 修正: `gpu-guide/affiliate-master.json`（3件）
  - 修正: `gpu-guide/affiliate-links.js`（3件）
  - 修正: `pc-build-check/script.js`（**新たに5件**）
- **変更内容**:
  - **リポジトリ全体を総点検**した。`.js` / `.json` / `.html` を走査して短縮URL（`a.r10.to` / `amzn.to` / `yahoo.jp` 等）を **94件** 抽出し、全件に実アクセスして本文まで確認した。
  - その結果、**PC BUILD CHECK 側に未修正の売り切れが4件**見つかった（前回まで一度も点検していなかったファイル）:

    | 対象 | URL | 状態 |
    |---|---|---|
    | RTX 5090 | `a.r10.to/hYATKB` | 販売期間外 |
    | RTX 5070 Ti | `a.r10.to/hgOCmU` | 取扱いがありません |
    | RX 9070 | `a.r10.to/hkxoJc` | 取扱いがありません |
    | RTX 4060 Ti | `a.r10.to/hPZffm` | **HTTP 404** |

  - 併せて、GPU GUIDE 側の旧コピー3ファイルに残っていた RX 9070 / RX 7700 XT / RX 7900 XTX の死んだURLも除去した（`pc-build-check` の RTX 4080 を含め計10か所）。
  - **URLを別商品に差し替えることはしていない**。誤リンクを作らないため、値を空にして「その商品の楽天直リンクは無い」状態にした。`pc-build-check/script.js` は `rakuten` キー自体を省略する書き方が既存パターン（例: RTX 4070）だったので、それに合わせて行ごと削除した。
  - 復活時に戻せるよう、JSON側は `rakutenRetiredUrl` に退避、JS側はコメントに旧URLを残した。
  - なお **RTX 5090 / RTX 5070 Ti / RTX 4060 Ti は `shared` 側では別の生きたURLが登録済み**で、そちらは正常だった（`pc-build-check` の旧コピーだけが古かった）。
- **影響範囲**:
  - **実際にユーザーが見る画面は `SippoAffiliate`（shared）経由**であることをコードで確認した。`gpu-guide/script.js` の `renderPurchaseSearchLinksFromMaster()` や `renderPurchaseSearchLinks()` は**どこからも呼ばれていない死んだコード**で、GPU詳細ページは `renderAffiliateButtonsByName()` を使っている。
  - ただし旧コピーは `gpu.html` 等から読み込まれたままなので、将来の参照ミスや再利用で復活する危険があった。今回除去したことでその危険も消えた。
  - 該当4GPU（RX 9070 / RTX 4080 / RX 7700 XT / RX 7900 XTX）は楽天ボタンが「楽天市場で探す」＝アフィリエイトID付きの商品名検索になり、行き止まりが解消。
  - 既存テスト96項目（フォールバック51＋linkType45）は全PASS。
  - 修正後にリポジトリ全体を再スキャンし、**生きているリンク欄に死んだURLは0件**。残る検出はすべて `retiredUrl` / `rakutenRetiredUrl`（意図的な退避）とコメント内の記録のみ。
- **未対応・次にやること**:
  - **旧データのコピー4系統を整理する**のが本筋。現状 `shared` と重複しており、二重管理で今回のような取りこぼしが起きる。`gpu-guide/affiliate-links.js` / `gpu-guide/affiliate-master.json` / `pc-build-check/script.js` の直書き定義と `legacy.gpus` は、参照元が無いことを確認したうえで削除を検討する（今回は影響範囲が広いため未実施）。
  - 診断スクリプトは現状 `shared` の `products` のみが対象。旧コピーも見るように広げるか、旧コピー自体を無くすかは上記の整理とセットで判断する。
- **別AIへの引き継ぎ注意点**:
  - **「マスターは1ファイル」と思い込まないこと**。アフィリエイトURLを直すときは必ず `grep -rn "<短縮URLのID>" --include=*.js --include=*.json --include=*.html .` でリポジトリ全体を確認する。今回の見落としの原因はこれ。
  - **`pc-build-check/script.js` と `gpu-guide/affiliate-links.js` にもURLが直書きされている**。`shared` を直しただけでは終わらない。
  - `retiredUrl` / `rakutenRetiredUrl` は復活用の控えなので消さない。総点検スクリプトを書くときはこれらを「生きたリンク」と誤検出しないよう除外すること。

---

## 2026-08-18 — 短縮URLの遷移先を実測して linkType を追加し、ボタン文言を実態に統一

- **修正目的**: `amzn.to` / `a.r10.to` / `yahoo.jp` の短縮URLは、見ただけでは「商品ページ行き」なのか「検索結果行き」なのか分からない。実際に調べたところ **Amazon 25件・Yahoo 20件はすべて検索結果ページ**だったのに、ボタンには「Amazonで価格を見る」と表示されており、**実態と文言が食い違っていた**。全件の遷移先を実測して `linkType` に記録し、文言を実態に合わせる。
- **変更ファイル**:
  - 修正: `shared/affiliate/affiliate.js`（共通判定 `isExactLink()` を追加し、3ショップの `isExact` を集約）
  - 修正: `shared/affiliate/affiliate-master.json`（直リンク62件に `linkType` を付与。**既存URLは1件も変更なし**）
  - 修正: `scripts/check-affiliate-links.js`（`linkType` が実態とズレていないかを検査）
  - 修正: `shared/affiliate/README.md`（`linkType` の説明）
- **変更内容**:
  - **全62件の短縮URLを実際に開いて遷移先を実測**し、`linkType` を付与した。結果は次のとおりで、**判別不能なものは0件**だった:

    | ショップ | 件数 | 実測結果 |
    |---|---|---|
    | Amazon | 25件 | **すべて `search`**（`/s?k=...` の検索結果） |
    | Yahoo | 20件 | **すべて `search`**（`/search/...` の検索結果） |
    | 楽天 | 17件 | **すべて `exact`**（商品ページ / 商品価格ナビ） |

  - **ボタン文言を統一**。`exact` →「〇〇で価格を見る」、`search` →「〇〇で探す」。これにより Amazon・Yahoo の45件が正しく「探す」表記になり、**「価格を見る」と言って検索結果を開く**状態が解消された。
  - **判定を `isExactLink()` に共通化**した。従来は Amazon / 楽天 / Yahoo でバラバラの式が書かれており、特に **Yahoo は無条件 `isExact: true`** というハードコードだった（今回の食い違いの主因）。現在は全ショップがこの1関数を通る。
  - **`isExactLink()` が `true` を返す条件**（全部満たすときだけ）:
    1. 売り切れ等でフォールバックしていない
    2. 実際に使う直リンクが存在する（マスターのURL、またはAmazonのASIN）
    3. その遷移先が商品ページ（`linkType === 'exact'`）
  - **未設定・不明な値は `search` に倒す**（ご指示どおり安全側）。「価格を見る」と言って検索結果を開く方がユーザーを裏切るため。大文字 `EXACT` も正しく認識する。
  - **既存リンクURLは一切変更していない**。`linkType` は文言の出し分けにのみ使い、遷移先はそのまま。HEAD と全商品を突き合わせ、URL・`asin`・`keyword`・`status`・`retiredUrl` の変更が**0件**であることを機械的に検証済み。
  - **診断スクリプトに `linkType` 検査を追加**。スキャン時に実際の着地点を分類し、マスターの `linkType` と食い違っていれば「要確認 / linkType 不一致（マスター: exact / 実際: search）」と報告する。CSVにも `link_type` / `actual_link_type` 列を追加。リンクを貼り替えて種別が変わったときに気づける。
- **影響範囲**:
  - **新規テスト45項目すべてPASS**（`exact`/`search` の文言・未設定と不正値の安全側倒し・大文字・ASIN・フォールバック時の無視・注記テキスト・GA4属性維持・実データ整合）。
  - 既存のフォールバックテスト51項目も全PASS（**合計96項目**）。1件だけNGが出たが、これは「`linkType` 未設定なら `isExact=true`」という**旧仕様を前提にした古いアサーション**だったため、新仕様に合わせて修正した（コード側の不具合ではない）。
  - 実データ133商品で生成リンク286件・二重エンコード0件・空リンク0件を維持。`linkType` と `isExact` とボタン文言が**全件整合**していることを確認。
  - 修正後に全62件を再スキャンし、**`linkType` 不一致0件**を確認（61件正常 / 要確認1件）。要確認の1件は Yahoo の一時的な HTTP 500 で、再試行3回とも 200 で正常・遷移先も記録どおりだった（対応不要）。
  - GA4 の `affiliate_click` 計測・`rel="nofollow sponsored"` は変更なし。
- **未対応・次にやること**:
  - Amazon 25件・Yahoo 20件は現在「検索結果ページ」への短縮リンクのまま。**文言は実態に合ったので誤解は解消**したが、収益性を上げたいなら商品ページの直リンクに貼り替える手もある。その場合は `linkType` を `exact` に直すこと（貼り替えないなら現状のままで問題なし）。
- **別AIへの引き継ぎ注意点**:
  - **`isExact` を各ショップで個別に計算しない**。必ず `isExactLink()` を通すこと。以前 Yahoo だけ無条件 `true` にしていたのが文言食い違いの原因だった。
  - **`linkType` 未設定を `exact` 扱いにしない**。安全側は `search`。ここを反転すると「価格を見る」と表示して検索結果を開く事故が再発する。
  - **リンクを貼り替えたら `linkType` も必ず見直す**。診断スクリプトが不一致を検出するので、定期実行していれば気づける。

---

## 2026-08-18 — 楽天の売り切れ直リンク4件を検索フォールバックへ切替＋診断スクリプトの本文判定を追加

- **修正目的**: 楽天の直リンク先が「現在こちらの商品は取扱いがありません」になっている商品が実際に見つかった（RX 9070）。同時に、前回追加した診断スクリプトが**この状態を検知できていなかった**ことが判明したため、検知ロジックを強化する。
- **変更ファイル**:
  - 修正: `scripts/check-affiliate-links.js`（本文パターン判定 `SOLD_OUT_PATTERNS` / `findSoldOutMark()` を追加）
  - 修正: `shared/affiliate/affiliate-master.json`（楽天の売り切れ直リンク4件を `sold-out` 化）
  - 修正: `shared/affiliate/README.md`（本文判定の説明・売り切れ時の直し方）
- **変更内容**:
  - **【診断スクリプトの欠陥修正】HTTPステータスだけでは売り切れを検知できなかった**。楽天の「商品価格ナビ」は商品の取扱いが終わっても **HTTP 200 を返す**（本文に「現在こちらの商品は取扱いがありません」と出るだけ）。前回の実装は 404/410 しか見ておらず、この状態を**すべて「正常」と誤判定していた**。本文も読んで売り切れ表示を検出するようにした。
  - パターンは `SOLD_OUT_PATTERNS` にショップ別で定義（楽天「取扱いがありません」「販売期間外」等 / Amazon「現在在庫切れです」等 / Yahoo）。新しい表示を見つけたらここに追記する。
  - 誤検知を避けるため、**本文一致でも「リンク切れ」ではなく「要確認」**に留める方針は維持（自動書き換えもしない）。
  - あわせて、商品ページのつもりが検索結果ページに着地しているリンクを `（検索結果ページに着地）` と備考に出すようにした。
  - **実際に見つかった売り切れ4件を修正**（すべて楽天。ブラウザおよび本文で個別に確認済み）:

    | product_id | 商品名 | 本文表示 |
    |---|---|---|
    | `rx9070` | Radeon RX 9070 | 現在こちらの商品は取扱いがありません |
    | `rtx4080` | GeForce RTX 4080 | 販売期間外 |
    | `rx7700xt` | Radeon RX 7700 XT | 現在こちらの商品は取扱いがありません |
    | `rx7900xtx` | Radeon RX 7900 XTX | 現在こちらの商品は取扱いがありません |

  - 直し方は**直リンクを消さず `retiredUrl` に退避**し、`url` を空＋`status: "sold-out"`（ショップ単位）。復活したら戻せる。Amazon / Yahoo 側は無傷のまま。
  - なお `rx7700xt` と `rx7900xtx` の楽天リンクは**どちらも同じ商品ページ**（`ca23cede...`）を指していた。登録時のコピペミスと思われ、片方は元々別GPUへの誤リンクだった。今回どちらも検索フォールバックになったため誤リンクも解消。
- **影響範囲**:
  - 該当4商品の楽天ボタンが「楽天市場で**探す**」（商品名での検索）に変わり、行き止まりが解消。アフィリエイトIDは検索URLにも付くので**収益機会は維持**。
  - 例: RX 9070 の楽天フォールバック先を実測 → HTTP 200 / **441件ヒット** / `scid=af_pc_etc` 付与を確認。
  - 修正後に**全3ショップの直リンク62件を再スキャン**し、楽天17件・Amazon25件・Yahoo20件すべて `正常`、`要確認` 0件・`リンク切れ` 0件を確認。
  - 既存テスト51項目は引き続き全PASS。全133商品でリンク286件・二重エンコード0件・空リンク0件も維持。
- **未対応・次にやること**:
  - **Amazonの `amzn.to` 25件はほぼすべて「検索結果ページ」への短縮リンク**だった（商品ページではない）。切れる心配は無い代わりに、ボタン文言が「Amazonで価格を見る」なのに実際は検索結果が開く。文言を実態に合わせるか、商品ページの直リンクに貼り替えるかは要判断（今回は未変更）。
  - Yahoo 20件も同様に検索結果ページ着地。
- **別AIへの引き継ぎ注意点**:
  - **楽天・Amazonの「売り切れ」はHTTP 200で返る**。ステータスコードだけの死活監視は無意味なので、`SOLD_OUT_PATTERNS` による本文判定を消さないこと。
  - **`retiredUrl` は消さない**。復活時に戻すための控え（コードからは参照していない）。
  - 本文パターンを増やすときは**具体的な文言**にすること。「在庫」「終了」のような短い語で部分一致させると、正常な商品ページのレビュー文等に当たって誤検知する。

---

## 2026-08-18 — アフィリエイト リンク切れ・販売終了フォールバックと、リンク切れ診断スクリプト

- **修正目的**: 商品の直リンク先（`amzn.to` / `a.r10.to` 等）が売り切れ・掲載終了・無効になると、ユーザーが「商品が見つかりません」で行き止まりになる。直リンクが使えない場合に**同じ商品の検索結果へ自動で逃がす**仕組みを入れ、機会損失をなくす。あわせて、既存の直リンクが今も生きているかを後から点検できる診断スクリプトを用意する。
- **変更ファイル**:
  - 修正: `shared/affiliate/affiliate.js`（ステータス解決レイヤーを追加し、3ショップのURL生成と `getAffiliateLinks()` を対応）
  - 修正: `shared/affiliate/affiliate-master.json`（`_meta.statusValues` の説明を更新。**商品133件のデータは一切変更なし**）
  - 修正: `shared/affiliate/README.md`（`status` 一覧・ショップ単位status・診断スクリプトの使い方）
  - 新規: `scripts/check-affiliate-links.js`（直リンクの死活チェック。依存パッケージなし）
  - 修正: `PROJECT_STATUS.md`（アフィリエイト仕様・運用ルール・課題・進捗表）
- **変更内容**:
  - **「直リンク → 検索リンク → 非表示」の3段階**に整理。判定は `resolveStatus()` / `isHiddenStatus()` / `canUseDirectUrl()` の1か所に集約し、各 `build*Url()` はその方針に従うだけにした。

    | `status` | 動作 |
    |---|---|
    | `active` | 直リンク（`url` / `asin`）を優先。無ければ検索へフォールバック |
    | `search-only` | 直リンクを使わず検索リンクのみ |
    | `sold-out` | 直リンクを捨てて検索リンクへフォールバック |
    | `discontinued` | 直リンクを捨てて検索リンクへフォールバック |
    | `disabled` | 購入ボタンを一切出さない |
    | `preparing` / `paused` | 【旧仕様・互換維持】出さない。新規は `disabled` 推奨 |

  - **既存互換を最優先**した。`status` 未設定は従来どおり `search-only` 扱い、`preparing` / `paused` も従来どおり非表示のまま。現在のマスターは `active` 25件 / `search-only` 108件で、**この2つの挙動は一切変わっていない**（＝既存の表示は無変更）。
  - **`discontinued` だけ意図的に挙動を変更**した。従来は「ボタンを出さない」だったが、指示により「検索へフォールバック」へ。旧世代GPU等でも「後継・中古を探す」導線が残る。該当商品は現在0件のため実表示への影響なし。**完全に隠したい商品は `disabled` を使う**。
  - **ショップ単位の `status` に対応**。`amazon` / `rakuten` / `yahoo` の各ノード内にも `status` を書け、そちらが商品全体より優先される。「Amazonだけ売り切れ、楽天は在庫あり」を表現できる。
  - **フォールバック時のボタン文言を実態に合わせた**。`isExact` を「マスターにURLがあるか」だけでなくステータスも見て決めるようにしたので、フォールバックしたリンクは必ず「〇〇で**探す**（検索結果を開きます）」になる。売り切れ商品に「価格を見る」と出してユーザーを騙さない。
  - **Yahoo!** は短縮アフィリエイトURLの直リンク運用のみでID検索生成をしないため、フォールバック対象ステータスでは非表示にする（誤誘導しない）。
  - **診断スクリプト `scripts/check-affiliate-links.js`** を追加。`node scripts/check-affiliate-links.js` で `product_id` / 商品名 / shop / URL / HTTP状態 / `正常・要確認・リンク切れ` を一覧化する。`--shop` `--limit` `--csv` `--concurrency` `--timeout` に対応。Node 18+ の標準 `fetch` のみで動き、**外部パッケージ不要**（`package.json` 無しの現構成を維持）。
  - **診断は絶対に自動で status を書き換えない**設計にした。Amazon/楽天はBot対策で 403・429 を返すことがあり、HTTPだけでは断定できない。404/410 のみ「リンク切れ」、403/429/5xx/タイムアウト/トップページ着地は「**要確認**」として報告するに留める。**誤判定で正常な収益リンクを止める方が損失が大きい**ため。
- **影響範囲**:
  - GA4 の `affiliate_click` 計測は**完全に維持**（`data-affiliate-*` 属性・`rel="nofollow sponsored"` とも変更なし）。
  - APIもスクレイピングも使わず、GitHub Pages の静的構成のまま。
  - 検証: 新規テスト51項目すべてPASS。`active`＋直リンク / `search-only` / `sold-out` / `discontinued` / `disabled` / Amazonのみ / 楽天のみ / 両方なし / 日本語キーワード / 半角スペース入り英語キーワード の指定10ケースに加え、旧ステータス互換・ショップ単位status・GA4属性維持・`status`未設定 も確認。
  - 実データ133商品での回帰も実施し、生成リンク286件で **二重エンコード0件 / 空・`#` リンク0件**、既存のAmazon直リンク25件・楽天直リンク21件が**そのまま維持**されていることを確認。
  - 診断スクリプトは実リンクで動作確認済み（`amzn.to` / `a.r10.to` のリダイレクト追跡を含め6件すべて `正常`）。存在しない楽天URLを一時的に注入したテストでは、**実在の21件を誤検知せず**、注入分だけを `リンク切れ`（HTTP 404）として検出できた（テスト後マスターは復元済み）。
- **未対応・次にやること**:
  - 公開後、実際にボタンを押して Amazonアソシエイト / 楽天アフィリエイトの管理画面に**クリックが計上されるか**を一度確認する。
  - 月1回程度 `node scripts/check-affiliate-links.js` を実行し、`リンク切れ` / `要確認` を目視してから `status` を手で更新する運用にする。
  - 診断はGitHub Actions等での自動化も可能だが、Bot対策でCI環境からは403が増える見込みのため、**手元での手動実行を推奨**。
- **別AIへの引き継ぎ注意点**:
  - **ステータス判定を各所にばら撒かない**。`HIDDEN_STATUSES` / `FALLBACK_STATUSES` の2つの表と `resolveStatus()` だけを直せば全ショップに効く構造にしてある。
  - **`preparing` / `paused` を消さない**。現在マスターでは未使用だが、互換のため残している旧ステータス。
  - **`getAffiliateLinks()` で `sold-out` / `discontinued` を早期 return してはいけない**。そこで切るとフォールバックが働かず、修正前の「行き止まり」に逆戻りする。非表示にしてよいのは `disabled` / `preparing` / `paused` だけ。
  - **診断スクリプトに自動修正機能を足さない**。誤判定で正常な収益リンクを止めるリスクの方が高い。判断は人間が行う。
  - 楽天の `pc=` / `m=` のエンコードは1回だけ（前回修正分）。ここも触らないこと。

---

## 2026-08-18 — アフィリエイトID設定と、楽天リンクの二重エンコード修正

- **修正目的**: 取得済みの Amazon アソシエイトID / 楽天アフィリエイトIDを共通設定に登録して収益計測を有効化する。あわせて、楽天の検索フォールバックURLが**二重エンコード**されており、スペースを含む商品名で楽天の検索結果が0件になる不具合を修正する。
- **変更ファイル**:
  - 修正: `shared/affiliate/affiliate-config.js`（Amazon / 楽天のID登録）
  - 修正: `shared/affiliate/affiliate.js`（`buildRakutenUrl()` の二重エンコード修正）
- **変更内容**:
  - **アフィリエイトIDを登録**。`amazon.associateTag` = `sippo79-22`、`rakuten.affiliateId` = `56aa006c.76706573.56aa006d.849ed47b`。どちらもアフィリエイトURLに必ず載る**公開前提の値**なので設定ファイルに置いてよい（PA-APIのSecret / 楽天の accessKey は引き続き置かない）。`rakuten.applicationId` は空のまま（商品検索APIは未使用）。
  - **楽天リンクの二重エンコードを修正**。従来は `encodeURIComponent(keyword)` で組み立て済みの `searchUrl` を、さらに `pc=` / `m=` に渡す際にもう一度 `encodeURIComponent` していたため、半角スペースが `%20` → `%2520` に化けていた。楽天側でデコードすると検索語がリテラルの `GeForce%20RTX%205070` になり、**スペースを含む商品名（＝ほぼ全商品）で検索結果が0件**になっていた。
  - 修正方式: `pc=` / `m=` に渡す値は、**生キーワードから組み立てた `rawSearchUrl` を1回だけ** `encodeURIComponent` する形に変更。アフィリエイトIDが未設定のとき返す「素の検索URL」は従来どおりエンコード済みの `searchUrl`（そのままブラウザで開くURLなので正しい）。
- **影響範囲**:
  - 楽天の**検索フォールバック**リンクのみ挙動が変わる（＝壊れていたものが直る）。商品マスターに個別URL（`a.r10.to` 等）が登録済みの商品は従来どおり素通しで、影響なし。
  - Amazonリンク（ASIN直リンク / 検索フォールバック / `amzn.to` 直リンク）には**一切影響なし**。
  - 検証: 商品マスター133件すべてでリンク生成を実行し、楽天133件・Amazon133件が生成され、**二重エンコード残存 0件**を確認。加えて、スペース入り英語名 / 日本語商品名 / 記号（`&`）入り / 楽天・Amazonの直リンク素通し / `enabled:false` / `keyword:""` / アフィリID未設定時のフォールバック の17項目を個別テストし全てPASS。
- **未対応・次にやること**:
  - Yahoo!ショッピングは引き続き「短縮アフィリエイトURLを商品マスターに直接登録する」運用（IDによる自動生成なし）。
  - 楽天商品検索APIは2026年新仕様で `accessKey`（秘密鍵）必須のため、静的サイトからは使用不可。使う場合は Supabase Edge Functions 等のサーバー側を用意すること。
  - 実際のクリック → 楽天／Amazon管理画面での計上を、公開後に一度実データで確認しておくと安心。
- **別AIへの引き継ぎ注意点**:
  - `pc=` / `m=` に渡すURLを触るときは**エンコード回数に注意**。`base + keyword` の生文字列を1回だけ `encodeURIComponent` するのが正解。「見やすくしよう」と `searchUrl`（エンコード済み）を再利用すると、今回直したバグが再発する。
  - `affiliate-config.js` に置いてよいのは**リンクに載る公開値だけ**。Secret / accessKey は絶対に置かない。

---

## 2026-08-18 — シッポPC全体へ Amazon＋楽天アフィリエイト共通基盤を実装

- **修正目的**: これまで各サイトがバラバラにアフィリエイトURLを持っていた（gpu-guide は独自コピーの `affiliate-master.json`、pc-build-check は `script.js` 内に直書き、game-pc-guide は**存在しないパス**を参照していて全ボタンが「準備中」のまま）。商品追加・リンク差し替えを1か所でできる共通基盤に統合し、GPU GUIDE / GAME PC GUIDE / PC BUILD CHECK / PC Builds Hub に購入導線を通す。将来の「PCアップグレード相談」ページでもそのまま使える土台にする。
- **変更ファイル**:
  - 新規: `shared/affiliate/affiliate-config.js`（アフィリエイトIDの設定＝公開してよい値のみ）
  - 新規: `shared/affiliate/affiliate.js`（本体：リンク生成・商品検索・共通UI・クリック計測）
  - 新規: `shared/affiliate/affiliate-recommend.js`（アップグレード提案）
  - 新規: `shared/affiliate/affiliate.css`（購入ボタンの共通スタイル。明/暗テーマ対応）
  - 新規: `pc-build-check/build-affiliate.js`（構成詳細75ページ用。スペック表から型番を読む）
  - 大幅改修: `shared/affiliate/affiliate-master.json`（商品マスター。GPU中心の旧構造 → 11カテゴリ133商品）
  - 全面書き換え: `game-pc-guide/game-affiliate.js`（壊れたパス参照を修正し共通基盤へ移行）
  - 全面書き換え: `shared/affiliate/README.md`（管理方法・実装方式の根拠・計測仕様）
  - 修正: `gpu-guide/gpu-detail.js` `gpu-guide/gpu.html` `gpu-guide/sw.js`
  - 修正: `pc-build-check/script.js` `pc-build-check/index.html` `pc-build-check/sw.js`
  - 修正: `pc-builds-hub/post.js` `pc-builds-hub/post.html` `pc-builds-hub/index.html`
  - 修正: `pc-consult/index.html`（基盤の読み込みのみ。相談メニューは一切変更なし）
  - 修正: 広告表記の追加 — `index.html` `style.css` / 各サイト `style.css` / 子サイト105ページ
  - 修正: 生成スクリプト `generate-builds.ps1` `game-pc-guide/Generate-StaticGames.ps1`（再生成しても壊れないように追従）
- **変更内容**:
  - **商品マスターを1本化**。`shared/affiliate/affiliate-master.json` の `products` に133商品（GPU 67 / CPU 29 / メモリ・SSD・電源・クーラー・ケース・マザボ・モニター・周辺機器・ゲーミングPC）。**既存のアフィリエイトURL（`amzn.to` / `a.r10.to` / `yahoo.jp`）は1本も失わずに移行**（gpu-guide の旧マスター＋pc-build-check の直書き分をマージ）。旧構造は `legacy` キーに温存。
  - **実行時にAPIを叩かない方式を採用**。Amazon PA-API は「直近30日で3件の適格販売」が利用条件で現時点では使えない。楽天の商品検索APIは2026年の仕様変更で秘密鍵 `accessKey` が必須になり、静的サイトのフロントからは安全に呼べない。よって「アフィリエイトID付きURLをその場で組み立てる」方式にした。**APIキーが無くてもサイトは完全に動く**。
  - Amazonは ①登録済み個別URL → ②ASINから `/dp/{ASIN}/ref=nosim?tag=` → ③キーワード検索 の優先順。楽天は ①登録済み個別URL → ②検索URL（IDがあれば `hb.afl.rakuten.co.jp` でラップ）。
  - **共通UI**: `SippoAffiliate.renderAffiliateButtons(productId, {page, placement})` に商品IDを渡すだけでボタンHTMLが返る。表示できるリンクが無ければ**空文字**を返すので、壊れたボタンや `#` リンクは出ない。
  - **クリック計測**: 既存のGA4（`G-NDQ8GTKGHC`）を再利用し `affiliate_click` イベントを送る。`product_id` / `product_name` / `shop` / `page` / `placement` / `link_url` / `page_path` を記録。`placement` により「どの位置のリンクが押されるか」を分析できる。`gtag` が無くても遷移は妨げない。
  - **誤リンク防止を最優先**。商品名は正規化して照合（`GeForce` `NVIDIA` `ASUS` 等を除去、全角→半角）。`RTX 5070` と `RTX 5070 Ti` を取り違えないよう、一致部分の直後が数字なら不一致扱い。特定できなければ**リンクを出さない**。
  - **価格は一切ハードコードしない**（古い価格が残る事故を防ぐ）。ボタン文言は「価格を見る」「探す」。商品画像もAmazon/楽天のものは使わず、既存画像のまま。
  - **アップグレード提案**（`SippoRecommend`）: 今のGPU → おすすめ → 期待できる改善★ → 購入ボタン。**現役の上位GPU（RTX 4070 / RTX 3080 クラス以上）には提案を出さない**、**候補は最も控えめなものを選ぶ**（RTX 5090 を押し売りしない）。PC Builds Hub の投稿詳細に導入済み。
  - **広告表記**（景表法のステマ規制・Amazonアソシエイト規約）を親サイト＋子サイト105ページのフッターに追加。購入ボタンの直下にも表示。
- **影響範囲**:
  - GPU GUIDE: GPU詳細ページの購入セクションを共通基盤に置換。**63GPU全てで購入リンクが出る**（従来は「準備中」表示が多数）。一覧ページはカード全体が `<a>` のため変更なし（SEO重視でコンテンツを主役に維持）。
  - GAME PC GUIDE: **参照パスが壊れていて全ボタンが「準備中」だった不具合を解消**。25ゲーム全ページで推奨構成のGPU/CPUの購入リンクが出るようになった（1ページ最大4件に制限し広告だらけにしない）。
  - PC BUILD CHECK: 診断結果を構成パーツ単位のリンクに変更。構成詳細75ページにも新規で購入導線を追加。**SW のキャッシュ名が旧称 `jisako-v3` のままだったので `pc-build-check-v4` に是正**（「ジサコ！」は別サイト名）。
  - PC Builds Hub: 投稿詳細にパーツ購入リンク＋アップグレード提案を追加。ユーザー投稿は表記ゆれが多いため、特定できたものだけ表示する。**Supabase の認証・投稿・Nice・RLS には一切触れていない**。
  - PC相談: 基盤の読み込みのみ。**料金・プラン・申し込み導線は一切変更していない**。
  - Service Worker のキャッシュ版数を更新（gpu-guide v4 / game-pc-guide v2 / pc-build-check v4）。
- **未対応・次にやること**:
  - ⚠️ **ユーザー側の作業が必要**: `shared/affiliate/affiliate-config.js` に **Amazon アソシエイトID** と **楽天アフィリエイトID** を入力する。未入力でもサイトは動くが、検索フォールバック経由のリンクが**タグ無し＝収益にならない**（既存の `amzn.to` / `a.r10.to` 短縮リンクはIDが埋め込み済みなので影響なし）。
  - 個別商品URL（ASIN等）が未登録の商品は「検索で探す」表示。順次 `affiliate-master.json` の `amazon.asin` / `url` を埋めると商品ページ直リンクになる。
  - 「ゲーミングPCアップグレード相談」ページは未作成。`SippoRecommend.renderUpgrade()` をそのまま使える状態にしてある。
  - Amazon PA-API は売上実績（30日で3件）を満たしたら利用申請可能。その場合も差し替えは `buildAmazonUrl()` の1か所で済む。
- **別AIへの引き継ぎ注意点**:
  - **アフィリエイトURLの追加・変更は `shared/affiliate/affiliate-master.json` だけを編集する**。各HTMLにURLをベタ書きしないこと。
  - **`affiliate-config.js` に秘密情報を書かない**。入れてよいのはアソシエイトID／楽天アフィリエイトID（どちらもURLに載る公開値）だけ。Amazon の Secret Key や楽天の `accessKey` は絶対に置かない（GitHubにpushされる）。
  - 描画系の関数は**表示できない場合に空文字を返す**契約。呼び出し側で `if (html)` を見てセクションごと出し分けている箇所があるので、この契約を壊さないこと。
  - **暗い背景のサイトは `<body>` に `data-sippo-theme="dark"`** が必要（無いと明るいテーマのボタンになり読みにくい）。
  - 生成スクリプト（`generate-builds.ps1` / `Generate-StaticGames.ps1`）にも同じ変更を入れてある。**再生成する場合は先にスクリプト側を確認**すること。
  - `pc-build-check/script.js` の `gpuAffiliateLinks` 配列は「移行済みの参考データ」としてコメント付きで残してある（現在は未参照）。削除して構わない。

---

## 2026-08-13 — パスワード再設定（パスワードを忘れた場合）機能の追加

- **修正目的**: PC Builds Hub にログイン機能はあるが、パスワードを忘れた利用者が自力で復旧できなかった。Supabase Auth の標準機能でパスワード再設定フローを追加する。
- **変更ファイル**:
  - 新規: `pc-builds-hub/forgot-password.html` / `forgot-password.js` / `reset-password.html` / `reset-password.js`
  - 変更: `pc-builds-hub/auth.js` / `login.html` / `login.js` / `style.css` / `sw.js` / `robots.txt`
- **変更内容**:
  - `auth.js` に `resetPasswordForEmail()` / `updatePassword()` を追加。redirectTo は既存 `getEmailRedirectTo()` と同じ考え方で `new URL("reset-password.html", location.href)` により解決するため、本番・localhost 双方でハードコードなしに動く。
  - 入力ルール（`PASSWORD_MIN_LENGTH=6` / `validateEmail` / `validatePassword`）とエラー日本語化（`friendlyError`）を `auth.js` に集約。login.js の重複定義を削除し、新規登録と再設定で条件が二重管理にならないようにした。
  - `login.html` にログインボタン直下の「パスワードを忘れた場合」リンクを追加（新規登録モードでは非表示）。入力済みメールを `?email=` で引き継ぐ。
  - `reset-password.js` はリカバリー遷移（`#access_token…&type=recovery` / `?code=`）のときだけ入力欄を表示。通常ログイン中に直接開いてもパスワード変更させないため、通常ログイン導線と競合しない。変更成功後は明示的に signOut し、リカバリーセッションを残さない。
  - メール送信結果はアカウントの有無に関わらず同一文言（存在推測の防止）。ただしレート制限・通信エラーのみ個別表示。
  - 二重送信防止（disabled +「送信中...」/「変更中...」）。
- **既存バグの修正（今回の実装に必要だったため）**: `style.css` に `[hidden]{display:none!important}` を追加。`.auth-form` / `.auth-field` 等が `display:flex` を持つため HTML の `hidden` 属性が打ち消され、**ログインモードでも「表示名」欄が表示されたまま**になっていた。`submit.html` / `edit.html` / `admin.html` / `mypage.html` の `hidden` 要素も同様に効いていなかったものが正常化した。
- **影響範囲**: pc-builds-hub のみ。閲覧機能・投稿・管理画面のロジックは未変更。`sw.js` は新ページ追加のため precache に追記し `v10 → v11`。`robots.txt` に新規2ページの Disallow を追加（login.html と同方針）。
- **検証**: ローカル配信 + ヘッドレスChrome で 33項目（新機能17 / 既存回帰16）すべてPASS。実Supabaseに対し、確認済みテストアカウントで「変更成功 → 旧PWでログイン不可(400) → 新PWでログイン可(200)」まで実測。期限切れ/無効リンク・直アクセス・確認欄不一致・6文字未満・連打も確認。
- **未対応・次にやること**:
  - **Supabase Dashboard 側の設定が必要**: Authentication → URL Configuration → Redirect URLs に `https://sippo-pc.jp/pc-builds-hub/reset-password.html` を追加すること（未追加だとメールのリンクが Site URL に飛び、再設定画面が開かない）。
  - 現在 Site URL は `https://sippo-pc.jp`。メールテンプレートは既定のまま（implicit フロー = `#access_token…&type=recovery`）で動作確認済み。
- **別AIへの引き継ぎ注意点**:
  - CDN の supabase-js v2（UMD）は既定が `flowType: implicit`。PKCE 前提の実装例をそのまま持ち込まないこと。`reset-password.js` は両形式に対応済み。
  - パスワード条件を変える場合は `auth.js` の `PASSWORD_MIN_LENGTH` のみを変更する（login.html の `minlength` 表示値も合わせる）。
  - Supabase の無料SMTPはメール送信レート制限（約2通/時）があり、連続テストで 429 `over_email_send_rate_limit` になる。

## 2026-07-28 — サイト全体にGoogleタグ（GA4 gtag.js）を設置

- **修正目的**: シッポPCサイト全体のページ閲覧数と、pc-consultで実装済みのクリックイベント（`click_square_500` / `click_coconala_1500`）をGA4で計測できるようにする。
- **測定ID**: `G-NDQ8GTKGHC`（全ページ共通）
- **変更ファイル**: HTML **115ファイル** ＋ 生成スクリプト **3ファイル**（計118／追加1298行・**削除0行**）
  - 親サイト `index.html` / `pc-consult/` / `pc-build-check/`（+ `builds/` 75件）/ `game-pc-guide/`（+ `games/` 25件）/ `gpu-guide/` / `pc-builds-hub/`
  - `generate-builds.ps1`, `pc-build-check/generate-builds.ps1`, `game-pc-guide/Generate-StaticGames.ps1`
- **変更内容**:
  - 各HTMLの `</head>` 直前にGoogle公式のgtag.jsスニペットを挿入。既存のtitle/meta/OGP/CSS/JS/構造化データには一切触れていない（**削除行0**＝純粋な追記のみ）。
  - **生成スクリプト3本のheadテンプレートにも同じタグを追加**。これを入れないと `builds/` 75件・`games/` 25件を再生成した瞬間にタグが消えるため。PowerShellのヒアストリング内だがスニペットに `$` を含まないため補間の影響なし（構文チェック済み）。
  - BOM有無（76ファイルBOM付き / 41なし）と CRLF をファイルごとに完全維持し、差分をタグ追加行のみに限定した。
- **設置しなかったページ（2件）とその理由**:
  - `pc-builds-hub/rls-test.html` … RLS動作確認用の**開発ページ**。本番の計測データを汚すため除外。
  - `game-pc-guide/offline.html` … Service Workerの**オフライン表示専用**。ネットワーク不通時に出るページなのでGA送信自体が不可能。
  - なお `noindex` ページ（`gpu.html` / `game.html` / hubのlogin・admin・mypage等）には**設置した**。noindexは検索インデックス制御であり、実ユーザーが閲覧する動線の計測は必要なため。`404.html` は現状リポジトリに存在しない。
- **検証（ヘッドレスChrome + CDPネットワーク傍受で実測）**:
  - 全115ファイルにタグあり・**重複ゼロ**（`script[src*=googletagmanager]` が全ページちょうど1個、測定IDの出現も各2回＝src/config のみ）。
  - 6サイトすべてで `typeof window.gtag === 'function'`、`page_view` が `tid=G-NDQ8GTKGHC` で送信されることを確認。
  - クリック計測：4リンク×1クリックで `click_square_500` 2件・`click_coconala_1500` 2件（**1クリック=1回**、重複なし）。`service_location` は `service_card` / `apply_section` を正しく区別。PC(1280px)・SP(390px)両方で確認。
  - gtagに渡る実データも確認：`{service_location, link_url, link_text, page_path:"/pc-consult/"}` の4パラメータすべて正常。
  - コンソールエラー **0件**、横スクロール（レイアウト崩れ）なし。生成ページ（builds/games）もPC・SP両方で正常。
- **未対応・次にやること**:
  - GA4管理画面で `click_square_500` / `click_coconala_1500` をカスタムイベントとして確認し、必要ならキーイベント（コンバージョン）に登録。
  - `service_location` / `link_url` / `link_text` / `page_path` は**カスタム定義（カスタムディメンション）に登録しないと**探索レポートで分解できない。GA4側の設定作業が別途必要。
  - データ反映はリアルタイムレポートで即時、通常レポートは24〜48時間程度かかる。
- **別AIへの引き継ぎ注意点**:
  - **新しいHTMLページを追加したら、同じスニペットを `</head>` 直前に入れる**こと。測定IDは `G-NDQ8GTKGHC` で全ページ共通。
  - **`builds/` `games/` を再生成する場合は生成スクリプト側にタグが入っていることを前提にしてよい**（3本とも対応済み）。逆にスクリプトからタグを消すと再生成で全ページから消えるため注意。
  - `gtag` 関数を他の場所で再定義しないこと（`pc-consult/main.js` は `window.gtag` を**呼ぶだけ**で定義していない）。
  - 開発用ページ（rls-test）とオフライン用ページは意図的に除外している。安易に足さないこと。

---

## 2026-07-27 — 申し込みボタンのクリック計測（GA4イベント）を実装

- **修正目的**: 500円Square商品と1,500円ココナラ商品のクリック数を GA4 で個別に把握し、さらに「サービスカード」「申し込みセクション」のどちらから押されたかを識別できるようにする。
- **変更ファイル**:
  - `pc-consult/index.html`（対象リンク4本に `data-track` / `data-location` を付与）
  - `pc-consult/main.js`（`initClickTracking()` を追加）
- **変更内容**:
  - 計測対象4リンクに data 属性を付与。①500円Square/カード ②1,500円ココナラ/カード ③500円Square/申し込み ④1,500円ココナラ/申し込み。イベント名は `click_square_500` / `click_coconala_1500`、掲載位置は `service_card` / `apply_section`。
  - `main.js` に `initClickTracking()` を追加し `init()` から呼び出し。`a[data-track]` のみを対象に click を購読し、`gtag('event', <data-track>, {service_location, link_url, link_text, page_path})` を送信。
  - **preventDefault は使用しない**（外部リンクの新規タブ遷移を妨げないため）。`dataset.trackBound` フラグで同一リンクへの二重登録を防止。`typeof window.gtag !== 'function'` で早期 return し、送信処理全体を try/catch で囲って計測失敗が遷移や他機能を止めないようにした。
  - URL・`target="_blank"`・`rel="noopener noreferrer"`・クラス名・ボタンデザインは一切変更なし。
- **影響範囲**: `/pc-consult/` のみ。既存の reveal アニメ・stagger・スムーススクロール・仮リンク警告は未変更（回帰確認済み）。HTML/CSSの見た目に変化なし。
- **⚠️ 重要 — GA4タグ自体は未設置**: 調査の結果、リポジトリにも本番サイトにも gtag.js / GTM / 測定ID は**存在しない**（`/` と `/pc-consult/` の実レスポンスで確認）。そのため現時点ではイベントは**送信されない**（gtag未定義で安全に何もしない）。ユーザー判断により「計測コードのみ先行実装」で確定。**GA4タグ（測定ID `G-XXXXXXXXXX`）を設置した時点から、コード変更なしで自動的に計測が始まる。**
- **検証**: ヘッドレスChrome（CDP）で実測。①4リンク×クリック → ちょうど4イベント（PC 1280px / SP 390px 両方）②gtag未定義でクリックしても例外ゼロ ③DOMContentLoad再発火（再初期化）後も1クリック=1イベント ④同一リンク3クリック=3イベント ⑤全4リンクで `defaultPrevented === false`（遷移を妨げていない）⑥コンソールのエラー・警告ゼロ ⑦`node --check` 構文OK。
- **未対応・次にやること**:
  - **GA4測定IDの発行と gtag.js の設置**（これをやるまで数値は貯まらない）。設置後、GA4管理画面で `click_square_500` / `click_coconala_1500` をカスタムイベントとして確認し、必要ならキーイベント（コンバージョン）登録。
  - `service_location` / `link_url` / `link_text` / `page_path` をGA4のカスタム定義に登録しないと、探索レポートで分解できない点に注意。
  - 親サイトや他の子サイトには計測を入れていない（今回のスコープ外）。
- **別AIへの引き継ぎ注意点**:
  - 計測対象を増やすときは **HTMLに `data-track` と `data-location` を足すだけでよい**（main.js は汎用実装のため変更不要）。
  - `initClickTracking()` では **preventDefault を絶対に足さない**。`target="_blank"` の遷移が壊れる。
  - 計測は「おまけ」であり、GA未設置・送信失敗でもサイト機能を止めない設計。この安全側の姿勢を崩さないこと。

---

## 2026-07-27 — ゲーム向けPC構成・購入相談（ココナラ 1,500円）を公開・受付開始

- **修正目的**: サービス一覧2枚目の「ゲーミングPC構成相談 2,000円〜／受付準備中」カードを、ココナラで実際に出品中の1,500円商品（APEX・RUST向けゲーミングPC提案）に差し替え、実際に申し込める状態にする。あわせて「500円のみ受付中」という矛盾文言を一掃する。
- **変更ファイル**:
  - `pc-consult/index.html`
  - `pc-consult/style.css`
- **変更内容**:
  - サービスカードB：「ゲーム向けPC 構成・購入相談 / 1,500円」に変更。ポイントを「APEX・RUSTなどゲーム別に提案 / BTO・自作PCのどちらも対応 / PC初心者にもやさしく解説」に差し替え。`plan-button is-disabled`（受付準備中ラベル）を、500円カードと同じ `btn btn--primary service-card__btn` のココナラリンク（`target="_blank"` / `rel="noopener noreferrer"`）に置換。
  - 申し込みセクションに `.apply__sub` サブプランブロックを新設（1,500円・ココナラ導線）。500円のSquare導線＝白カード（主力）を維持し、その**下**に半透明カードで配置して主従を明示。
  - 500円と1,500円の役割分けを明記：500円＝「買うPCが1台決まっている人向け」、1,500円＝「まだ決まっていない人向け」。サービス一覧上部・各カード説明・申し込みセクションの3箇所に補足。
  - 矛盾文言を修正：サービス一覧上部の案内、申し込みセクションの `apply__status`（「いま申し込めるのは500円だけ」→両方受付中）、ヒーロー注釈、フッターのコピーライト行。「受付準備中」は3,000円の中古PC探し代行カードのみに残した。
  - CSS追加は最小限：`.apply__sub` 一式（既存 `.apply__plan` 系のトーンを踏襲）と、`.price-note` の flex 折返し対応（`flex-wrap:wrap` + `.price-note__body{flex:1 1 0;min-width:0}`）のみ。既存のクラス名・デザイン・レスポンシブ設計は変更なし。
- **影響範囲**: `/pc-consult/` の表示と導線のみ。Square決済URL（`https://square.link/u/f9NW4Ctc`）・GoogleフォームURL・無料事前問い合わせURL・3,000円カード・JS（`main.js`）はすべて未変更。`main.js` の仮リンク警告は `.apply a[href="#"]` のみ対象のため、新規の実URLリンクには影響しない。
- **検証**: ヘッドレスChrome（CDP）で 360 / 390 / 768 / 1280px を実測。`documentElement.scrollWidth === clientWidth` を全幅で確認（横スクロールなし）。外部リンク5件すべて `target=_blank` + `rel=noopener noreferrer` で解決、ココナラURLは HTTP 200。コンソールエラーなし。HTMLの開閉タグ対応をパースで検証済み。
- **未対応・次にやること**:
  - `/pc-consult/` の `<title>` / meta description / OGP / 構造化データ（Service）は「500円」訴求のままにしてある。1,500円商品もSEOで拾いたい場合は別途検討（今回はSEO情報の基本構成を変更しない方針のため据え置き）。
  - 中古PC探し代行・比較（3,000円）は引き続き準備中。
- **別AIへの引き継ぎ注意点**:
  - **申し込み先が商品ごとに異なる**：500円＝Square決済→Googleフォーム自動遷移、1,500円＝ココナラ商品ページ。片方の導線を他方に流用しないこと。
  - 500円が主力商品。1,500円は `.apply__sub` のサブプラン扱いで、視覚的な主従（白カード vs 半透明カード）を崩さない。
  - ココナラURLはクエリ付き（`?ref=top_histories&...`）。HTML内では `&amp;` でエスケープ済み。

---

## 2026-07-25 — 相談導線の整理（各サイトの「シッポPC相談室」バナー/本文リンクを削除）＋ selectの高さ揃え

- **修正目的**: `/pc-consult/` への相談導線が各サイトに大きなバナー＋本文リンクで複数箇所に出て過剰だったため、要所（ヘッダー・各サイト固有のCTA・フッター）に集約して整理する。あわせて pc-build-check のフォームで補足文の行数差により3つのselectの高さが不揃いになる見た目を修正。
- **変更ファイル**:
  - `game-pc-guide/index.html`（相談バナー`.consult-banner`ブロックを削除。コメントに集約方針を残す）
  - `gpu-guide/index.html`（同上のバナー削除＋本文中の「購入前チェック」リンク1件を削除）
  - `pc-build-check/index.html`（同上のバナー削除＋中古PC補足の「購入前チェック」リンク1件を削除）
  - `pc-build-check/style.css`（`.form-field select` に `margin-top:auto` を追加。末尾ブロックの改行コードを統一）
- **変更内容**: 3サイトの大型相談バナー（`.consult-banner` とそのローカル`<style>`）を撤去し、代わりに集約方針を示すHTMLコメントを設置。gpu-guide/pc-build-check の本文中インライン相談リンクも削除。CSSはグリッド等高セル内でselectを下端寄せ（`margin-top:auto`）して補足文の行数差があっても高さを揃えた。
- **影響範囲**: 表示（相談バナーが各サイトから消える／フォームselectの高さが揃う）のみ。JS挙動・Supabase連携・診断ロジックには影響なし。ヘッダー・固有CTA・フッターの相談導線は維持。
- **未対応・次にやること**: 特になし。相談導線を再度増やす場合は「バナー乱立で過剰」だった経緯を踏まえ要所限定にする。
- **別AIへの引き継ぎ注意点**: `.consult-banner` は意図的に削除済み。相談導線を復活させる場合はサイト全体で重複しないよう要所（ヘッダー/固有CTA/フッター）に限定すること。

---

## 2026-07-24 — SEO(第2フェーズ): soft404の根本対策（SPA詳細ページを方針Aで検索対象外に統一）

- **修正目的**: sitemap除外だけではsoft404の根治にならない（GH Pagesは静的でクエリ無効ID時も常に200、過去クロール履歴/外部/内部リンク経由で空ページに到達しうる）。方針A（GPU個別・投稿詳細を検索対象外）にコードを統一する。
- **調査結果**: 無効ID時 `gpu.html?id=` `post.html?id=` は全て**HTTP200**。noindexは旧実装ではJSで動的挿入＝レンダリング未実行だと空ページ扱いでsoft404リスク。さらに有効ID時にJSがcanonicalをクエリURLへ書き換えており、sitemap除外(A)と**矛盾**していた。
- **変更ファイル**:
  - `gpu-guide/gpu.html`（初期HTMLに `<meta name="robots" content="noindex, follow">` 常設）
  - `pc-builds-hub/post.html`（同上）
  - `gpu-guide/gpu-detail.js`（canonicalをクエリURLへ書き換える処理を削除。title/og:urlは維持）
  - `pc-builds-hub/post.js`（同上のcanonical書き換えを削除。document.titleは維持）
- **変更内容**: 詳細SPAは初期HTML(静的)で確実にnoindex。canonicalは素のgpu.html/post.htmlへ固定。build/game本体・gpu-guide index・all-posts.htmlはindexableのまま（follow導線を残す）。sitemapにnoindexページ混入なしを再検証。
- **影響範囲**: 表示・Supabase連携・投稿閲覧/いいね機能は不変（`node --check`でgpu-detail.js/post.js構文OK）。検索面ではGPU個別/投稿詳細が明示的に検索対象外になる。
- **未対応・次にやること**: 個別GPU/投稿詳細を将来検索対象化する場合は方針B（静的HTML生成＋自己参照canonical＋静的内部リンク＋sitemap追加＋noindex除去）をセットで実装。GH Pages「Enforce HTTPS」ONは引き続き要対応。
- **別AIへの引き継ぎ注意点**: 方針は**A（検索対象外）で確定**。gpu.html/post.htmlのnoindexを外すのは静的化とセットのときだけ。JS側の`showNotFound`/`renderMessageCard`のnoindex注入は二重でも無害なため残置。

## 2026-07-24 — SEO: インデックス未登録の主要因を修正（SPAクエリURL掃除・重複H1/title一意化）

- **修正目的**: GSC「検出/クロール済み・インデックス未登録」「ソフト404」「重複」の主要因を解消する。SPAのクエリURL(`gpu.html?id=` / `post.html?id=`)がsitemapに載って重複・soft404化していた点と、buildページのH1/titleが一部重複していた点が原因。
- **変更ファイル**:
  - `gpu-guide/sitemap.xml` / `gpu-guide/generate-sitemap.ps1`（`gpu.html?id=*` 27件と素の`gpu.html`を除外。indexはディレクトリ正規URLに統一）
  - `pc-builds-hub/sitemap.xml` / `pc-builds-hub/generate-sitemap.ps1`（`post.html?id=*` を除外。トップ+all-postsのみ）
  - `pc-builds-hub/post.html`（自己参照canonical追加＝素のpost.htmlへ正規化）
  - `pc-build-check/generate-builds.ps1`（H1にCPU/GPU/予算を付与し一意化、衝突ページはtitleにもCPU付与、ページ固有の導入文を追加）
  - `pc-build-check/builds/*.html` 75件（再生成）＋ `pc-build-check/builds.css`（`.build-intro`追加）
  - `pc-build-check/sitemap.xml`（再生成／75件一致）
  - `sitemap.xml`（変更した子サイトのlastmodを2026-07-24へ）
- **変更内容**: sitemapは200を返すcanonical URLのみに整理。noindexページ混入なし。build/gameページの構造(静的・自己参照canonical・index静的リンク)は維持。重複title/H1/descriptionを全て0件に。真の重複ページ(4k-creative-30man と -2、CPUのみ違い)はCPUで区別。
- **影響範囲**: pc-build-check配下75ページのH1/導入文の表示が変化（デザインは踏襲）。gpu-guide/pc-builds-hubのsitemap掲載URLが減少。既存の評価済みURL(build/game本体)のURL自体は不変。
- **未対応・次にやること**:
  - GitHub Pagesの「Enforce HTTPS」をONにする（http://が現状301せず200。コード外の設定操作）。
  - gpu個別GPU / hub投稿詳細を検索対象にしたい場合は静的化(SSR)してから改めてsitemapへ。
  - GSCで各sitemap再送信＋主要URLのインデックス登録リクエスト。
- **別AIへの引き継ぎ注意点**: `generate-builds.ps1` は **`pc-build-check/` 配下が正**（root直下の同名は古い＝マザーボード欄なし。編集しない）。sitemapに `?id=` クエリURLを二度と載せないこと（重複/soft404の原因）。詳細は memory `sippo-seo-indexing-root-causes`。

## 2026-07-19 — push前SEO最終レビュー（noindex調整・空シェルURLのsitemap除外）

- **修正目的**: SEO修正のpush前レビューで見つかった細部の是正。
- **変更ファイル**: `pc-builds-hub/{login,submit,edit,mypage,admin,rls-test}.html` / `gpu-guide/gpu-detail.js` / `gpu-guide/sitemap.xml` / `pc-builds-hub/post.js` / `pc-builds-hub/sitemap.xml` / `pc-builds-hub/generate-sitemap.ps1` / `sitemap.xml`
- **変更内容**:
  - hub管理系6ページの `noindex, nofollow` を `noindex, follow` に変更（nofollowにする理由がないため）。
  - gpu-detail.js の showNotFound / post.js の renderMessageCard で、ID不正・IDなし・エラー時に meta robots noindex を動的注入（空シェルのインデックス防止）。
  - 「見つかりません」表示になる素の `gpu.html`・`post.html` を各sitemapから除外。hubのsitemap生成スクリプトからも post.html の静的エントリを削除（再生成しても復活しない）。
- **影響範囲**: 表示・機能への影響なし。post.html / all-posts.html はindex対象のまま。
- **未対応・次にやること**: gpu-guide/generate-sitemap.ps1 は現行の手動キュレーション版sitemapと出力形式が異なる（実運用されていない模様）。再生成運用するなら要整備。
- **別AIへの引き継ぎ注意点**: pc-build-check/sitemap.xml の lastmod は手動付与。generate-builds.ps1 は lastmod を出力しないため、再生成すると lastmod は消える（虚偽の日付にはならない）。

---

## 2026-07-19 — SEO総点検（旧ドメインcanonical修正・noindex整備・内部リンク強化・構造化データ）

- **修正目的**: Google検索での表示回数を増やすため、クロール・インデックスを妨げる問題を優先的に修正する。
- **変更ファイル**:
  - `pc-build-check/builds/*.html`（全75ファイル）
  - `pc-build-check/index.html` / `pc-build-check/style.css` / `pc-build-check/sitemap.xml`
  - `generate-builds.ps1` / `pc-build-check/generate-builds.ps1`
  - `gpu-guide/sitemap.xml` / `gpu-guide/gpu-detail.js`
  - `game-pc-guide/game.html` / `game-pc-guide/offline.html`
  - `pc-builds-hub/{login,submit,edit,mypage,admin,rls-test}.html`（noindex追加）
  - `pc-builds-hub/post.html` / `pc-builds-hub/all-posts.html` / `pc-builds-hub/post.js`
  - `sitemap.xml`（index。lastmod更新）
- **変更内容**:
  - **【最重要】構成75ページの canonical / og:url / og:image が旧ドメイン `https://2tom.jp/...` のままだったのを `https://sippo-pc.jp/pc-build-check/...` に修正**。あわせて `/icons/`・`/manifest.json` のルート絶対パス（404になっていた）を `../icons/`・`../manifest.json` に修正。
  - gpu-guide/sitemap.xml から gpus.json に存在しない `rx-9060-xt`（ソフト404）を削除し、存在する `rx-9070-xt` に差し替え。
  - gpu-detail.js の updateOgp で canonical も `gpu.html?id=xxx` に動的更新するよう追加（sitemap のURLと一致させるため）。
  - pc-builds-hub のログイン/投稿/編集/マイページ/管理/RLSテストの6ページに `noindex, nofollow` を追加。game-pc-guide の旧動的ページ `game.html`（静的25ページと重複・リンクなし）に `noindex, follow`、`offline.html` に `noindex` を追加。
  - pc-build-check トップに「解像度別 全構成一覧」セクション（#all-builds、details/summary の静的リンク75本）を追加。従来は静的リンクが3本のみでクロール導線が弱かった。対応CSSを style.css 末尾に追加。
  - title・H1が完全同一だった `4k-creative-30man.html` と `-2.html` を CPU名（Ryzen 9 7900 / 7900X）で差別化。
  - 構成75ページに BreadcrumbList JSON-LD を追加（可視パンくずと同一内容）。**生成スクリプト2本のテンプレートにも同じものを追加済み**（再生成しても維持される）。
  - pc-builds-hub: post.html / all-posts.html に meta description、all-posts.html に canonical を追加。post.js で投稿タイトルを document.title / canonical（?id=付きURL）に反映。
  - pc-build-check/sitemap.xml の全URLに lastmod 2026-07-19 を追加。sitemap index の該当2件の lastmod を更新。
- **影響範囲**: 見た目の変更は pc-build-check トップの一覧セクション追加のみ。Supabase・診断ロジック・URLは不変更。SWキャッシュ済みユーザーには旧HTMLが一時残る。
- **未対応・次にやること**:
  - Search Console で sitemap 再送信と `2tom.jp` 側のカバレッジ確認（2tom.jp が今も生きているならリダイレクト設定を検討）。
  - gpu-guide のランキング/比較表はJS描画のみ（レンダリング依存）。必要なら主要GPUの静的リンク一覧を index に追加。
  - game-pc-guide の game.html は noindex にしたが、不要なら将来削除を検討。
- **別AIへの引き継ぎ注意点**:
  - `4k-creative-30man(-2)` のtitle差別化は builds.json 由来ではなくHTML直接編集。**generate-builds.ps1 を再実行すると元に戻る**ので、再生成時は builds.json 側で差別化するか再適用が必要。
  - 構成ページの canonical は生成スクリプト側では既に sippo-pc.jp になっており、再生成しても後退しない。

---

## 2026-07-09 — サイト全体のパフォーマンス改善（スクロールのカクつき・初回表示・スマホ軽快さ）

- **修正目的**: 全サイト共通で「開いた直後が重い」「スクロールが引っかかる」「スマホでのっそりする」症状を、デザインの方向性（明るめ・ガラスUI・シッポのマスコット感）を維持したまま改善する。
- **変更ファイル**:
  - `style.css` / `script.js` / `index.html`（親サイト）
  - `pc-consult/style.css`
  - `gpu-guide/common.css`
  - `game-pc-guide/style.css` / `game-pc-guide/images/favicon.png`（512px→180pxに縮小、250KB→37KB）
  - `pc-build-check/style.css`
  - `pc-builds-hub/style.css`
- **変更内容**:
  - **`filter: blur(60〜70px)` の常時アニメする hero blob を廃止**（親サイト・pc-consult）。透明フェードの radial-gradient で「ぼかし風」を再現し、見た目をほぼ維持したまま描画コストを大幅削減。スマホでは blob のアニメーション自体も停止。
  - **`background-attachment: fixed` を撤去**（gpu-guide/common.css・game-pc-guide）。スクロール毎の全画面再描画の原因。`body::before { position: fixed; z-index: -1 }` の固定レイヤーに置き換え、見た目は同一。
  - **backdrop-filter の整理**: 全サイトの sticky ヘッダーの blur を 10px に統一し、スマホ（820px以下）では blur を切って不透明背景（.94〜.96）で代替。親サイトの `.glass` は 18px→10px（スマホは blur なし）、hero チップ・相談FAB は blur を外して不透明度アップで代替。pc-builds-hub のほぼ不透明なパネル2箇所は blur を除去（視認差なし）。pc-build-check のインストールプロンプトは 20px→10px。
  - **常時アニメーションのスマホ停止**（親サイト820px以下）: blob浮遊 / チップ浮遊 / マスコットリング呼吸 / バッジ点滅 / SCROLLバー / 肉球ゆらぎ 等を停止。マスコット本体のふわふわ（mascotFloat）だけは残してマスコット感を維持。
  - **影の軽量化**: `--shadow-card` 0 20px 60px→0 12px 32px、`--shadow-pop` 0 30px 80px→0 16px 40px 等、方向性を変えずに縮小。
  - **出現アニメーション短縮**: `.reveal` を 0.9s/34px/90ms → 0.55s/22px/60ms に。体感の「のっそり感」を軽減。
  - **script.js**: scroll リスナー2本（ヘッダー・相談FAB）を requestAnimationFrame 1本に統合。マスコットのアイドルタイマーが mousemove 毎に張り直されていたのを1秒間隔に間引き。`will-change` の乱用（`.btn` 全ボタン等）を削除。
  - **index.html**: LCP のマスコット画像に `fetchpriority="high"` を追加。
  - **prefers-reduced-motion 対応を追加**: game-pc-guide / gpu-guide / pc-build-check / pc-builds-hub（従来は親サイトと pc-consult のみ対応）。
- **影響範囲**: 全サイトの見た目（影がやや控えめ・blob の輪郭がわずかに変化）と描画パフォーマンス。URL構造・SEO・OGP・sitemap・文言は無変更。ローカルサーバーで全ページ HTTP 200 確認、`node --check` で JS 構文確認、ヘッドレスChrome で親サイト（PC/スマホ幅）・game-pc-guide・pc-consult のスクリーンショット比較を実施し、変更前後でレイアウト差異なし。副作用チェックとして、全6ページで console error なし・スマホ幅390pxで横スクロールなし（実測 scrollWidth==clientWidth）・ハンバーガードロワー開閉正常・`.reveal` 全45要素の表示到達を確認済み。なお、ヘッドレスChromeは最小ウィンドウ幅500pxの制約があり、390px指定のスクリーンショットは「500pxで描画→390pxに切り抜き」となって右端が切れて見えるが、実レイアウトの問題ではない（検証時の注意点）。
- **未対応・次にやること**:
  - Google Fonts（M PLUS Rounded 1c）が親サイトでレンダリングブロック。`font-display: swap` は有効だが、サブセット化や self-host でさらに改善可能。
  - `gpu-guide/ogp.png`（1.1MB）と `pc-build-check/ogp.jpg`（526KB）はSNS共有時のみ読まれるがサイズ過大。圧縮推奨。
  - `assets/sippo/_originals/`・`_full/`（計約9MB）はどこからも参照されておらずページ速度に影響しないが、リポジトリ容量として整理候補。
  - game-pc-guide の各ゲーム画像（150〜260KB のjpg）は WebP 化でさらに半減できる。
- **別AIへの引き継ぎ注意点**:
  - hero の blob は **`filter: blur()` を使わず透明フェードの radial-gradient で表現する方針**。blur() を復活させないこと。
  - ダーク系サブサイトの固定背景は `body::before`（position: fixed）方式。`background-attachment: fixed` に戻さないこと（スクロールが重くなる）。
  - スマホ（820px以下）はヘッダー等の backdrop-filter を切って不透明背景で代替する方針で全サイト統一済み。
  - `gpu-guide/script.js` の `console.log`（affiliate デバッグ）は「問題解決後も残す」と明記されているため意図的に残した。

## 2026-07-01 — pc-consult 500円CTAのボタン文言をユーザー確認により差し戻し

- **修正目的**: 直前のコミット（Square決済リンク導入）で `#apply` メインCTAの文言を「Squareで支払って相談フォームへ進む」に変更したが、ユーザーより「Squareへの遷移はすぐに支払いとなるわけではないため、以前の『ワンコイン相談へ進む』的な文言のままで良い」との指摘があり、ボタン文言のみ元に戻す。リンク先（Square決済リンク）・決済後フローの補足説明文は変更しない。
- **変更ファイル**: `pc-consult/index.html`
- **変更内容**: `#apply` メインCTAボタンの文言を「Squareで支払って相談フォームへ進む」→「500円ワンコイン相談を申し込む」に戻し、`#services` カードのCTA文言と統一。`href`（`https://square.link/u/f9NW4Ctc`）・CTA直下の決済後フロー説明文（お支払い後の自動遷移・受付完了・お名前確認の案内）は無変更。
- **影響範囲**: ボタンの表示テキストのみ。リンク先・導線・料金体系・他ファイルへの影響なし。
- **未対応・次にやること**: なし。
- **別AIへの引き継ぎ注意点**: `#apply` メインCTAの文言は「500円ワンコイン相談を申し込む」で統一（強い「支払う」表現は使わない方針）。リンク先はSquare決済リンクのまま維持すること。

## 2026-07-01 — pc-consult 500円ワンコイン相談をSquare決済リンク経由に変更

- **修正目的**: Square側で「決済完了後にGoogleフォームへ自動遷移する」設定が完了したため、サイト側の500円ワンコイン相談の申し込み導線を「シッポサイト→Googleフォーム直接」から「シッポサイト→Square決済→決済完了後にGoogleフォームへ自動遷移→フォーム送信で受付完了」に変更する。サイト側に決済機能・カート機能は一切実装せず、Square側の既存決済リンクへ外部遷移させるだけ。2,000円/3,000円プランは引き続き準備中、無料の事前問い合わせ導線は無変更。
- **変更ファイル**:
  - `pc-consult/index.html`
  - `AI_WORK_LOG.md`（本記録）
  - `PROJECT_STATUS.md`（申し込み導線の説明を更新）
- **変更内容**:
  - 500円ワンコイン相談のメインCTAだったGoogleフォーム直リンク（`https://forms.gle/KfEsjsgaL49My3gu5`）を、Squareの決済リンク（`https://square.link/u/f9NW4Ctc`）に差し替え。対象は2箇所：`#services` セクションの「ワンコイン購入前チェック」カードのボタン、`#apply` 申し込みセクションのメインCTAボタン。
  - `#apply` メインCTAのボタン文言を「500円ワンコイン相談を申し込む」→「Squareで支払って相談フォームへ進む」に変更。
  - `#apply` メインCTAの直下に、決済後の流れを説明する補足文（「お支払い後、自動で相談フォームへ移動します。フォーム送信まで完了すると受付完了です。」「決済時のお名前とフォームのお名前が違う場合は、フォーム内で分かるように入力してください。」「内容と決済を確認でき次第、順番に返信します。」）を追加。既存の `.apply__main-desc` クラスを流用し、CSS追加なしでスマホのレスポンシブ縮小ルールをそのまま継承させた。
  - Hero直下の補足文・`#services` の price-note にも、Square決済→フォーム自動遷移の流れを一言で追記。
  - `#apply` セクション冒頭のHTMLコメントを、Square決済リンク経由の運用フローに合わせて更新（Googleフォームは決済後の遷移先としてSquare側で設定済みである旨を明記）。
  - **無料の事前問い合わせ用フォームリンク**（`docs.google.com/forms/...`）・**2,000円/3,000円プランの「受付準備中」ラベル**（`plan-button is-disabled`）は変更していない。
- **影響範囲**: `pc-consult/index.html` の500円CTA・説明文言のみ。`pc-consult/style.css` / `pc-consult/main.js` は変更不要と判断し無変更（`main.js` の準備中プレースホルダー処理は `href="#"` のみ対象のため今回のリンク差し替えと無関係）。`canonical` / `og:url` / OGP画像 / sitemap は無変更。Supabase（`pc-builds-hub/`）・Googleフォームの実体（無料窓口）・料金体系は無変更。他子サイト・親サイトへの影響なし。
- **確認結果**:
  - `pc-consult/index.html` 内の500円メインCTA（`#services`カード・`#apply`メインCTA）がSquare決済リンク（`https://square.link/u/f9NW4Ctc`）を指していることを確認。Googleフォーム直リンクは無料の事前問い合わせ（`docs.google.com/forms/...`）のみ残存し、500円メインCTAとしては残っていないことを確認。
  - 2,000円/3,000円プランは `is-disabled` のまま変更なしを確認。
  - div開閉タグ数一致、ローカルサーバーでHTTP 200表示を確認。
  - 追加した補足文言は既存 `.apply__main-desc` クラス（720px以下で `font-size:.92rem` に自動縮小）を流用しているため、スマホ表示崩れのリスクは低いと判断（実機確認は別途推奨）。
  - `canonical` / `og:url` に diff なしを確認。Supabase関連ファイルは今回のdiffに含まれないことを確認（`git status` で `pc-consult/index.html` のみ変更）。
- **未対応・次にやること**:
  - 実際にSquareで500円決済→Googleフォームへの自動遷移が本番で正しく動作するか、公開後に実際の決済フローで一度動作確認することを推奨（サイト側のリンク差し替えのみのため、Square側の遷移設定自体はサイト修正の範囲外）。
  - スマホ実機（iPhone Safari 等）で `#apply` メインCTA直下の補足文の折り返し・余白を目視確認推奨。
- **別AIへの引き継ぎ注意点**:
  - **500円ワンコイン相談のメインCTAはSquare決済リンク（`https://square.link/u/f9NW4Ctc`）**。Googleフォーム直リンク（`https://forms.gle/KfEsjsgaL49My3gu5`）に戻さないこと（Square決済完了後の遷移先としてSquare側で設定済みのため、サイト側から直接リンクする必要はない）。
  - 無料の事前問い合わせフォーム（`docs.google.com/forms/...`）は500円導線と別物なので混同しないこと。
  - Square決済リンクのURLが変わった場合は、`#services` カードボタンと `#apply` メインCTAボタンの両方を更新すること（2箇所）。

---

## 2026-07-01 — 親子サイト間のSEO・内部リンク強化（総合ハブ導線）

- **修正目的**: 統合後にSearch Consoleのクエリ・表示回数が伸び悩んでいるため、「シッポ＝PC初心者向けの総合入口」であることをGoogleとユーザーの両方に伝わりやすくする。具体的には (1) 子サイト同士の横断リンクに漏れがあった箇所の修正、(2) 親サイトの導線強化、(3) ブランド名表記ゆれの解消を行った。決済・カート・料金体系・Googleフォーム・Supabase機能には一切触れていない。
- **変更ファイル**:
  - `gpu-guide/index.html`（関連サイトグリッドの自己リンクバグ修正）
  - `pc-build-check/index.html`（関連サイトグリッドの自己リンクバグ修正）
  - `game-pc-guide/index.html`（関連サイトグリッドに親サイトカード追加）
  - `game-pc-guide/style.css`（関連サイトグリッドを3カラム化するスコープ付きCSS追加）
  - `index.html`（「まずはここから」を3→4ステップ化してGPU GUIDEを追加、GAME GUIDE表記統一、フッターnav追加、#consultセクションにpc-consult導線を追加）
  - `AI_WORK_LOG.md`（本記録）
- **変更内容**:
  1. **関連サイトの自己リンクバグ修正**: `gpu-guide/index.html` と `pc-build-check/index.html` の「関連サイト」セクションが、それぞれ自分自身（GPU GUIDE→GPU GUIDE、PC BUILD CHECK→PC BUILD CHECK）にリンクしていた（コピペミス）。自己リンクを削除し、代わりに親サイト（`https://sippo-pc.jp/`）への「PC選びの総合ハブ」カードに置き換えた。
  2. **game-pc-guideの関連サイトグリッドに親サイトカードを追加**: 従来はPC BUILD CHECK / GPU GUIDEの2枚のみで親サイトへのリンクがなかったため、3枚目として親サイトカードを追加。グリッドを2列→3列に変更（`.related-sites-section .related-site-grid` としてスコープを絞り、25本あるゲーム別詳細ページ側の2列グリッド `.detail-related-sites .related-site-grid` には影響しないようにした）。モバイル breakpoint（900px以下）でも同様にスコープして1列に収まるよう調整。
  3. **これにより GAME PC GUIDE ⇄ GPU GUIDE ⇄ PC BUILD CHECK が相互リンク＋全サイトから親サイトへのリンクが揃った**（各サイトの `consult-banner` で `/pc-consult/` への導線は既存のまま維持）。
  4. **親サイト「まずはここから」を3→4ステップに拡張**: 従来は「ゲームを選ぶ→予算診断→相談」でGPU比較が抜けていたため、「①遊びたいゲームを選ぶ→②GPU性能を比較する→③予算に合う構成をチェック→④不安なら購入前に相談する」の4ステップに変更し、GPU GUIDEへの導線を明示。アンカーテキストも「APEXやモンハンワイルズなど」「RTX 5060 / RTX 4060 / RX 7600 など」のように具体的なキーワードを含む自然な文言に。
  5. **ブランド名表記統一**: 親サイト内に残っていた「GAME GUIDE」（正しくは「GAME PC GUIDE」）の表記4箇所（サービスカードのコメント・見出し、ロードマップ本文、フッターnav）を統一。
  6. **フッターnavにPC構成投稿サイト・シッポPC相談室へのリンクを追加**（従来は3子サイトのみでpc-builds-hub・pc-consultが漏れていた）。
  7. **`#consult` セクションの導線強化**: STEP2の連絡方法一覧に「500円ワンコイン相談で購入前チェック →」（`/pc-consult/`）を追加。STEP3の「PC相談室」カードの文言を「500円ワンコイン相談」を明記する形に強化（リンク先・料金体系は変更なし、文言のみ）。
- **影響範囲**: 対象ファイルの内部リンク・見出し文言・CSSグリッド定義のみ。**canonical / og:url / sitemap / URLルールは無変更**。決済・カート・料金体系・GoogleフォームURLは無変更。Supabase（`pc-builds-hub/`）は今回未変更（既存の関連サイトリンクは変更前から実装済みと確認）。`pc-build-check/builds/*.html`（75件）・`game-pc-guide/games/*.html`（25件）の個別ページ側テンプレートは今回対象外（後述）。
- **確認結果**:
  - 変更4ファイルすべてdiv開閉タグ数一致を確認。
  - ローカルサーバーで `index.html` / `gpu-guide/index.html` / `game-pc-guide/index.html` / `pc-build-check/index.html` がHTTP 200で表示できることを確認。
  - `git diff --ignore-space-at-eol` で実質差分のみ確認済み（`game-pc-guide/style.css` は改行コード起因でraw diffが大きく見えたが、実差分は意図した7行のみ）。
  - サイト全体で「GAME GUIDE」の表記漏れが0件になったことを確認。
- **未対応・次にやること**:
  - `pc-build-check/builds/*.html`（75件・`generate-builds.ps1` 生成）には関連サイトブロックが無い。追加する場合は生成スクリプト側 (`pc-build-check/generate-builds.ps1` と直下 `generate-builds.ps1`) を修正し再生成すること（手編集すると次回生成で消える）。
  - `game-pc-guide/games/*.html`（25件・`Generate-StaticGames.ps1` 生成）の関連サイトブロックはPC BUILD CHECK・GPU GUIDEの2つのみで親サイトへのリンクなし。追加する場合は `game-pc-guide/Generate-StaticGames.ps1` を修正し再生成すること。
  - 親サイトの `#consult` セクションは、STEP2/3でココナラ・X/Instagram DMの旧フローとpc-consult（500円ワンコイン）が並存する形になっている。今回はpc-consult導線を追加するのみに留めたが、将来的にどちらを主導線にするかはユーザー判断が必要（ユーザーに確認済み：今回はpc-consult追加のみで対応）。
  - 優先度A/B（Search Console再送信・pc-builds-hub専用OGP・pc-build-check ogp.jpg 1200x630化）は本作業では未着手（PROJECT_STATUSの既存タスクのまま）。
- **別AIへの引き継ぎ注意点**:
  - **関連サイトグリッドに自己リンクを入れない**こと（今回のバグの再発防止）。各子サイトの「関連サイト」は「自分以外の子サイト2つ＋親サイト」の3枚構成に統一した。
  - `game-pc-guide/style.css` の `.related-site-grid` は **index.html（3列）と games/*.html 詳細ページ（2列, `.detail-related-sites` 配下）で共有クラス**。詳細ページ用のグリッド列数を変えたい場合は `.detail-related-sites .related-site-grid` 側を編集し、`.related-sites-section .related-site-grid`（index用）と混同しないこと。
  - ブランド名は「GAME PC GUIDE」が正式表記（「GAME GUIDE」は使わない）。

## 2026-06-30 — pc-consult 申し込みセクションの見た目修正＋スマホ最適化

- **修正目的**: 申し込みセクションのステータスバッジ（「いま申し込めるのは 500円ワンコイン相談 です…」）が、PC・スマホで語句の途中改行や不自然な間延びを起こして崩れていたため修正。あわせて新しい申し込み導線（`.apply__main` / `.apply__presub` 等）の iPhone を含むスマホ表示を最適化する。**文言・導線の役割（500円のみ申し込み可・他は準備中・無料は補助）は変更なし、見た目のみ**。
- **変更ファイル**:
  - `pc-consult/style.css`（`.apply__status` の組み直し、レスポンシブ追記）
  - `pc-consult/index.html`（ステータス文言の微調整・マークアップ整理）
  - `AI_WORK_LOG.md`（本記録）
- **変更内容**:
  - **ステータスバッジ崩れの修正**: `.apply__status` を `display:inline-flex`（`<strong>` がフレックス子要素化して折り返さず間延びしていた原因）→ `display:block; text-align:center` のテキストブロックに変更。ドット（`.apply__status-dot`）は `inline-block` でテキスト先頭に配置。`word-break:keep-all` + `<strong>{white-space:nowrap}` で「500円ワンコイン相談」が語中改行しないように。角丸を pill（999px）→ 20px に変更し複数行でも自然な形に。
  - 文言を「いま申し込めるのは**500円ワンコイン相談**だけ。まずは気軽に相談できます。」に簡潔化（不要な空白を除去）。
  - **スマホ最適化（720px / 400px）**: `.apply__main`（白カード）・`.apply__main-price`・`.apply__main-desc`・`.apply__lead--guide`・`.apply__presub`・`.apply__presub-text` の余白とフォントサイズを段階的に縮小。補助リンクは狭い画面で `white-space:normal` にして溢れ防止。`.plan-button.is-disabled`（受付準備中ラベル）も小型スマホでサイズ調整。
- **影響範囲**: `pc-consult/` 申し込みセクションの見た目（CSS）とステータス文言のみ。**機能・導線・フォームURL・申し込み可否のロジックは不変**（500円のみ申し込み可、2,000/3,000円は準備中、無料は補助導線のまま）。決済・カート追加なし、Supabase非関与。他セクション・他サイトへの影響なし。
- **未対応・次にやること**:
  - 公開後、iPhone 実機（Safari）で申し込みセクションのバッジ・白カード・準備中ラベルの折り返しを目視確認推奨。
- **別AIへの引き継ぎ注意点**:
  - `.apply__status` は `inline-flex` に戻さない（`<strong>` がフレックス子要素になり再び崩れる）。テキストブロック＋インラインドットの構成を維持。
  - 今回は見た目調整のみ。500円のみ申し込み可・他プラン準備中・無料は補助導線という方針は不変。

## 2026-06-30 — pc-consult 申し込み導線を500円のみに限定（2,000/3,000円プランを準備中化・無料問い合わせを補助導線へ）

- **修正目的**: 前回修正後も、2,000円/3,000円プランの「このプランで相談する」ボタンと無料問い合わせボタンが申し込みボタンと同格に見え、ユーザーが迷う状態だった。**実際に申し込める導線を500円ワンコイン相談だけに絞る**。3カードはサービス紹介として残しつつ、2,000円/3,000円は準備中化。無料問い合わせは削除せず補助導線へ格下げ。決済・カートの新規追加なし、フォームURL変更なし。
- **変更ファイル**:
  - `pc-consult/index.html`（サービスカードのボタン3つ、申し込みセクションの構造）
  - `pc-consult/style.css`（`.plan-button.is-disabled` 追加、申し込みセクションの `.apply__main` / `.apply__lead--guide` / `.apply__presub` 系を追加）
  - `PROJECT_STATUS.md`（運用制約：申し込み可能なのは500円のみ・他プラン準備中・無料は補助導線、を明記）
  - `AI_WORK_LOG.md`（本記録）
- **変更内容**:
  - **500円プラン（ワンコイン購入前チェック）**: カードのボタンは有効のまま、文言を「このプランで相談する」→「500円ワンコイン相談に申し込む」に変更。リンク先は既存の500円フォーム（`forms.gle/KfEsjsgaL49My3gu5`）のまま。
  - **2,000円 / 3,000円プラン**: `<a href="#apply" class="btn btn--ghost ...">このプランで相談する</a>` を、押せないラベル `<span class="service-card__btn plan-button is-disabled" aria-disabled="true">受付準備中</span>` に置換。`#apply` への申し込みリンクを除去し、CSSで破線枠・カーソルdefault・`pointer-events:none` の「準備中ラベル」見た目に。
  - **申し込みセクション**: 旧・無料/500円の2カラム横並び比較（`apply__compare`）を廃止し、**上下関係**に再構成。メインに白カードの500円導線（`.apply__main` ＋ 主CTAボタン）→「500円相談からお願いします」の誘導文 → サブに**小さめの補助枠**（`.apply__presub`）で事前問い合わせ（無料）を**テキストリンク**として配置。500円相談と同格の大ボタンにはしない。
  - 旧 `.apply__compare` / `.apply__plan` / `.apply__free` / `.apply__actions--sub` のCSS定義は未使用だが破壊回避のため残置（HTMLからは参照を除去済み）。
- **影響範囲**: `pc-consult/` のサービスカードのボタンと申し込みセクションの表示・導線のみ。**決済・カート・購入ボタンの新規追加なし**、フォームURL（500円/無料）変更なし、Supabase非関与。新規CSSは単一カラム構成でスマホ可変高に追従、`service-card__btn` は従来通り `width:100%`・`min-height:48px` を維持しレイアウト崩れなし。他サイトへの影響なし。
- **未対応・次にやること**:
  - 2,000円/3,000円プランの受付を開始する際は、準備中ラベルを専用フォーム導線に差し替え（その際 `PROJECT_STATUS.md` の制約も更新）。
  - 公開後、スマホ実機で3カードのボタン高さ・申し込みセクションの上下関係を目視確認推奨。
  - 未使用化した `.apply__compare` 系CSSは、次回整理時に削除を検討（今回は安全側で残置）。
- **別AIへの引き継ぎ注意点**:
  - **申し込み可能な導線は500円ワンコイン相談だけ**。2,000円/3,000円は「受付準備中」ラベル（`aria-disabled="true"` / `pointer-events:none`）で、押せる申し込みボタンに戻さないこと。
  - **無料問い合わせは補助導線**（事前確認用）。500円相談と同格の大ボタンに戻さない。フォームURLは既存のまま維持。
  - 決済機能・カートは追加しない。500円相談は既存Googleフォーム受付であり新規課金実装ではない。

## 2026-06-30 — pc-consult 相談導線を「500円ワンコイン相談」に一本化／無料窓口を「事前問い合わせ」へ役割変更

- **修正目的**: `pc-consult/` で500円窓口と無料窓口の違いが分かりにくく「無料でいい」と迷われやすかったため、**メイン導線を500円ワンコイン相談に一本化**。無料窓口は削除せず、**「申し込み前の事前問い合わせ（確認用）」**に役割変更し、PC構成チェック・中古PC診断・購入相談は500円相談へ誘導する。決済・カートの新規追加はなし（文言と導線の整理のみ）。
- **変更ファイル**:
  - `pc-consult/index.html`（ヘッダーCTA / Heroボタン・注記 / 申し込みセクションのステータス・比較カード・無料導線文言・タイトル・リード / フッター / セクションコメント）
  - `pc-consult/main.js`（準備中プレースホルダーの alert 文言を「無料モニター」→「500円ワンコイン相談」に更新。※現状この alert は発火する `.apply a[href="#"]` が無く実質非表示）
  - `pc-consult/style.css`（コメント1行のみ。スタイル定義の変更なし）
  - `PROJECT_STATUS.md`（URL構成表のpc-consult役割、運用制約のPC相談室の扱いを現方針に更新）
  - `AI_WORK_LOG.md`（本記録）
- **変更内容**:
  - メインCTA（ヘッダー・Hero・申し込みボタン）を「500円ワンコイン相談」に統一。Hero注記・申し込みステータスを「500円ワンコイン相談 受付中」に変更。
  - 申し込みセクションの比較カードを **「事前問い合わせ（無料）＝申し込み前の確認用」/「500円ワンコイン相談＝構成チェック・中古PC診断・購入相談・買い判断」** に書き換え。無料側は「PC構成チェック・中古PC診断・購入相談は対象外（500円相談へ）」を明記。
  - 無料フォームへのボタン文言を「無料相談はこちら」→「事前問い合わせ（無料）はこちら」に変更（**リンク先URLは既存のまま**：500円=`forms.gle/KfEsjsgaL49My3gu5`、無料=既存Googleフォーム）。
  - フッター文言・HTMLコメントも新方針に合わせて更新。やわらかく安心感のあるトーン（「気軽に」「買う前の不安を減らす」）を維持し、「無料では見ません」等の冷たい表現は不使用。
- **影響範囲**: `pc-consult/` の表示テキストと導線整理のみ。**決済・カート・購入ボタンの新規追加なし**、フォームURLの変更なし、Supabase 非関与（pc-consultはSupabase未使用）。レイアウト崩れなし（CSSクラスは既存のまま、テキスト量増は可変高で吸収）。他子サイト・親サイトへの影響なし。
- **未対応・次にやること**:
  - 公開後、無料フォーム（Googleフォーム）側の説明文も「事前問い合わせ」用にユーザー側で調整推奨（フォーム本文はサイト外のため未編集）。
  - 「ゲーミングPC構成相談（2,000円〜）」「中古PC探し代行（3,000円〜）」カードのCTAは現状 `#apply`（申し込みセクション内アンカー）。受付開始時に専用フォームへ差し替え。
- **別AIへの引き継ぎ注意点**:
  - **無料窓口は「事前問い合わせ（申し込み前の確認用）」**。具体的なPC構成チェック・中古PC診断・購入相談は **500円ワンコイン相談**へ誘導する役割分担を崩さないこと。
  - **決済機能・カートは追加しない**。500円相談は既存のGoogleフォーム受付であり、新規の有料化・課金実装ではない。料金体系を勝手に変えない。
  - フォームURL（500円/無料）は既存のものを維持。差し替える場合は両方の導線を確認。

## 2026-06-30 — PROJECT_STATUS の作業前チェックリスト追加と未対応タスク整理

- **修正目的**: 別AI・今後の作業者が事故らないよう、`PROJECT_STATUS.md` に作業前チェックリストを追加。あわせて未対応タスクを優先度付きに整理し、本番反映状況が一目で分かる欄を新設する（ドキュメント整備のみ）。
- **変更ファイル**:
  - `PROJECT_STATUS.md`
  - `AI_WORK_LOG.md`（本記録の追記）
- **変更内容**:
  - `PROJECT_STATUS.md` 冒頭に **「0. 作業前チェックリスト」** を新設（git status 確認 / 対象ファイルを読んでから修正 / HTML・CSS・JS・JSON は通常修正可 / `npm install`・`pip install`・`git reset`・VSCode拡張変更・PC環境影響コマンドは事前確認 / Supabase の RLS・auth・`data-*`・id を壊さない / OGPにSVGを使わない / canonical・og:url・sitemap は正式URL / 修正後は AI_WORK_LOG へ記録 / 仕様変更時は PROJECT_STATUS も更新）。
  - 「7. 現在の課題 / 未対応」を **優先度付き（A/B/C）に再整理**。A=Search Console 再送信、B=pc-builds-hub 専用OGP作成・pc-build-check ogp.jpg の 1200x630 化、C=親サイト内リンクの絶対/相対パス整理・`shared/gpu`/`shared/templates` の用途整理 など。既存項目は消さず再配置。
  - 「8. 本番反映状況」を新設（sitemapインデックス化・meta/OGP/canonical総点検・「ジサコ！」削除＝本番反映済み、Search Console 再送信＝ユーザー側未実施、pc-builds-hub専用OGP・pc-build-check ogp.jpg 1200x630化＝未対応）。
  - 旧「8. 関連ドキュメント」は **「9. 関連ドキュメント」** に繰り下げ。
- **影響範囲**: **ドキュメントのみ**。サイト本体の HTML/CSS/JS/JSON・公開挙動・デザイン・Supabase 機能には一切影響なし。
- **未対応・次にやること**:
  - 優先度A: Search Console に `https://sippo-pc.jp/sitemap.xml` を再送信（ユーザー側）。
  - 優先度B: pc-builds-hub 専用 OGP 画像（1200x630 png/jpg）作成・差し替え／ pc-build-check の `ogp.jpg` を 1200x630 に再書き出し。
  - 優先度C: 親サイト内リンクの絶対/相対パス整理、`shared/gpu`・`shared/templates` の用途整理。
- **別AIへの引き継ぎ注意点**:
  - 修正前に **`PROJECT_STATUS.md` の「0. 作業前チェックリスト」を必ず確認**する。
  - 課題に着手・解消したら、「7. 現在の課題」と「8. 本番反映状況」の両方を更新して整合を保つこと。

## 2026-06-30 — 主要ページの meta/OGP/canonical 総点検＋別サイト記述「ジサコ！」の全削除

- **修正目的**:
  1. 主要6ページ（親 / pc-consult / pc-builds-hub / gpu-guide / pc-build-check / game-pc-guide）の title・description・OGP・canonical・Twitter Card を総点検し、SNS表示とタグ完成度を統一。
  2. **pc-build-check に誤って混入していた別サイト「ジサコ！」「AI自作PC構成チェック」の記述をサイト全体から完全削除**し、自サイト名「PC BUILD CHECK」に統一。
- **変更ファイル**:
  - `pc-build-check/index.html`（og:title / og:site_name / twitter:title / apple-mobile-web-app-title / JSON-LD name 置換、alternateName 削除、title 自サイト名化、og:image:width 実寸1199へ）
  - `pc-build-check/manifest.json`（name/short_name）, `pc-build-check/sw.js`（コメント）
  - `pc-build-check/generate-builds.ps1` と **リポジトリ直下 `generate-builds.ps1`**（どちらも builds 生成元。og:site_name を修正）
  - `pc-build-check/builds/*.html` **75件**（og:site_name 一括置換、生成元と一致）
  - `pc-builds-hub/index.html`（og:image/twitter:image を SVG→`assets/ogp.png`、twitter:card/title/description・og:locale・og:image:width/height 追加）
  - `index.html`・`pc-consult/index.html`（og:image:width/height・og:locale・twitter:title/description/image 追加）
  - `game-pc-guide/index.html`（og:locale・og:image:width/height=1200x800 追加）
- **変更内容**: 「ジサコ！」は**別サイト**（ユーザーのサイトではない）と判明したため、HTML/JSON/JS/PS1 から全除去（残存0件を確認）。あわせて全6ページの不足タグを、完成度の高い gpu-guide を基準に補完。OGP画像はSVGを廃止し、各ページ実在の png/jpg に統一、実寸に合わせて width/height を宣言（親/pc-consult/pc-builds-hub=1200x630、game-pc-guide=1200x800、pc-build-check=1199x630）。
- **影響範囲**: 各ページの `<head>` メタ情報・SNSシェア表示・PWA表示名・構造化データ。本文表示・機能ロジックには影響なし。検証済み: 全サイトで「ジサコ／AI自作PC構成チェック」0件、OGPにSVG不使用、manifest.json・JSON-LD ともに妥当、各ページ title/og/twitter のブランド名が1種に整合。
- **未対応・次にやること**:
  - pc-builds-hub の OGP は親共通 `assets/ogp.png` を**暫定流用**。後日 pc-builds-hub 専用 OGP 画像（1200x630 png/jpg）を作成して差し替え。
  - pc-build-check の ogp.jpg は実寸 1199x630（1px半端）。気になる場合は 1200x630 に再書き出し。
  - 公開後、Twitter Card Validator / OGP確認ツールで pc-builds-hub・pc-build-check を確認推奨。
- **別AIへの引き継ぎ注意点**:
  - **「ジサコ！」は別サイトの名称。今後サイトに復活させない。** pc-build-check の正式名は「PC BUILD CHECK」。
  - builds サブページは `generate-builds.ps1`（pc-build-check 配下版が最新／直下にも旧版あり、両方修正済み）で生成。手編集すると再生成で戻るため、文言変更は**生成スクリプト側**を直すこと。
  - OGP画像に **SVGは使わない**（SNSで表示されない）。png/jpg を使い、og:image:width/height は実寸に合わせる。

## 2026-06-30 — sitemap 変更を本番（GitHub Pages）へデプロイ・公開確認

- **修正目的**: 上記 sitemap インデックス化を本番反映し、公開URLで動作確認する。
- **変更ファイル**: なし（既存コミットの push のみ）。
- **変更内容**:
  - `git pull --rebase` でリモートの先行コミット（GitHub 直アップロード分）上に作業を載せ替え、`main` へ push。
  - push 時に GitHub のメールプライバシー保護（GH007）で一度拒否。コミット author を実メール → リポジトリ既存と同じ noreply（`284007883+Sippo79@users.noreply.github.com`）に付け替えて再 push し成功。
- **影響範囲**: 本番公開（GitHub Pages）。公開URLで以下を確認済み:
  - `https://sippo-pc.jp/sitemap.xml` … HTTP 200・`<sitemapindex>`・子 sitemap 5本を参照
  - `https://sippo-pc.jp/sitemap-main.xml` … HTTP 200・親 + pc-consult の2URL
  - `https://sippo-pc.jp/robots.txt` … `Sitemap: https://sippo-pc.jp/sitemap.xml` を指す
  - 参照先5 sitemap すべて HTTP 200（リンク切れなし）
- **未対応・次にやること**:
  - Google Search Console に `https://sippo-pc.jp/sitemap.xml` を再送信（ユーザー側で実施予定）。
- **別AIへの引き継ぎ注意点**:
  - このリポジトリへ push する際は、コミット author メールを **noreply（`...@users.noreply.github.com`）** にすること。実メールだと GH007 で push 拒否される。
  - `git config user.email "284007883+Sippo79@users.noreply.github.com"` をリポジトリローカルに設定済み。

## 2026-06-30 — sitemap をインデックス化して全子サイトを網羅

- **修正目的**: リポジトリ直下 `sitemap.xml` が親サイトと `/pc-consult/` の 2URL のみで、gpu-guide / pc-build-check / game-pc-guide / pc-builds-hub が検索エンジンに伝わっていなかったため、全サイトを網羅させる。
- **変更ファイル**:
  - `sitemap.xml`（直下・書き換え）
  - `sitemap-main.xml`（新規）
  - `robots.txt`（直下・整理）
- **変更内容**:
  - 直下 `sitemap.xml` を **サイトマップインデックス**（`<sitemapindex>`）化。`sitemap-main.xml` + 各子サイトの既存 sitemap（gpu-guide / pc-build-check / game-pc-guide / pc-builds-hub）の計5本を束ねた。
  - 親サイトと `/pc-consult/` の URL は新規 `sitemap-main.xml` に移管（旧 sitemap.xml の内容を継承、lastmod を 2026-06-30 に更新）。
  - 各子サイトは元から個別ページまで網羅した詳細 sitemap.xml を持っていたため、インデックスから参照する形にして **URL重複を回避**。
  - 直下 `robots.txt` の `Sitemap:` 宣言を、インデックス1本（`https://sippo-pc.jp/sitemap.xml`）に整理（従来は子サイト sitemap を個別宣言、かつ pc-builds-hub が抜けていた）。子サイトの個別 robots.txt はクロール制御としてそのまま維持。
- **影響範囲**: SEO（クローラのサイトマップ発見）。HTML/CSS/JS の挙動・表示には影響なし。検証済み: 全6 sitemap が整形式XML / canonical（全て末尾スラッシュ付きディレクトリURL）と sitemap トップURLが一致 / 大文字・ドメイン・パスの表記揺れなし / 参照先ファイルは全て実在（GitHub Pages の大文字小文字区別に適合）。
- **未対応・次にやること**:
  - 公開後、Google Search Console に `https://sippo-pc.jp/sitemap.xml` を（再）送信して認識を確認。
  - pc-builds-hub / gpu-guide / pc-build-check 等の sitemap は生成スクリプト（`generate-sitemap.ps1` 等）由来。今後ページ追加時はスクリプト再実行で各 sitemap を更新（インデックス側は通常変更不要）。
- **別AIへの引き継ぎ注意点**:
  - 直下 `sitemap.xml` は **インデックス**。実URLを足すファイルではない。親サイト/pc-consult の URL を増やすときは `sitemap-main.xml` を編集する。
  - 子サイトのページURLは各子サイト配下の sitemap.xml（多くは自動生成）に入る。手編集する場合は生成スクリプトとの二重管理に注意。
  - robots.txt の `Sitemap:` はインデックス1本に集約済み。子サイト sitemap を robots に個別宣言で戻さないこと（インデックスが既に束ねている）。

## 2026-06-30 — 作業ログ / プロジェクトステータスの運用開始

- **修正目的**: 複数AI（Claude / GPT 等）での引き継ぎ運用のため、作業履歴とプロジェクト現状を文書化する仕組みを導入。
- **変更ファイル**: `AI_WORK_LOG.md`（新規）, `PROJECT_STATUS.md`（新規）
- **変更内容**:
  - `AI_WORK_LOG.md` を新規作成。追記テンプレート（日付/修正目的/変更ファイル/変更内容/影響範囲/未対応/引き継ぎ注意点）を定義。
  - `PROJECT_STATUS.md` を新規作成。現状の URL構成・使用技術・Supabase関連・デザイン方針・運用制約・現在の課題を `README.md` を基に整理。
- **影響範囲**: ドキュメントのみ。サイトの HTML/CSS/JS/JSON や公開挙動への影響なし。
- **未対応・次にやること**:
  - `sitemap.xml`（直下）が親サイトと `/pc-consult/` のみ。他子サイトの追加を検討。
  - 親サイト内リンクの絶対/相対パス混在をディレクトリURLへ統一。
- **別AIへの引き継ぎ注意点**:
  - 以降、sippoサイトを修正したら**必ず**このファイルへ追記し、仕様変更時は `PROJECT_STATUS.md` も更新する。
  - 詳細仕様・各サイトの注意点は `README.md`、Supabase は `pc-builds-hub/SETUP_SUPABASE.md` を正とする。
