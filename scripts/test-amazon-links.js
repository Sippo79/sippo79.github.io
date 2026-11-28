/**
 * Amazonアソシエイトリンクの検証（node scripts/test-amazon-links.js）
 *
 *  1. アソシエイトID（tag）は shared/affiliate/affiliate-config.js の1か所だけで決まる。
 *     - 形式は amazon.co.jp のトラッキングID（◯◯-22）
 *     - 旧ID sippo79-22 が、公開されるファイル（_control・作業ログ以外）に残っていない
 *     - amzn.to の短縮URL（発行時のIDが中に固定され、設定に追従しない）を公開ファイルに置かない
 *     - 公開ファイルに tag= を直書きしたAmazonリンクが無い（＝ID変更時の取りこぼしが出ない）
 *  2. 商品マスターの全商品について affiliate.js が作るAmazonリンクを検証（偽のブラウザ環境で実行）
 *     - すべて https://www.amazon.co.jp/ で、tag= は設定値ちょうど1つ
 *     - ASINの無い商品で /dp/ を作らない（推測で商品ページへ送らない）
 *     - 表示ステータス（disabled 等）ではリンクを作らない
 *     - 旧短縮URLを外した商品は、従来と同じGPUの検索結果になる（previousUrl の検索語と keyword が同じGPU）
 *  3. リンク生成の単体
 *     - ASIN → /dp/{ASIN}/ref=nosim?tag=
 *     - amazon.co.jp の通常URL → tag を設定値に付け替え（旧tagは除去・ほかのパラメータとハッシュは維持）
 *     - amazon.co.jp 以外のURLには手を付けない
 *     - sold-out ではASIN・直リンクを使わず検索へ
 *     - 設定が空なら tag なしURL
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

let pass = 0, fail = 0; const failures = [];
function ok(name, cond, detail) { if (cond) pass++; else { fail++; failures.push(name + (detail ? '  → ' + detail : '')); } }

/* ================= 1. 設定とリポジトリ全体 ================= */
function loadConfig() {
  const sb = {}; sb.window = sb; vm.createContext(sb);
  vm.runInContext(read('shared/affiliate/affiliate-config.js'), sb);
  return sb.SIPPO_AFFILIATE_CONFIG;
}
const CFG = loadConfig();
const TAG = CFG && CFG.amazon && CFG.amazon.associateTag;
ok('設定ファイルにアソシエイトIDがある', Boolean(TAG));
ok('アソシエイトIDは amazon.co.jp のトラッキングID形式（◯◯-22）', /^[a-z0-9][a-z0-9-]*-22$/i.test(TAG || ''), TAG);
ok('アソシエイトIDは sippo11-22', TAG === 'sippo11-22', TAG);
ok('Amazonのホストは amazon.co.jp', CFG.amazon.host === 'https://www.amazon.co.jp');

// 公開されるファイル（GitHub Pages で配信）を走査する。
// _control（ローカル専用・非公開）、作業ログ類、テスト自身は対象外。
const SKIP_DIRS = new Set(['.git', 'node_modules', '_control', '.claude']);
const SKIP_FILES = new Set(['AI_WORK_LOG.md', 'PROJECT_STATUS.md', 'scripts/test-amazon-links.js']);
const EXT = /\.(html|js|json|xml|txt|md|css)$/i;
function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name);
    const rel = path.relative(ROOT, abs).split(path.sep).join('/');
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(abs, out); continue; }
    if (EXT.test(e.name) && !SKIP_FILES.has(rel)) out.push(rel);
  }
  return out;
}
const files = walk(ROOT, []);
const hits = { oldId: [], shortUrl: [], hardTag: [] };
for (const f of files) {
  // 商品マスターの previousUrl（外した旧リンクの記録。リンクとしては使われない）は除いて調べる
  const t = read(f).replace(/"previousUrl":\s*"[^"]*"/g, '');
  // 旧IDが「リンクや設定の値」として使われていないか（変更履歴のメモに名前が出るのは可）
  if (/tag=sippo79-22|associateTag\s*:\s*['"]sippo79-22/.test(t)) hits.oldId.push(f);
  // テスト用・説明用の偽URL（amzn.to/AAA・amzn.to/xxxx）は許す
  const shorts = (t.match(/amzn\.to\/[A-Za-z0-9]+/g) || []).filter((u) => !/amzn\.to\/(AAA|x+)$/.test(u));
  if (shorts.length) hits.shortUrl.push(f + ' ' + shorts.slice(0, 3).join(','));
  if (/amazon\.co\.jp\/[^"'\s<>]*[?&]tag=[a-z0-9-]+/i.test(t) && f !== 'shared/affiliate/README.md') hits.hardTag.push(f);
}
ok('設定値は旧IDではない', TAG !== 'sippo79-22');
ok(`公開ファイル ${files.length} 件で旧ID sippo79-22 をリンク・設定に使っていない`, hits.oldId.length === 0, hits.oldId.join(', '));
ok('公開ファイルに amzn.to 短縮URLが無い（IDが固定され一元管理できないため）', hits.shortUrl.length === 0, hits.shortUrl.join(' | '));
ok('公開ファイルに tag= を直書きしたAmazonリンクが無い', hits.hardTag.length === 0, hits.hardTag.join(', '));
ok('設定ファイル以外にアソシエイトIDを直書きしていない',
  files.filter((f) => f !== 'shared/affiliate/affiliate-config.js' && f !== 'shared/affiliate/README.md' && !f.startsWith('scripts/test-') && read(f).includes(TAG)).length === 0,
  files.filter((f) => f !== 'shared/affiliate/affiliate-config.js' && f !== 'shared/affiliate/README.md' && !f.startsWith('scripts/test-') && read(f).includes(TAG)).join(', '));

/* ================= 2. 商品マスター全件 ================= */
const master = JSON.parse(read('shared/affiliate/affiliate-master.json'));
const P = master.products;

function loadAffiliate(config) {
  const sb = { console, fetch: () => Promise.reject(new Error('no fetch')), location: { protocol: 'https:', pathname: '/' } };
  sb.window = sb; vm.createContext(sb);
  if (config) sb.SIPPO_AFFILIATE_CONFIG = config;
  else vm.runInContext(read('shared/affiliate/affiliate-config.js'), sb);
  vm.runInContext(read('shared/affiliate/affiliate.js'), sb);
  return sb.SippoAffiliate;
}
const A = loadAffiliate();
for (const [id, def] of Object.entries(P)) A.addAffiliateProduct(id, JSON.parse(JSON.stringify(def)));

const HIDDEN = new Set(['disabled', 'preparing', 'paused']);
let built = 0, searchN = 0, dpN = 0;
for (const [id, p] of Object.entries(P)) {
  const a = p.amazon || {};
  ok(`マスターの amazon.url に短縮URLを登録しない: ${id}`, !/amzn\.to|amzn\.asia/i.test(a.url || ''), a.url);
  const st = String(a.status || p.status || 'search-only').toLowerCase();
  const url = A.buildAmazonUrl(A.getProduct(id));
  if (HIDDEN.has(st) || a.enabled === false || a.keyword === '') {
    ok(`非表示・Amazon対象外の商品はリンクを作らない: ${id}`, url === '', url);
    continue;
  }
  built++;
  let u = null; try { u = new URL(url); } catch (e) { /* 下で失敗 */ }
  ok(`Amazonリンクが正しいURL: ${id}`, Boolean(u) && u.protocol === 'https:' && u.hostname === 'www.amazon.co.jp', url);
  if (!u) continue;
  ok(`tag= は設定値ちょうど1つ: ${id}`, u.searchParams.getAll('tag').length === 1 && u.searchParams.get('tag') === TAG, url);
  if (/^\/dp\//.test(u.pathname)) {
    dpN++;
    ok(`/dp/ はASINのある商品だけ: ${id}`, /^[A-Z0-9]{10}$/.test(a.asin || '') && u.pathname === '/dp/' + a.asin + '/ref=nosim', url);
  } else {
    searchN++;
    ok(`ASINの無い商品は検索リンク: ${id}`, u.pathname === '/s' && Boolean(u.searchParams.get('k')), url);
    ok(`検索リンクのボタン文言は「探す」（商品ページと偽らない）: ${id}`, !A.isExactLink || A.isExactLink(A.getProduct(id), 'amazon') === false);
  }
  // 旧短縮URLを外した商品は、同じGPUの検索になっていること（容量の明記などは可）
  if (a.previousUrl && /amzn\.to/.test(a.previousUrl)) {
    const m = String(a.previousNote || '').match(/検索「([^」]+)」/);
    const norm = (s) => String(s).toLowerCase().replace(/geforce|radeon|nvidia|amd|\d+gb/g, '').replace(/[^a-z0-9]/g, '');
    const k = u.searchParams.get('k');
    ok(`旧リンクの検索語を記録している: ${id}`, Boolean(m), a.previousNote);
    if (m) {
      const same = norm(m[1]) === norm(k) || (id === 'rtx4070tisuper' && norm(k) === norm(m[1]) + 'super');
      ok(`旧リンクと同じGPUの検索結果へ: ${id}（旧「${m[1]}」→ 新「${k}」）`, same);
    }
  }
}
ok('Amazonリンクを作る商品がある', built > 100, String(built));
const migrated = Object.values(P).filter((p) => p.amazon && /amzn\.to/.test(p.amazon.previousUrl || '')).length;
ok('旧ID固定の短縮URLを外した商品が previousUrl に記録されている（2026-11-15 分2件＋今回23件）', migrated === 25, String(migrated));
// 履歴（previousUrl / previousNote）は記録だけ。ブラウザで動くコードがリンクとして読まない
{
  const readers = files.filter((f) => f.endsWith('.js') && !f.startsWith('scripts/') && !/(^|\/)(test-|generate-|validate)[^/]*\.js$/.test(f) && /previousUrl|previousNote/.test(read(f)));
  ok('公開されるJSが previousUrl / previousNote を読まない（旧リンクを再利用しない）', readers.length === 0, readers.join(', '));
  const all = A.renderAffiliateButtons ? Object.keys(P).map((id) => A.renderAffiliateButtons(id, { page: 't', placement: 't' })).join('') : '';
  const prev = Object.values(P).flatMap((p) => ['amazon', 'rakuten', 'yahoo'].map((s) => (p[s] || {}).previousUrl).filter(Boolean));
  ok(`全商品の描画に履歴URL（${prev.length}件）が出ない`, prev.length > 0 && all.length > 10000 && prev.every((u) => !all.includes(u)));
}
ok('legacy（旧形式の保管データ）にも短縮URLが残っていない', !JSON.stringify(master.legacy || {}).includes('amzn.to'));

/* ================= 3. 単体 ================= */
{
  const w = A.withAmazonTag;
  ok('withAmazonTag: tag を付ける', w('https://www.amazon.co.jp/dp/B0ABCDEFGH', 'x-22') === 'https://www.amazon.co.jp/dp/B0ABCDEFGH?tag=x-22');
  ok('withAmazonTag: 旧tagを付け替え・他のパラメータとハッシュを維持',
    w('https://www.amazon.co.jp/dp/B0ABCDEFGH/?th=1&tag=sippo79-22&psc=1#x', 'sippo11-22') === 'https://www.amazon.co.jp/dp/B0ABCDEFGH/?th=1&psc=1&tag=sippo11-22#x');
  ok('withAmazonTag: tag が重複していても1つにする', (w('https://amazon.co.jp/s?k=a&tag=a-22&TAG=b-22', 'c-22').match(/tag=/gi) || []).length === 1);
  ok('withAmazonTag: 設定が空なら tag を外す', w('https://www.amazon.co.jp/s?k=a&tag=a-22', '') === 'https://www.amazon.co.jp/s?k=a');
  ok('withAmazonTag: amazon.co.jp 以外は触らない', w('https://amzn.to/AAA', 'x-22') === 'https://amzn.to/AAA' && w('https://www.amazon.com/dp/B0', 'x-22') === 'https://www.amazon.com/dp/B0' && w('https://evil.example/?u=amazon.co.jp', 'x-22') === 'https://evil.example/?u=amazon.co.jp');
  ok('withAmazonTag: amazon.co.jp を含む別ドメインは触らない', w('https://amazon.co.jp.evil.example/', 'x-22') === 'https://amazon.co.jp.evil.example/');

  const T = loadAffiliate();
  T.addAffiliateProduct('t-asin', { name: 'T', amazon: { url: '', asin: 'B0ABCDEFGH', keyword: 'T' }, status: 'active' });
  T.addAffiliateProduct('t-full', { name: 'T', amazon: { url: 'https://www.amazon.co.jp/dp/B0ABCDEFGH?tag=sippo79-22', keyword: 'T', linkType: 'exact' }, status: 'active' });
  T.addAffiliateProduct('t-sold', { name: 'T', amazon: { url: '', asin: 'B0ABCDEFGH', keyword: 'T 検索', status: 'sold-out' }, status: 'active' });
  T.addAffiliateProduct('t-off', { name: 'T', amazon: { keyword: 'T' }, status: 'disabled' });
  ok('ASIN → 公式形式の商品ページリンク', T.buildAmazonUrl(T.getProduct('t-asin')) === 'https://www.amazon.co.jp/dp/B0ABCDEFGH/ref=nosim?tag=' + TAG);
  ok('ASIN のリンクは「商品を見る」扱い（exact）', T.isExactLink(T.getProduct('t-asin'), 'amazon') === true);
  ok('通常URLを登録しても tag は設定値に揃う', T.buildAmazonUrl(T.getProduct('t-full')) === 'https://www.amazon.co.jp/dp/B0ABCDEFGH?tag=' + TAG);
  ok('売り切れは ASIN を使わず検索へ', T.buildAmazonUrl(T.getProduct('t-sold')) === 'https://www.amazon.co.jp/s?k=' + encodeURIComponent('T 検索') + '&tag=' + TAG);
  ok('disabled はリンクを作らない', T.buildAmazonUrl(T.getProduct('t-off')) === '');

  const N = loadAffiliate({ amazon: { associateTag: '', host: 'https://www.amazon.co.jp' }, rakuten: { affiliateId: '', searchBase: 'https://search.rakuten.co.jp/search/mall/' }, yahoo: { enabled: true }, behavior: { allowSearchFallback: true, rel: 'nofollow sponsored noopener noreferrer', tracking: true } });
  N.addAffiliateProduct('n', { name: 'N', amazon: { keyword: 'N' }, status: 'search-only' });
  ok('IDが未設定でもリンクは壊れない（tag なし）', N.buildAmazonUrl(N.getProduct('n')) === 'https://www.amazon.co.jp/s?k=N');

  // 描画されたボタンに広告属性（rel="sponsored"）と【PR】表記が付く
  const html = A.renderAffiliateButtons('rtx3060', { page: 'test', placement: 'test' });
  ok('描画: tag 付きの検索リンク', html.includes('https://www.amazon.co.jp/s?k=GeForce%20RTX%203060&amp;tag=' + TAG));
  ok('描画: rel="nofollow sponsored …"', /<a [^>]*amazon\.co\.jp[^>]*rel="nofollow sponsored noopener noreferrer"/.test(html));
  ok('描画: 広告表記', html.includes('【PR】'));
}

/* ================= 4. 広告表記（アソシエイト規約の必須文言） ================= */
{
  const pagesUsingAffiliate = files.filter((f) => f.endsWith('.html') && /shared\/affiliate\/affiliate\.js|game-affiliate\.js|build-affiliate\.js/.test(read(f)));
  const REQUIRED = 'Amazonのアソシエイトとして、当サイトは適格販売により収入を得ています。';
  // pc-consult は共通基盤を読み込むだけでリンクを出さない（読み込みの理由がコメントで書かれている）
  const missing = pagesUsingAffiliate.filter((f) => f !== 'pc-consult/index.html' && !read(f).includes(REQUIRED));
  ok(`購入リンクを出すページ ${pagesUsingAffiliate.length} 件すべてにアソシエイトの必須表記`, pagesUsingAffiliate.length > 50 && missing.length === 0, missing.join(', '));
  ok('pc-consult には購入リンクを置いていない', !/renderAffiliate|amazon\.co\.jp|amzn\./.test(read('pc-consult/index.html') + read('pc-consult/main.js')));
  ok('プライバシーポリシーにアソシエイトの必須表記', read('privacy/index.html').includes(REQUIRED));
}

console.log(`Amazonリンク検証: ${pass} 件成功 / ${fail} 件失敗（商品 ${built} 件: 検索 ${searchN}・商品ページ ${dpN}）`);
if (fail) { failures.forEach((f) => console.log('  ✗ ' + f)); process.exit(1); }
