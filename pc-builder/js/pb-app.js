/* =====================================================================
 *  Sippo PC BUILDER  画面 (pb-app.js)
 *  ---------------------------------------------------------------------
 *  状態を1つ（S）にまとめ、変更があったら update() で全体を描き直す。
 *  判定・計算は pb-db / pb-compat / pb-score / pb-codec / pb-import に任せ、
 *  このファイルは「表示と操作」だけを担当する。
 *  ユーザー入力・URL由来の文字列は必ず esc() してから innerHTML に入れる。
 * ===================================================================== */
(function (global) {
  'use strict';

  var doc = global.document;
  var Db = global.SippoPBDb, Compat = global.SippoPBCompat, Score = global.SippoPBScore;
  var Codec = global.SippoPBCodec, Import = global.SippoPBImport, Charts = global.SippoPBCharts;
  var Flow = global.SippoPBFlow;
  var esc = Charts.esc;
  if (!doc || !Db || !Compat || !Score || !Codec || !Flow) return;

  var $ = function (id) { return doc.getElementById(id); };
  function isNum(v) { return typeof v === 'number' && isFinite(v); }

  var CAT_INFO = {
    cpu: '<strong>CPU</strong>はパソコンの頭脳です。ソケット（AM4 / AM5 / LGA1700 など）で使えるマザーボードが決まります。ゲームでは「ゲーム性能指数」、動画編集ではコア数が効きます。',
    gpu: '<strong>GPU</strong>はゲームの快適さに最も効くパーツです。ここではGPUの種類（チップ）を選び、長さや補助電源は「グラボ製品」で選びます。<button type="button" class="pb-btn pb-btn--sm" data-action="no-gpu">GPUなし（内蔵GPUを使う）</button>',
    gpuboard: '<strong>グラボ製品</strong>は、同じGPUでもメーカーごとに長さ・厚さ・補助電源が違います。選ぶとケースに入るか・電源ケーブルが足りるかを判定できます。',
    motherboard: '<strong>マザーボード</strong>は全パーツの土台です。CPUのソケット、メモリの種類（DDR4 / DDR5）、ケースに入る大きさの3つを合わせます。「機種未指定」は目安です。',
    memory: '<strong>メモリ</strong>は作業机の広さ。ゲームは16〜32GB、動画編集は32GB以上が目安です。DDR4とDDR5は差し込めないので、マザーボードと合わせます。',
    storage: '<strong>SSD・HDD</strong>はデータの保存場所です。複数選べます。M.2 SSD はマザーボードのM.2スロット、2.5 / 3.5インチはSATAポートとケースのベイを使います。',
    psu: '<strong>電源ユニット</strong>は推定消費電力に余裕があり、GPUメーカーの推奨容量以上が目安です。GPUの補助電源ケーブル（8ピン / 16ピン）の本数も確認します。',
    case: '<strong>PCケース</strong>はマザーボードの大きさ、GPUの長さ、CPUクーラーの高さ、ラジエーターの位置に上限があります。',
    cooler: '<strong>CPUクーラー</strong>は空冷（高さに注意）と簡易水冷（ラジエーターの取り付け位置に注意）があります。付属クーラーがあるCPUは未選択でも組めます。',
    fan: '<strong>ケースファン</strong>は数を増やせます。ケースの付属ファンだけで足りることも多いです。',
    expansion: '<strong>拡張パーツ</strong>は、無線LANカードなど後から足すパーツです。マザーボードの空きスロットを使います。',
  };

  var ICONS = {
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
    gpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="8" cy="12" r="2.5"/><circle cx="15" cy="12" r="2.5"/><path d="M4 17v3"/></svg>',
    mb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="5" height="5"/><path d="M15 7v10M18 7v10M7 15h5M7 18h5"/></svg>',
    mem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="7" width="20" height="8" rx="1"/><path d="M6 15v3M10 15v3M14 15v3M18 15v3M6 10h2M11 10h2M16 10h2"/></svg>',
    ssd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M5 12h7M17 11v2"/></svg>',
    psu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="4"/><path d="M13 3l-2 4h3l-2 4" transform="translate(5 3) scale(.6)"/></svg>',
    case: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="8" r="2.5"/><path d="M9 16h6M9 19h6"/></svg>',
    cooler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 12c0-4 3-6 5-5M12 12c4 0 6 3 5 5M12 12c0 4-3 6-5 5M12 12c-4 0-6-3-5-5"/></svg>',
    fan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.5"/></svg>',
    exp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="8" width="18" height="8" rx="1"/><path d="M6 16v3h4v-3M17 5v3"/></svg>',
  };

  var STATUS_LABEL = { ok: '対応', check: '要確認', ng: '非対応' };
  var GRADE_LABEL = { calc: '計算値', estimate: '参考値', na: '評価不可' };
  var RES_LABEL = { fhd: 'フルHD', wqhd: 'WQHD', '4k': '4K' };
  var PRICE_COLORS = { cpu: '#38bdf8', gpu: '#818cf8', motherboard: '#2dd4bf', memory: '#f472b6', storage: '#a3e635', psu: '#fbbf24', case: '#fb923c', cooler: '#5eead4', fan: '#94a3b8', expansion: '#cbd5e1', gpuboard: '#818cf8' };

  var S = {
    db: null,
    builds: { A: { name: '', items: {} }, B: null },
    active: 'A',
    res: 'wqhd',
    cat: 'cpu',
    // 初期表示は「非対応を隠す」（組めない製品を誤って選ばない。トグル1つで全件表示に戻せる）
    filters: { text: '', maker: '', spec: '', sort: 'perf', priceMax: '', compatMode: 'hide-ng', hideUsed: false },
    filterOpen: false,
    pvSig: null,
    flow: null,
    skip: {},
    listLimit: 12,
    detailTab: 'res',
    importInfo: null,
    warnings: [],
    presets: [],
    calc: { A: null, B: null },
  };

  /* ==================================================================
   *  起動
   * ================================================================== */
  function fetchJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); });
  }

  function start() {
    var listEl = $('pbList');
    if (listEl) listEl.innerHTML = '<li class="pb-msg">パーツデータを読み込んでいます…</li>';
    Promise.all([
      fetchJson('data/parts.json'),
      fetchJson('data/rules.json'),
      fetchJson('/gpu-guide/gpus.json'),
      fetchJson('/shared/parts/part-prices.json').catch(function () { return null; }),
      fetchJson('data/presets.json').catch(function () { return { presets: [] }; }),
      // 価格表が読めなくても動く（その場合は既存データの目安価格だけになる）
      fetchJson('data/prices.json').catch(function () { return null; }),
      // 共通パーツデータ（CPU・GPUの正本）。直接読むので shared/catalog/ を直せば次の読み込みから反映される
      fetchJson('/shared/catalog/gpu.json'),
      fetchJson('/shared/catalog/cpu.json'),
      fetchJson('/shared/catalog/sources.json'),
      fetchJson('/shared/catalog/config.json'),
    ]).then(function (res) {
      S.db = Db.buildDb({
        catalog: { gpu: res[6], cpu: res[7], sources: res[8], config: res[9] },
        parts: res[0], rules: res[1], gpus: res[2], partPrices: res[3], prices: res[5],
        engine: global.SippoUpgradeEngine || null,
        gpuTarget: global.SippoGpuTarget || null,
      });
      S.presets = (res[4] && res[4].presets) || [];
      bindEvents();
      return readUrl();
    }).then(function () {
      renderPresets();
      renderScoreHelp();
      update();
      initAffiliate();
    }).catch(function (e) {
      if (listEl) listEl.innerHTML = '<li class="pb-msg">データを読み込めませんでした。時間をおいて再読み込みしてください。（' + esc(e.message) + '）</li>';
    });
  }

  /* ---------------- URL から復元・他サイトから引き継ぎ ---------------- */
  function params() {
    var out = {};
    try {
      new URLSearchParams(global.location.search).forEach(function (v, k) { out[k] = String(v).slice(0, 2000); });
    } catch (e) { /* 古いブラウザでは引き継がない */ }
    return out;
  }

  function readUrl() {
    var p = params();
    if (p.r && RES_LABEL[p.r]) S.res = p.r;
    if (p.res && RES_LABEL[p.res]) S.res = p.res;
    if (p.b) {
      var d = Codec.decode(p.b, S.db);
      S.builds.A = { name: Codec.cleanName(p.n || ''), items: d.build.items };
      S.warnings = S.warnings.concat(d.warnings);
      if (p.c) {
        var dc = Codec.decode(p.c, S.db);
        S.builds.B = { name: Codec.cleanName(p.cn || '') || '構成B', items: dc.build.items };
        S.warnings = S.warnings.concat(dc.warnings);
      }
      track('pcb_open_shared', {});
      return Promise.resolve();
    }
    if (!Import) return Promise.resolve();
    var need = {};
    var loads = [];
    if (p.from === 'pcbc' && p.build) loads.push(fetchJson('/pc-build-check/builds.json').then(function (b) { need.builds = b; }).catch(function () { need.builds = []; }));
    if (p.game) loads.push(fetchJson('/game-pc-guide/data/games.json').then(function (g) { need.games = Array.isArray(g) ? g : g.games; }).catch(function () { need.games = []; }));
    return Promise.all(loads).then(function () {
      var info = Import.resolve(S.db, p, need);
      if (!info) return;
      S.importInfo = info;
      if (info.res) S.res = info.res;
      if (info.compare) {
        S.builds.A = { name: info.compare.aName, items: info.compare.a.items };
        S.builds.B = { name: info.compare.bName, items: info.compare.b.items };
      } else {
        S.builds.A.items = Import.toBuild(info.slots).items;
      }
      track('pcb_import', { source: info.source });
    });
  }

  /* ==================================================================
   *  構成の操作
   * ================================================================== */
  function cur() { return S.builds[S.active] || S.builds.A; }
  function catDef(id) { return Db.CATEGORY_MAP[id]; }
  function part(id) { return S.db.byId[id] || null; }

  function addPart(cat, id) {
    var b = cur(), def = catDef(cat), p = part(id);
    if (!p || !def) return;
    var items = b.items;
    if (def.multi) {
      var arr = items[cat] = items[cat] || [];
      var hit = arr.filter(function (e) { return e.id === id; })[0];
      if (hit) hit.qty = Math.min(def.maxQty || 8, (hit.qty || 1) + 1);
      else if (arr.length < 12) arr.push({ id: id, qty: 1 });
    } else {
      items[cat] = [{ id: id, qty: 1 }];
    }
    if (cat === 'gpu') {
      var board = (items.gpuboard || [])[0];
      if (board && part(board.id) && part(board.id).chip !== id) items.gpuboard = [];
    }
    if (cat === 'gpuboard') items.gpu = [{ id: p.chip, qty: 1 }];
    track('pcb_add_part', { category: cat, part_id: id });
    update();
    bump($('pbMtPvBtn'));
    var nx = S.flow && S.flow.next ? catDef(S.flow.next) : null;
    toast((S.builds.B ? '構成' + S.active + 'に' : '') + '「' + p.name + '」を入れました' + (nx && S.flow.next !== cat ? '。次は「' + nx.short + '」を選びましょう' : (S.flow && S.flow.progress.complete ? '。必須パーツがそろいました' : '')));
  }

  function removePart(cat, id) {
    var items = cur().items;
    items[cat] = (items[cat] || []).filter(function (e) { return e.id !== id; });
    if (cat === 'gpu') items.gpuboard = [];
    update();
  }

  function setQty(cat, id, delta) {
    var def = catDef(cat);
    var e = (cur().items[cat] || []).filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    var q = (e.qty || 1) + delta;
    if (q < 1) { removePart(cat, id); return; }
    e.qty = Math.min(def.maxQty || 8, q);
    update();
  }

  function selectedIds(cat, build) {
    return ((build || cur()).items[cat] || []).map(function (e) { return e.id; });
  }

  /* ==================================================================
   *  描画：全体
   * ================================================================== */
  var urlTimer = 0;
  function update() {
    S.calc.A = calcFor(S.builds.A);
    S.calc.B = S.builds.B ? calcFor(S.builds.B) : null;
    renderImport();
    renderCats();
    renderList();
    renderBuildSwitch();
    renderBuild();
    renderPerf();
    renderMobileBar();
    clearTimeout(urlTimer);
    urlTimer = setTimeout(syncUrl, 300);
  }

  function calcFor(build) {
    var compat = Compat.checkBuild(build, S.db, Db.CATEGORIES);
    var score = Score.scoreBuild(build, S.db, S.res, compat.power);
    return { compat: compat, score: score };
  }

  function isEmpty(build) {
    return !build || !Object.keys(build.items).some(function (k) { return (build.items[k] || []).length; });
  }

  function syncUrl() {
    if (!global.history || !global.history.replaceState) return;
    var url = global.location.pathname;
    if (!isEmpty(S.builds.A)) {
      var q = Codec.toQuery(S.builds.A, { name: S.builds.A.name, res: S.res, compare: S.builds.B && !isEmpty(S.builds.B) ? S.builds.B : null, compareName: S.builds.B ? S.builds.B.name : '' });
      url += '?' + q.query;
    }
    try { global.history.replaceState(null, '', url + global.location.hash); } catch (e) { /* 失敗しても動作に影響しない */ }
  }

  /* ==================================================================
   *  引き継ぎパネル
   * ================================================================== */
  function renderImport() {
    var box = $('pbImport');
    var info = S.importInfo;
    var warn = S.warnings;
    if (!info && !warn.length) { box.hidden = true; box.innerHTML = ''; return; }
    var html = '<div class="pb-import__box">';
    if (info) {
      html += '<div class="pb-import__head"><h2>🐾 ' + esc(info.title) + '</h2><button type="button" class="pb-btn pb-btn--sm pb-btn--ghost" data-action="close-import">閉じる</button></div>';
      if (info.notes && info.notes.length) html += '<ul class="pb-import__notes">' + info.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
      if (info.slots && info.slots.length) {
        html += '<div class="pb-import__slots">' + info.slots.map(function (s) {
          var body = s.part
            ? '<span class="pb-st pb-st--ok">入れました</span> ' + esc(s.part.name)
            : '<span class="pb-st pb-st--check">候補から選択</span>';
          var cands = !s.part && s.candidates.length ? '<div class="pb-cand">' + s.candidates.map(function (c) {
            return '<button type="button" class="pb-btn pb-btn--sm" data-add="' + esc(c.category) + '|' + esc(c.id) + '">' + esc(c.name) + '</button>';
          }).join('') + '</div>' : '';
          var more = s.part && s.candidates.length ? '<div class="pb-cand">' + s.candidates.map(function (c) {
            return '<button type="button" class="pb-btn pb-btn--sm pb-btn--ghost" data-add="' + esc(c.category) + '|' + esc(c.id) + '">' + esc(c.name) + 'に変える</button>';
          }).join('') + '</div>' : '';
          var none = !s.part && !s.candidates.length ? '<div class="pb-note">近い製品が未登録です。「パーツを選ぶ」から選んでください。</div>' : '';
          return '<div class="pb-import__slot"><strong>' + esc(s.label) + '：' + esc(s.input) + '</strong>' + body
            + (s.note ? '<div class="pb-note">' + esc(s.note) + '</div>' : '') + cands + more + none + '</div>';
        }).join('') + '</div>';
      }
      if (info.game) {
        html += '<div class="pb-import__games">' + info.game.builds.map(function (b) {
          return '<button type="button" class="pb-btn pb-btn--sm" data-game-build="' + b.index + '">' + esc(b.name) + '（' + esc(b.target) + '）を使う</button>';
        }).join('') + '<a class="pb-btn pb-btn--sm pb-btn--ghost" href="' + esc(info.game.url) + '">' + esc(info.game.title) + ' のページに戻る</a></div>';
      }
    }
    if (warn.length) html += '<div class="pb-warnings">' + warn.map(esc).join('<br>') + '</div>';
    html += '</div>';
    box.innerHTML = html;
    box.hidden = false;
  }

  function applyGameBuild(index) {
    var info = S.importInfo;
    if (!info || !info.game) return;
    var b = info.game.builds[index];
    if (!b) return;
    ['cpu', 'gpu'].forEach(function (cat) {
      var hit = Db.findByName(S.db, cat, b[cat]);
      if (hit) { cur().items[cat] = [{ id: hit.id, qty: 1 }]; if (cat === 'gpu') cur().items.gpuboard = []; }
    });
    S.res = b.res;
    toast(b.name + '（' + b.target + '）のCPUとGPUを入れました');
    update();
  }

  /* ==================================================================
   *  ① パーツ選択
   * ================================================================== */
  var STATE_LABEL = { empty: '未選択', ok: '選択済み', check: '要確認', ng: '非対応' };
  var NEED_LABEL = { required: '必須', recommended: 'おすすめ', optional: '任意', locked: '—' };

  /** カテゴリの必要度・状態・進み具合・次に選ぶカテゴリ（pb-flow.js が判定） */
  function refreshFlow() {
    var calc = S.calc[S.active];
    var states = Flow.categoryStates(cur(), S.db, Db.CATEGORIES, calc ? calc.compat : null);
    var pr = Flow.progress(states);
    S.flow = { states: states, progress: pr, next: Flow.nextCategory(states, S.cat, S.skip) };
    return S.flow;
  }

  /** 選んだパーツをすべて外して最初（CPU）から選び直せるようにする */
  function resetBuild() {
    if (isEmpty(cur())) return;
    if (!global.confirm((S.builds.B ? '構成' + S.active + 'の' : '') + '選んだパーツをすべて外しますか？')) return;
    cur().items = {};
    S.skip = {};
    S.cat = 'cpu';
    S.listLimit = 12;
    toast('選んだパーツをすべて外しました。CPUから選び直せます');
    update();
  }

  function renderCats() {
    var fl = refreshFlow(), pr = fl.progress;
    var pct = pr.total ? Math.round(pr.done / pr.total * 100) : 0;
    $('pbProgress').innerHTML = '<div class="pb-progress__bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + pr.total + '" aria-valuenow="' + pr.done + '" aria-label="必須パーツの進み具合"><span style="width:' + pct + '%"></span></div>'
      + '<p>必須パーツ <b>' + pr.done + ' / ' + pr.total + '</b>' + (pr.complete ? ' <span class="pb-progress__done">そろいました</span>' : '') + '</p>'
      + (!isEmpty(cur()) ? '<button type="button" class="pb-btn pb-btn--sm pb-btn--ghost pb-progress__reset" data-action="reset">↺ 選んだパーツをすべて外す</button>' : '');
    $('pbCats').innerHTML = Db.CATEGORIES.map(function (c) {
      var st = fl.states[c.id];
      var badge = st.count ? STATE_LABEL[st.state] + (c.multi && st.count > 1 ? ' ' + st.count : '') : (st.need === 'required' ? '未選択' : NEED_LABEL[st.need]);
      var isNext = fl.next === c.id && S.cat !== c.id;
      return '<li><button type="button" class="pb-cat" role="tab" data-cat="' + c.id + '" aria-selected="' + (S.cat === c.id) + '"'
        + ' data-state="' + (st.count ? st.state : 'empty') + '" data-need="' + st.need + '"' + (isNext ? ' data-next="1"' : '') + (st.note ? ' title="' + esc(st.note) + '"' : '') + '>'
        + '<span class="pb-cat__icon" aria-hidden="true">' + ICONS[c.icon] + '</span>'
        + '<span class="pb-cat__txt"><b>' + esc(c.short) + '</b><small>' + esc(st.role) + '</small></span>'
        + '<span class="pb-cat__st">' + (isNext ? '<i class="pb-cat__next">次はここ</i>' : '') + esc(badge) + '</span>'
        + '</button></li>';
    }).join('');
    renderStep();
    $('pbHideUsedWrap').hidden = S.cat !== 'gpu';
    var makers = Db.makersOf(S.db, S.cat);
    var sel = $('pbMaker');
    if (sel.getAttribute('data-cat') !== S.cat) {
      sel.innerHTML = '<option value="">すべて</option>' + makers.map(function (m) { return '<option value="' + esc(m) + '">' + esc(m) + '</option>'; }).join('');
      sel.setAttribute('data-cat', S.cat);
      S.filters.maker = '';
      var specs = SPEC_FILTERS[S.cat] || [];
      var spSel = $('pbSpec');
      spSel.innerHTML = '<option value="">すべて</option>' + specs.map(function (o, i) { return '<option value="' + i + '">' + esc(o.label) + '</option>'; }).join('');
      spSel.disabled = !specs.length;
      S.filters.spec = '';
    }
  }

  /** 中央の見出し：今選んでいるカテゴリ・役割・次へのボタン */
  function renderStep() {
    var def = catDef(S.cat), fl = S.flow, st = fl.states[S.cat];
    var nextDef = fl.next ? catDef(fl.next) : null;
    var kicker = st.need === 'required' ? '必須パーツ' : (st.need === 'recommended' ? 'おすすめのパーツ' : (st.need === 'locked' ? '前のパーツを選ぶと選べます' : '任意のパーツ'));
    var right = '';
    if (S.cat === 'gpu' && st.need === 'recommended' && !st.count) right += '<button type="button" class="pb-btn pb-btn--ghost" data-action="skip-gpu">GPUなしで進む</button>';
    if (nextDef && fl.next !== S.cat) right += '<button type="button" class="pb-btn pb-btn--next' + (st.count ? ' is-ready' : '') + '" data-goto="' + fl.next + '">次へ：' + esc(nextDef.short) + ' を選ぶ →</button>';
    else if (fl.progress.complete) right = '<span class="pb-step__done">✓ 必須パーツがそろいました。性能・互換性・価格を確認しましょう</span>';
    $('pbStep').innerHTML = '<div class="pb-step__main"><span class="pb-step__icon" aria-hidden="true">' + ICONS[def.icon] + '</span>'
      + '<div><p class="pb-step__kicker">' + esc(kicker) + (S.builds.B ? ' <span class="pb-editing" data-build="' + S.active + '">編集中：<b>構成' + S.active + '</b></span>' : '') + '</p>'
      + '<h2 id="partsTitle">' + esc(def.label) + '<small>｜' + esc(st.role) + '</small></h2>'
      + (st.note ? '<p class="pb-step__note">' + esc(st.note) + '</p>' : '') + '</div></div>'
      + (right ? '<div class="pb-step__side">' + right + '</div>' : '');
    var info = CAT_INFO[S.cat] || '';
    $('pbCatInfo').innerHTML = info ? '<details class="pb-catinfo__box"><summary>このパーツは何をするもの？</summary><p>' + info + '</p></details>' : '';
  }

  /** カテゴリごとの「スペックで絞り込み」 */
  var SPEC_FILTERS = {
    cpu: [
      { label: 'ソケット AM4', test: function (p) { return p.specs.socket === 'AM4'; } },
      { label: 'ソケット AM5', test: function (p) { return p.specs.socket === 'AM5'; } },
      { label: 'ソケット LGA1700', test: function (p) { return p.specs.socket === 'LGA1700'; } },
      { label: 'ソケット LGA1851', test: function (p) { return p.specs.socket === 'LGA1851'; } },
      { label: '内蔵GPUあり', test: function (p) { return !!p.specs.igpu && p.specs.igpu !== 'none'; } },
      { label: '8コア以上', test: function (p) { return isNum(p.specs.cores) && p.specs.cores >= 8; } },
    ],
    gpu: [
      { label: 'VRAM 8GB以上', test: function (p) { return isNum(p.specs.vram) && p.specs.vram >= 8; } },
      { label: 'VRAM 12GB以上', test: function (p) { return isNum(p.specs.vram) && p.specs.vram >= 12; } },
      { label: 'VRAM 16GB以上', test: function (p) { return isNum(p.specs.vram) && p.specs.vram >= 16; } },
      { label: 'フルHD向け', test: function (p) { return p.specs.target === 'FHD'; } },
      { label: 'WQHD向け', test: function (p) { return p.specs.target === 'WQHD'; } },
      { label: '4K向け', test: function (p) { return p.specs.target === '4K'; } },
      { label: '価格がわかるもの', test: function (p) { return !!(p.price && p.price.valid); } },
    ],
    gpuboard: [
      { label: '長さ 250mm以下', test: function (p) { return isNum(p.specs.lengthMm) && p.specs.lengthMm <= 250; } },
      { label: '8ピン補助電源', test: function (p) { return p.specs.pin8 > 0; } },
      { label: '16ピン補助電源', test: function (p) { return p.specs.pin16 > 0; } },
    ],
    motherboard: [
      { label: 'ソケット AM4', test: function (p) { return p.specs.socket === 'AM4'; } },
      { label: 'ソケット AM5', test: function (p) { return p.specs.socket === 'AM5'; } },
      { label: 'ソケット LGA1700', test: function (p) { return p.specs.socket === 'LGA1700'; } },
      { label: 'ソケット LGA1851', test: function (p) { return p.specs.socket === 'LGA1851'; } },
      { label: 'ATX', test: function (p) { return p.specs.formFactor === 'ATX'; } },
      { label: 'Micro-ATX', test: function (p) { return p.specs.formFactor === 'Micro-ATX'; } },
      { label: '無線LANあり', test: function (p) { return !!p.specs.wifi; } },
    ],
    memory: [
      { label: 'DDR4', test: function (p) { return p.specs.type === 'DDR4'; } },
      { label: 'DDR5', test: function (p) { return p.specs.type === 'DDR5'; } },
      { label: '16GB', test: function (p) { return p.specs.capacityGB === 16; } },
      { label: '32GB', test: function (p) { return p.specs.capacityGB === 32; } },
      { label: '64GB', test: function (p) { return p.specs.capacityGB === 64; } },
    ],
    storage: [
      { label: 'NVMe SSD', test: function (p) { return p.specs.kind === 'nvme'; } },
      { label: 'PCIe 5.0', test: function (p) { return /PCIe 5\.0/.test(p.specs.interface || ''); } },
      { label: '1TB', test: function (p) { return p.specs.capacityGB === 1000; } },
      { label: '2TB', test: function (p) { return p.specs.capacityGB === 2000; } },
      { label: '4TB', test: function (p) { return p.specs.capacityGB === 4000; } },
      { label: 'SATA・HDD', test: function (p) { return p.specs.kind !== 'nvme'; } },
    ],
    psu: [
      { label: '650W以上', test: function (p) { return p.specs.watt >= 650; } },
      { label: '750W以上', test: function (p) { return p.specs.watt >= 750; } },
      { label: '850W以上', test: function (p) { return p.specs.watt >= 850; } },
      { label: '1000W以上', test: function (p) { return p.specs.watt >= 1000; } },
      { label: '16ピン（12V-2x6）あり', test: function (p) { return p.specs.h12v2x6 > 0; } },
    ],
    case: [
      { label: 'ATX対応', test: function (p) { return (p.specs.supportedMb || []).indexOf('ATX') >= 0; } },
      { label: 'Micro-ATX対応', test: function (p) { return (p.specs.supportedMb || []).indexOf('Micro-ATX') >= 0; } },
      { label: 'GPU 400mm以上入る', test: function (p) { return p.specs.maxGpuMm >= 400; } },
      { label: '360mmラジエーター対応', test: function (p) { var r = p.specs.radiators || {}; return Object.keys(r).some(function (k) { return (r[k] || []).indexOf(360) >= 0; }); } },
    ],
    cooler: [
      { label: '空冷', test: function (p) { return p.specs.type === 'air'; } },
      { label: '簡易水冷', test: function (p) { return p.specs.type === 'aio'; } },
    ],
    fan: [
      { label: '120mm', test: function (p) { return p.specs.sizeMm === 120; } },
      { label: '140mm', test: function (p) { return p.specs.sizeMm === 140; } },
    ],
  };

  // 価格の種類（3つを混同しない）
  var TIER_LABEL = { retail: '最安値の目安', median: '同等品の相場', reference: 'おおまかな目安' };

  /** 2026-10-28 → 2026年10月28日（short なら 10月28日） */
  function dateJa(d, short) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    if (!m) return d || '';
    return (short ? '' : +m[1] + '年') + (+m[2]) + '月' + (+m[3]) + '日';
  }

  /** 内部向けの「日付なし」などを画面に出さない */
  function plainLabel(l) { return String(l || '').replace(/（日付なし）/g, '').replace(/・日付なし/g, '').replace(/参考中央値/g, '相場'); }

  function priceHtml(p) {
    var guide = p.guidePrice && (!p.price || p.price.basis !== p.guidePrice.basis)
      ? '<small class="pb-price__guide">GPU GUIDE掲載 約' + yen(p.guidePrice.value) + '（別の基準）</small>' : '';
    if (!p.price || !isNum(p.price.value)) return '<span class="pb-price pb-price--none">価格情報なし</span>' + guide;
    var d = p.price.checkedAt ? '（' + esc(dateJa(p.price.checkedAt)) + '時点）' : '';
    var warn = p.price.stale ? '<small class="pb-price__warn">調べてから' + esc(p.price.ageDays) + '日たった価格のため、合計・コスパには含めません</small>'
      : (p.price.tier === 'reference' ? '<small class="pb-price__warn">' + (p.price.notice ? '実売はこれより高めの傾向です。' : '') + 'おおまかな目安のため、合計・コスパには含めません</small>' : '');
    return '<span class="pb-price" data-tier="' + esc(p.price.tier) + '"><b>約' + yen(p.price.value) + '</b><small><span class="pb-tier">' + esc(TIER_LABEL[p.price.tier] || '') + '</span>' + esc(plainLabel(p.price.label)) + d + '</small>' + warn + guide + '</span>';
  }

  /** 価格の出どころを1行で（出典URLがあればリンク） */
  function priceSource(price) {
    if (!price) return '';
    var t = esc(plainLabel(price.label)) + (price.checkedAt ? '（' + esc(dateJa(price.checkedAt)) + '時点）' : '');
    if (price.range) t += '・価格の幅 ' + yen(price.range[0]) + '〜' + yen(price.range[1]);
    if (price.sourceUrl && /^https:\/\//.test(price.sourceUrl)) t += '・<a href="' + esc(price.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(price.sourceLabel || '出典') + '</a>';
    if (price.note) t += '・' + esc(price.note);
    if (price.notice) t += '<br>' + esc(price.notice);
    return t;
  }

  function yen(v) { return isNum(v) ? '¥' + Math.round(v).toLocaleString('ja-JP') : '—'; }
  function man(v) { return isNum(v) ? (v / 10000).toFixed(1) + '万円' : '—'; }

  function specChips(p) {
    var s = p.specs || {}, out = [];
    function add(label, v, unit) { if (v != null && v !== '') out.push(esc(label) + ' ' + esc(v) + (unit || '')); }
    switch (p.category) {
      case 'cpu':
        add('', s.socket); if (isNum(s.cores)) out.push(esc(s.cores + 'コア/' + (s.threads || '?') + 'スレッド'));
        add('最大', s.boostGHz, 'GHz'); add('TDP', s.tdpW, 'W');
        out.push(s.igpu === 'none' ? '内蔵GPUなし' : (s.igpu ? '内蔵GPUあり' : '内蔵GPU 情報なし'));
        add('ゲーム指数', s.gameTier); break;
      case 'gpu':
        add('性能指数', s.raster); add('VRAM', s.vram, 'GB'); add('消費電力', s.powerW, 'W'); add('主用途', s.target);
        if (Array.isArray(s.encoder)) out.push(s.encoder.length ? 'エンコード ' + esc(s.encoder.map(function (c) { return c.toUpperCase(); }).join('/')) : 'エンコーダーなし');
        break;
      case 'gpuboard':
        var chip = part(p.chip); add('', chip ? chip.name : p.chip); add('長さ', s.lengthMm, 'mm'); add('', s.slots, 'スロット');
        add('補助電源', (s.pin16 ? '16ピン×' + s.pin16 : '') + (s.pin8 ? '8ピン×' + s.pin8 : '')); add('推奨電源', s.recommendedPsuW, 'W'); break;
      case 'motherboard':
        add('', s.socket); add('', s.chipset); add('', s.formFactor || 'サイズ未指定'); add('', s.memoryType); add('M.2×', s.m2Slots); add('SATA×', s.sataPorts); break;
      case 'memory':
        add('', s.type); add('', s.capacityGB, 'GB'); add('枚数', s.modules); add('', s.speed, 'MT/s'); add('CL', s.cas); break;
      case 'storage':
        add('', s.interface); add('', s.formFactor === 'M.2' ? 'M.2' : s.formFactor + 'インチ');
        if (isNum(s.capacityGB)) out.push(s.capacityGB >= 1000 ? (s.capacityGB / 1000) + 'TB' : s.capacityGB + 'GB');
        add('読込', s.seqReadMBs, 'MB/s'); break;
      case 'psu':
        add('', s.watt, 'W'); add('', s.efficiency); add('', s.formFactor); add('', s.atxVersion);
        if (isNum(s.h12v2x6)) out.push('12V-2x6×' + s.h12v2x6); if (isNum(s.pcie8)) out.push('PCIe 8ピン×' + s.pcie8); break;
      case 'case':
        add('対応', (s.supportedMb || []).join('/')); add('GPU', s.maxGpuMm, 'mmまで'); add('クーラー', s.maxCoolerMm, 'mmまで'); add('電源', (s.psuForm || []).join('/')); break;
      case 'cooler':
        add('', s.type === 'aio' ? '簡易水冷' : '空冷'); add('高さ', s.heightMm, 'mm'); add('ラジエーター', s.radiatorMm, 'mm');
        if (Array.isArray(s.sockets)) out.push(esc(s.sockets.join('/'))); else out.push('対応ソケット 情報なし'); break;
      case 'fan':
        add('', s.sizeMm, 'mm'); add('最大', s.maxRpm, 'rpm'); add('', s.airflow); add('', s.noise); break;
      case 'expansion':
        add('', s.slot === 'pcie-x1' ? 'PCIe x1' : s.slot); break;
    }
    return out.map(function (t) { return '<span>' + t + '</span>'; }).join('');
  }

  var SPEC_LABELS = {
    socket: 'ソケット', cores: 'コア数', threads: 'スレッド数', pCores: 'Pコア', eCores: 'Eコア', baseGHz: '基本クロック(GHz)', boostGHz: '最大クロック(GHz)',
    l3MB: 'L3キャッシュ(MB)', tdpW: 'TDP / 基本電力(W)', maxPowerW: '最大ターボ電力(W)', igpu: '内蔵GPU', memoryTypes: '対応メモリ', memorySpeed: 'メモリ定格', boxCooler: '付属クーラー', gameTier: 'ゲーム性能指数（Sippo）',
    raster: '描画性能指数（GPU GUIDE）', feature: '機能スコア', vram: 'VRAM(GB)', powerW: '消費電力(W)', target: '主な用途の解像度', encoder: 'HWエンコーダー', officialPsuW: 'メーカー推奨電源(W)', connectorRef: '補助電源（リファレンス）', series: '世代',
    chipset: 'チップセット', formFactor: 'フォームファクター', memoryType: 'メモリ規格', memorySlots: 'メモリスロット', maxMemoryGB: '最大メモリ(GB)', m2Slots: 'M.2スロット', m2Detail: 'M.2の内訳', sataPorts: 'SATAポート',
    pcieX16Slots: 'PCIe x16形状スロット', pcieX1Slots: 'PCIe x1スロット', pcieDetail: '拡張スロットの内訳', fanHeaders: 'ファン端子', wifi: '無線LAN', cpuFamilies: '対応CPU世代', notes: '備考',
    type: '種類', speed: '速度(MT/s)', capacityGB: '容量(GB)', modules: '枚数', cas: 'CL', voltage: '電圧', profile: 'プロファイル', heightMm: '高さ(mm)',
    kind: '種類', m2Length: 'M.2の長さ', interface: '接続', seqReadMBs: '連続読込(MB/s)', seqWriteMBs: '連続書込(MB/s)', tbw: 'TBW',
    watt: '容量(W)', efficiency: '効率', atxVersion: 'ATX規格', depthMm: '奥行き(mm)', dimensions: '寸法', modular: 'ケーブル', eps8: 'CPU EPS 8ピン', pcie8: 'PCIe 8ピン', h12v2x6: '12V-2x6（16ピン）', sata: 'SATAコネクタ', warrantyYears: '保証(年)',
    shape: '形', supportedMb: '対応マザーボード', maxGpuMm: 'GPU最大長(mm)', gpuNote: 'GPUの条件', maxGpuThickMm: 'GPU最大厚(mm)', maxCoolerMm: 'CPUクーラー最大高(mm)', radiators: 'ラジエーター', fan120: '120mmファン最大数', fan140: '140mmファン最大数',
    fanMountText: 'ファン取り付け位置', includedFans: '付属ファン', bay35: '3.5インチベイ', bay25: '2.5インチ取り付け', bayNote: 'ベイの備考', psuForm: '電源規格', maxPsuMm: '電源最大長(mm)', slots: '拡張スロット / 厚さ(スロット)',
    heightNote: '高さの備考', fans: 'ファン', heatpipes: 'ヒートパイプ', radiatorMm: 'ラジエーター(mm)', radiatorThickMm: 'ラジエーター厚(mm)', sizeMm: 'サイズ(mm)', thickMm: '厚さ(mm)', maxRpm: '最大回転数', airflow: '風量', noise: '騒音',
    connector: 'コネクタ', lengthMm: '長さ(mm)', pin8: '8ピン', pin16: '16ピン', recommendedPsuW: '推奨電源(W)', slot: '使うスロット',
    depthNote: '奥行きの根拠', mbNote: 'マザーボードの条件', slotNote: 'スロットの備考', psuNote: '電源の備考',
  };
  var HIDE_SPECS = { market: 1, gpuMmWithFrontRad: 1, includedFanCount: 1, psuFormVerified: 1, pcieShared: 1, encoderVerified: 1 };

  function specValue(k, v) {
    if (v == null || v === '') return null;
    if (k === 'radiators' && typeof v === 'object') return Object.keys(v).map(function (pos) { return ({ front: '前面', top: '天面', rear: '背面', side: '側面', bottom: '底面' })[pos] + ' ' + v[pos].join('/'); }).join('、');
    if (k === 'encoder') return v.length ? v.map(function (c) { return c.toUpperCase(); }).join(' / ') : 'なし';
    if (k === 'cpuFamilies') return v.map(function (f) { var r = S.db.rules.cpuFamilies && S.db.rules.cpuFamilies[f]; return r ? r.label : f; }).join('、');
    if (k === 'igpu' && v === 'none') return 'なし';
    if (k === 'boxCooler' && v === false) return '付属なし';
    if (Array.isArray(v)) return v.join(' / ');
    if (k === 'shape') return ({ mid: 'ミドルタワー', full: 'フルタワー', dual: 'デュアルチャンバー', itx: 'Mini-ITX小型', matx: 'Micro-ATX小型' })[v] || v;
    if (k === 'kind') return ({ nvme: 'NVMe SSD', 'sata-ssd': 'SATA SSD', hdd: 'HDD' })[v] || v;
    if (k === 'type') return ({ air: '空冷', aio: '簡易水冷' })[v] || v;
    return String(v);
  }

  function specTable(p) {
    var rows = Object.keys(p.specs || {}).filter(function (k) { return !HIDE_SPECS[k]; }).map(function (k) {
      var v = specValue(k, p.specs[k]);
      return '<tr><th>' + esc(SPEC_LABELS[k] || k) + '</th>' + (v == null ? '<td class="is-null">情報なし</td>' : '<td>' + esc(v) + '</td>') + '</tr>';
    }).join('');
    var src = p.source
      ? '出典：' + (p.source.url && /^https?:|^\//.test(p.source.url) ? '<a href="' + esc(p.source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.source.label) + '</a>' : esc(p.source.label))
        + (p.source.checkedAt ? '（' + esc(p.source.checkedAt) + '確認）' : '')
      : (p.kind === 'generic' ? '機種を特定しない目安パーツです（製品の仕様ではありません）。' : '出典未登録');
    if (p.specSources) src += '<br>一部の項目（' + esc(Object.keys(p.specSources).map(function (k) { return SPEC_LABELS[k] || k; }).join('・')) + '）は Sippo 既存データ（part-prices.json）';
    if (p.lengthNote) src += '<br>' + esc(p.lengthNote);
    if (p.boxCoolerNote) src += '<br>' + esc(p.boxCoolerNote);
    if (p.gameTierFrom && part(p.gameTierFrom)) src += '<br>ゲーム性能指数は、内蔵GPUの有無以外の仕様が同じ ' + esc(part(p.gameTierFrom).name) + ' の値です。';
    if (p.price) src += '<br>価格：' + priceSource(p.price);
    if (p.guideUrl) src += '<br><a href="' + esc(p.guideUrl) + '">GPU GUIDE で ' + esc(p.name) + ' の詳細を見る</a>';
    return '<table class="pb-spec-table">' + rows + '</table><p class="pb-src">' + src + '</p>';
  }

  /** カードに出す短い価格（金額と価格の種類だけ。いつ時点か・出典は「詳細を見る」の中） */
  function priceCard(p) {
    if (!p.price || !isNum(p.price.value)) return '<div class="pb-card__price pb-card__price--none"><b>価格情報なし</b></div>';
    var pr = p.price;
    var sub = pr.stale ? '少し前の価格・合計に含めません' : (pr.tier === 'reference' ? 'おおまかな目安・合計に含めません' : (TIER_LABEL[pr.tier] || ''));
    return '<div class="pb-card__price" data-tier="' + esc(pr.tier) + '"><b>約' + yen(pr.value) + '</b><small' + (pr.valid ? '' : ' class="pb-price__warn"') + '>' + esc(sub) + '</small></div>';
  }

  /** 詳細フィルター（折りたたみの中）で絞り込んでいる数 */
  function activeFilterCount() {
    var f = S.filters;
    return (f.maker ? 1 : 0) + (f.spec !== '' ? 1 : 0) + (f.priceMax ? 1 : 0) + (f.compatMode === 'ok' ? 1 : 0) + (S.cat === 'gpu' && f.hideUsed ? 1 : 0);
  }

  function renderFilterUi() {
    var n = activeFilterCount();
    $('pbFilterN').textContent = n ? String(n) : '';
    $('pbFilterToggle').setAttribute('aria-expanded', String(!!S.filterOpen));
    $('pbFilterMore').hidden = !S.filterOpen;
    $('pbCompatMode').value = S.filters.compatMode;
    $('pbHideNg').checked = S.filters.compatMode !== 'all';
  }

  function renderList() {
    var f = S.filters, build = cur();
    var hasOthers = Object.keys(build.items).some(function (k) { return k !== S.cat && (build.items[k] || []).length; });
    var statusCache = {};
    // 「まだ選んでいないパーツ」の知らせ（映像出力・クーラー未選択）は、その製品の非対応ではないので
    // カードの判定に入れず、詳細の中にメモとして出す（カテゴリの状態と同じ扱い。pb-flow.js の MISSING_ONLY）
    var missingOnly = Flow.MISSING_ONLY || { display: 1, nocooler: 1 };
    function statusOf(p) {
      if (statusCache[p.id]) return statusCache[p.id];
      var raw = Compat.statusIfAdded(build, S.db, S.cat, p.id);
      var reasons = raw.reasons.filter(function (r) { return !missingOnly[r.id]; });
      var worst = reasons.some(function (r) { return r.status === 'ng'; }) ? 'ng' : (reasons.length ? 'check' : 'ok');
      statusCache[p.id] = { status: worst, reasons: reasons, notes: raw.reasons.filter(function (r) { return missingOnly[r.id]; }) };
      return statusCache[p.id];
    }
    var gpuSel = (build.items.gpu || [])[0];
    var specF = f.spec !== '' && SPEC_FILTERS[S.cat] ? SPEC_FILTERS[S.cat][Number(f.spec)] : null;
    var counts = { ok: 0, check: 0, ng: 0 };
    var hiddenByCompat = 0;
    var sel = selectedIds(S.cat);
    var items = Db.query(S.db, {
      category: S.cat, text: f.text, maker: f.maker, sort: f.sort,
      priceMax: f.priceMax ? Number(f.priceMax) : null,
      hideUsed: S.cat === 'gpu' && f.hideUsed,
      filter: function (p) {
        if (S.cat === 'gpuboard' && gpuSel && p.chip !== gpuSel.id) return false;
        if (specF && !specF.test(p)) return false;
        if (hasOthers) {
          var stt = statusOf(p).status;
          counts[stt] += 1;
          // 選択中の製品は互換性で隠さない（何を選んでいるか分からなくならないように）
          if (sel.indexOf(p.id) >= 0) return true;
          if ((f.compatMode === 'hide-ng' && stt === 'ng') || (f.compatMode === 'ok' && stt !== 'ok')) { hiddenByCompat += 1; return false; }
        }
        return true;
      },
    });
    var total = (S.db.byCategory[S.cat] || []).length;
    var note = '';
    if (S.cat === 'gpuboard' && gpuSel) note = '（選択中のGPU「' + (part(gpuSel.id) ? part(gpuSel.id).name : '') + '」の製品だけ）';
    $('pbHideNgWrap').hidden = !hasOthers;
    $('pbHideNgN').textContent = hiddenByCompat && f.compatMode === 'hide-ng' ? '（' + hiddenByCompat + '件）' : '';
    renderFilterUi();
    $('pbCount').innerHTML = '<b>' + items.length + '件</b>' + esc(' / 全' + total + '件' + note)
      + (hasOthers ? ' <span class="pb-count__st"><span class="pb-st pb-st--ok">対応 ' + counts.ok + '</span><span class="pb-st pb-st--check">要確認 ' + counts.check + '</span><span class="pb-st pb-st--ng">非対応 ' + counts.ng + '</span></span>'
        + (hiddenByCompat && f.compatMode === 'ok' ? ' <span class="pb-count__hidden">対応が確認できない' + hiddenByCompat + '件を隠しています</span>' : '')
        : ' <span class="pb-count__hint">ほかのパーツを選ぶと、組み合わせられるかを表示します</span>');
    if (!items.length) {
      $('pbList').innerHTML = '<li class="pb-msg">' + (S.cat === 'gpuboard' && gpuSel && !hiddenByCompat
        ? 'このGPUのメーカー別製品データはまだ登録されていません。グラボの長さ・補助電源は「要確認」として扱います。'
        : '条件に合うパーツがありません。' + (hiddenByCompat ? '「非対応を隠す」を外すと、組み合わせられない製品も表示します。' : '検索語や絞り込みを変えてください。')) + '</li>';
      return;
    }
    var def = catDef(S.cat);
    // 多いときは最初の分だけ描く（スマホで縦に長くなりすぎない・描画を速く保つ）。選択中の製品は必ず含める
    var shown = items.slice(0, S.listLimit);
    items.slice(S.listLimit).forEach(function (p) { if (sel.indexOf(p.id) >= 0) shown.push(p); });
    var rest = items.length - shown.length;
    $('pbList').innerHTML = shown.map(function (p) {
      var selected = sel.indexOf(p.id) >= 0;
      var st = hasOthers ? statusOf(p) : null;
      var tags = (p.kind === 'generic' ? '<span class="pb-tag pb-tag--generic">機種未指定</span>' : '')
        + (p.specs && p.specs.market === 'used' ? '<span class="pb-tag pb-tag--used">中古向け</span>' : '');
      // 最初に出すのは「選ぶのに必要な仕様」1〜2個だけ（pb-flow.js の cardBrief）
      var brief = Flow.cardBrief(p, S.db).map(function (x) {
        return x.value == null
          ? '<span class="is-null">' + esc(x.label) + ' 情報なし</span>'
          : '<span title="' + esc(x.label) + '">' + esc(x.value) + '</span>';
      }).join('');
      var reason = st && st.status !== 'ok' && st.reasons[0] ? st.reasons[0].message : '';
      var btn;
      if (selected && !def.multi) {
        btn = '<button type="button" class="pb-btn pb-btn--sel" data-remove="' + S.cat + '|' + esc(p.id) + '" aria-label="' + esc(p.name) + 'を外す">✓ 選択中<small>外す</small></button>';
      } else {
        var ng = st && st.status === 'ng';
        btn = '<button type="button" class="pb-btn ' + (ng ? 'pb-btn--ngpick' : 'pb-btn--pick') + '" data-add="' + S.cat + '|' + esc(p.id) + '"'
          + (ng ? ' data-confirm="' + esc('「' + p.name + '」は今の構成と組み合わせられません（' + reason + '）。それでも選びますか？') + '"' : '')
          + ' aria-label="' + esc(p.name + (def.multi ? 'を追加する' : 'を選ぶ')) + '">' + (def.multi ? (selected ? '＋ もう1つ' : '＋ 追加') : '選ぶ') + '</button>';
      }
      var compat = st ? '<span class="pb-st pb-st--' + st.status + '">' + STATUS_LABEL[st.status] + '</span>' : '';
      var why = reason ? '<p class="pb-card__why" data-status="' + st.status + '">' + esc(reason) + (st.reasons.length > 1 ? '<small>ほか' + (st.reasons.length - 1) + '件</small>' : '') + '</p>' : '';
      // 「詳細を見る」：主要スペック・互換性の理由すべて・価格の種類と時点・すべての仕様と出典
      var specs = Flow.cardSpecs(p, S.db).map(function (x) {
        return '<div><dt>' + esc(x.label) + '</dt><dd' + (x.value == null ? ' class="is-null">情報なし' : '>' + esc(x.value)) + '</dd></div>';
      }).join('');
      var reasonsFull = st && st.reasons.length
        ? '<ul class="pb-card__reasons">' + st.reasons.map(function (r) { return '<li data-status="' + r.status + '"><b>' + esc(STATUS_LABEL[r.status]) + '</b> ' + esc(r.label) + '：' + esc(r.message) + '</li>'; }).join('') + '</ul>'
        : (st ? '<p class="pb-card__okline">今の構成と組み合わせられます（登録データでの判定）</p>' : '');
      if (st && st.notes.length) reasonsFull += '<ul class="pb-card__notes">' + st.notes.map(function (r) { return '<li>まだ選んでいないパーツについて：' + esc(r.message) + '</li>'; }).join('') + '</ul>';
      return '<li class="pb-card" data-selected="' + (selected ? 1 : 0) + '"' + (st ? ' data-status="' + st.status + '"' : '') + '>'
        + '<div class="pb-card__row">'
        + '<span class="pb-card__icon" aria-hidden="true">' + ICONS[def.icon] + '</span>'
        + '<div class="pb-card__main">'
        + '<h3 class="pb-card__name">' + esc(p.name) + (selected ? ' <span class="pb-card__badge">選択中</span>' : '') + '</h3>'
        + '<p class="pb-card__brief">' + compat + '<span class="pb-card__maker">' + esc(p.maker) + '</span>' + brief + tags + '</p>'
        + why
        + '</div>'
        + '<div class="pb-card__side">' + priceCard(p) + btn + '</div>'
        + '</div>'
        + '<details class="pb-card__more"><summary>詳細を見る</summary><div class="pb-card__detail">'
        + '<dl class="pb-card__specs">' + specs + '</dl>'
        + reasonsFull
        + '<div class="pb-card__pricebox">' + priceHtml(p) + '</div>'
        + (p.model ? '<p class="pb-card__model">型番：' + esc(p.model) + '</p>' : '')
        + '<details class="pb-card__all"><summary>すべての仕様と出典</summary>' + specTable(p) + '</details>'
        + '</div></details>'
        + '</li>';
    }).join('') + (rest > 0 ? '<li class="pb-more"><button type="button" class="pb-btn" data-action="more">さらに表示（残り' + rest + '件）</button></li>' : '');
  }

  /* ==================================================================
   *  ③ 構成
   * ================================================================== */
  function renderBuildSwitch() {
    var el = $('pbBuildSwitch');
    if (!S.builds.B) { el.innerHTML = ''; el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = ['A', 'B'].map(function (k) {
      return '<button type="button" role="radio" data-build="' + k + '" aria-checked="' + (S.active === k) + '">構成' + k + '</button>';
    }).join('');
  }

  function renderBuild() {
    var build = cur(), calc = S.calc[S.active];
    var nameEl = $('pbName');
    if (doc.activeElement !== nameEl) nameEl.value = build.name || '';
    // 合計
    var pr = calc.score.prices;
    var unpricedNames = pr.unpriced.map(function (u) { return u.name; });
    var refNames = pr.refRows.map(function (r) { return r.name; });
    // 構成に無い必須パーツ（合計の限界として出す）
    var missingCats = Db.CATEGORIES.filter(function (d) { return d.required && !(build.items[d.id] || []).length; }).map(function (d) { return d.short; });
    var notes = ['最近調べた価格（最安値の目安・同等品の相場）だけを足した目安です。今の販売価格とは違うことがあります。'];
    if (refNames.length) notes.push('おおまかな目安しかないパーツ ' + refNames.length + '点（約' + man(pr.refTotal) + '）は合計に含めていません: ' + esc(refNames.join('、')));
    if (unpricedNames.length) notes.push('価格情報がないパーツ ' + unpricedNames.length + '点（合計に含めていません）: ' + esc(unpricedNames.join('、')));
    if (missingCats.length) notes.push('未選択のパーツ: ' + esc(missingCats.join('・')));
    notes.push('パーツを個別に買う場合の目安で、OS（Windows）・組み立て・保証の費用は含みません。PC BUILD CHECK の参考価格（BTO完成品の目安）とは基準が違うため一致しません。');
    if (pr.rows.some(function (r) { return r.price.stale; })) notes.push('調べてから時間がたった価格を含みます。');
    var extra = refNames.length + unpricedNames.length;
    var val = pr.rows.length ? '約' + man(pr.total) + (extra ? '<small class="pb-total__plus">＋価格がわからない' + extra + '点</small>' : '') : '—';
    // 目立たせるのは「何が合計に入っていないか」の1行だけ。残りの注意は折りたたむ
    var lead = missingCats.length || extra ? (missingCats.length ? '未選択：' + esc(missingCats.join('・')) : '') + (missingCats.length && extra ? '／' : '') + (extra ? '価格がわからない' + extra + '点は含みません' : '') : '選んだパーツの価格の合計（目安）です';
    $('pbTotal').innerHTML = '<span class="pb-total__label">価格の合計（目安）' + (S.builds.B ? '（構成' + S.active + '）' : '') + (extra || missingCats.length ? '（一部のパーツだけ）' : '') + '</span>'
      + '<span class="pb-total__val">' + val + '</span>'
      + '<span class="pb-total__note">' + lead + '</span>'
      + '<details class="pb-total__more"><summary>この合計について（OS・組み立て費は含まない など）</summary><ul>' + notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></details>';

    // 互換性サマリー（概要は常に。理由は上位2件だけ、残りは詳細へ）
    var c = calc.compat;
    var sumHtml = '<div class="pb-compat-summary__head"><strong>互換性</strong>';
    if (!c.results.length) sumHtml += '<span class="pb-note">2つ以上のパーツを選ぶと判定します</span></div>';
    else {
      sumHtml += '<span class="pb-st pb-st--' + c.overall + '">' + (c.overall === 'ok' ? 'すべて対応' : (c.overall === 'ng' ? '非対応あり' : '要確認あり')) + '</span>'
        + '<span class="pb-note" style="margin:0">対応 ' + c.summary.ok + ' / 要確認 ' + c.summary.check + ' / 非対応 ' + c.summary.ng + '</span></div>';
      var top = c.results.filter(function (r) { return r.status !== 'ok'; }).slice(0, 2);
      if (top.length) sumHtml += '<ul class="pb-compat-top">' + top.map(function (r) { return '<li data-status="' + r.status + '"><b>' + esc(r.label) + '</b>：' + esc(r.message) + '</li>'; }).join('') + '</ul>';
      sumHtml += '<a class="pb-compat-summary__more" href="#pbCompat" data-show-pane="build">互換性の詳細（' + c.results.length + '項目）を見る</a>';
    }
    $('pbCompatSummary').innerHTML = sumHtml;
    var badge = $('pbTabBadge');
    badge.textContent = c.summary.ng ? String(c.summary.ng) : (c.summary.check ? '!' : (c.results.length ? '✓' : ''));
    badge.setAttribute('data-status', c.overall);

    // 選択中パーツ
    $('pbSelected').innerHTML = Db.CATEGORIES.map(function (def) {
      var arr = build.items[def.id] || [];
      if (!arr.length) {
        var fst = S.flow.states[def.id];
        if (fst.need === 'locked') return '';
        var req = fst.need === 'required' || fst.need === 'recommended';
        return '<li class="pb-sel pb-sel--empty" data-need="' + fst.need + '"><span class="pb-sel__icon" aria-hidden="true">' + ICONS[def.icon] + '</span>'
          + '<div><div class="pb-sel__cat">' + esc(def.label) + '</div><div class="pb-sel__name">未選択 <small class="pb-note">' + (fst.need === 'required' ? '（必須）' : (fst.need === 'recommended' ? '（おすすめ）' : '（任意）')) + (fst.note && !req ? esc(fst.note) : '') + '</small></div></div>'
          + '<button type="button" class="pb-btn pb-btn--sm' + (req ? ' pb-btn--pick' : '') + '" data-goto="' + def.id + '">選ぶ</button></li>';
      }
      return arr.map(function (e) {
        var p = part(e.id);
        if (!p) return '';
        var boardPriced = def.id === 'gpuboard' && calc.score.prices.boardPriced;
        var price = p.price && isNum(p.price.value) && (def.id !== 'gpuboard' || boardPriced)
          ? '約' + yen(p.price.value * (e.qty || 1)) + '（' + (TIER_LABEL[p.price.tier] || '') + (p.price.valid ? '' : '・合計に含まない') + '）'
          : (def.id === 'gpuboard' ? 'GPUの価格に含む' : '価格情報なし');
        if (def.id === 'gpu' && calc.score.prices.boardPriced) price = 'グラボ製品の価格で数えています';
        var qty = def.qty ? '<span class="pb-qty"><button type="button" aria-label="' + esc(p.name) + 'を1つ減らす" data-qty="' + def.id + '|' + esc(p.id) + '|-1">−</button><span>' + (e.qty || 1) + '</span><button type="button" aria-label="' + esc(p.name) + 'を1つ増やす" data-qty="' + def.id + '|' + esc(p.id) + '|1">＋</button></span>' : '';
        var stt = S.flow.states[def.id].state;
        return '<li class="pb-sel" data-state="' + stt + '"><span class="pb-sel__icon" aria-hidden="true">' + ICONS[def.icon] + '</span>'
          + '<div><div class="pb-sel__cat">' + esc(def.label) + (p.kind === 'generic' ? ' <span class="pb-tag pb-tag--generic">機種未指定</span>' : '') + (stt !== 'ok' ? ' <span class="pb-st pb-st--' + stt + '">' + STATUS_LABEL[stt] + '</span>' : '') + '</div>'
          + '<div class="pb-sel__name"><button type="button" data-goto="' + def.id + '" title="この種類の製品を選び直す">' + esc(p.name) + '</button></div>'
          + '<div class="pb-sel__price">' + esc(price) + ' <a class="pb-sel__buy" href="#shop-' + esc(p.id) + '" data-show-pane="build">購入先を見る</a></div></div>'
          + '<div class="pb-sel__ctrl">' + qty + '<button type="button" class="pb-icon-btn" aria-label="' + esc(p.name) + 'を外す" data-remove="' + def.id + '|' + esc(p.id) + '">✕</button></div></li>';
      }).join('');
    }).join('');

    renderCompat(c);
    renderPreview(build);
    renderShops(build);
  }

  function renderCompat(c) {
    var html = '<h3>互換性チェックの詳細</h3>';
    if (c.missing.length) html += '<p class="pb-missing">未選択の必須パーツ：' + esc(c.missing.map(function (id) { return catDef(id).label; }).join('、')) + '</p>';
    if (c.unknownIds.length) html += '<p class="pb-warnings">登録されていないパーツが含まれています：' + esc(c.unknownIds.join(', ')) + '</p>';
    if (!c.results.length) html += '<p class="pb-note">パーツを2つ以上選ぶと、組み合わせを判定します。</p>';
    html += '<ul class="pb-compat-list">' + c.results.map(function (r) {
      return '<li class="pb-compat-item" data-status="' + r.status + '"><div class="pb-compat-item__head"><span class="pb-st pb-st--' + r.status + '">' + STATUS_LABEL[r.status] + '</span>' + esc(r.label) + '</div>'
        + '<p>' + esc(r.message) + '</p>' + (r.note ? '<p class="pb-compat-note">' + esc(r.note) + '</p>' : '') + '</li>';
    }).join('') + '</ul>';
    $('pbCompat').innerHTML = html;
  }

  var RAD_POS_LABEL = { top: '天面', front: '前面', side: '側面', bottom: '底面' };

  /** 模式図に渡す値（登録データだけ。分からない値は null のまま渡し、絵は汎用表現にする） */
  function previewParams(build) {
    function f(cat) { var e = (build.items[cat] || [])[0]; return e ? part(e.id) : null; }
    var cs = f('case'), mb = f('motherboard'), gpu = f('gpu'), board = f('gpuboard'), cooler = f('cooler'), psu = f('psu'), cpu = f('cpu');
    var ram = 0, m2 = 0, sata = 0, sataKinds = [], fans = 0, fanMm = null, exp = 0;
    (build.items.memory || []).forEach(function (e) { var m = part(e.id); if (m && isNum(m.specs.modules)) ram += m.specs.modules * (e.qty || 1); });
    (build.items.storage || []).forEach(function (e) {
      var d = part(e.id); if (!d) return;
      for (var q = 0; q < (e.qty || 1); q++) { if (d.specs.formFactor === 'M.2') m2 += 1; else { sata += 1; sataKinds.push(d.specs.kind); } }
    });
    (build.items.fan || []).forEach(function (e) { fans += e.qty || 1; var fp = part(e.id); if (fp && isNum(fp.specs.sizeMm)) fanMm = fp.specs.sizeMm; });
    (build.items.expansion || []).forEach(function (e) { exp += e.qty || 1; });
    var names = {};
    Db.CATEGORIES.forEach(function (d) {
      var arr = (build.items[d.id] || []).map(function (e) { var x = part(e.id); return x ? x.name + ((e.qty || 1) > 1 ? ' ×' + e.qty : '') : ''; }).filter(Boolean);
      if (arr.length) names[d.id] = arr.join('、');
    });
    if (board) names.gpu = board.name;
    var mbs = mb ? mb.specs : {};
    return {
      caseShape: cs ? cs.specs.shape : 'none', caseFans: cs && isNum(cs.specs.includedFanCount) ? cs.specs.includedFanCount : null, radMounts: cs ? cs.specs.radiators : null,
      mb: !!mb, mbForm: mb ? mbs.formFactor : null, memSlots: mb ? mbs.memorySlots : null,
      // ケースの対応サイズにマザボの規格が無いことがデータで分かるときだけ false（不明なら null）
      mbFits: mb && cs && mbs.formFactor && Array.isArray(cs.specs.supportedMb) ? cs.specs.supportedMb.indexOf(mbs.formFactor) >= 0 : null,
      pcieSlots: mb && isNum(mbs.pcieX16Slots) ? mbs.pcieX16Slots + (isNum(mbs.pcieX1Slots) ? mbs.pcieX1Slots : 0) : null,
      cpu: !!cpu, boxCooler: cpu && typeof cpu.specs.boxCooler === 'string' && cpu.specs.boxCooler ? cpu.specs.boxCooler : null,
      igpu: cpu && cpu.specs.igpu && cpu.specs.igpu !== 'none',
      cooler: cooler ? cooler.specs.type : null, radMm: cooler ? cooler.specs.radiatorMm : null,
      gpu: !!gpu, boardSel: !!board, gpuMm: board ? board.specs.lengthMm : null, caseGpuMm: cs ? cs.specs.maxGpuMm : null,
      gpuFans: board ? board.specs.fans : null, gpuSlots: board ? board.specs.slots : null, pin16: board ? board.specs.pin16 : 0, pin8: board ? board.specs.pin8 : 0,
      psu: !!psu, psuW: psu ? psu.specs.watt : null, psuForm: psu ? psu.specs.formFactor : null, psuDepthMm: psu ? psu.specs.depthMm : null,
      ramModules: ram, m2: m2, sata: sata, sataKinds: sataKinds, fans: fans, fanMm: fanMm, expansion: exp,
      names: names,
      _parts: { cs: cs, board: board, gpu: gpu, cooler: cooler },
    };
  }

  /** 模式図の下に出す補足（登録データから言えることだけ） */
  function previewFacts(pp) {
    var P = pp._parts, out = [];
    if (P.board && isNum(pp.gpuMm) && isNum(pp.caseGpuMm)) {
      var over = pp.gpuMm > pp.caseGpuMm;
      out.push('<li data-status="' + (over ? 'ng' : 'ok') + '">GPUの長さ <b>' + pp.gpuMm + 'mm</b> ／ ケースの上限 ' + pp.caseGpuMm + 'mm' + (over ? '（入りません）' : '') + '</li>');
    } else if (P.board && isNum(pp.gpuMm)) out.push('<li>GPUの長さ <b>' + pp.gpuMm + 'mm</b>（ケースを選ぶと上限と比べます）</li>');
    else if (P.gpu) out.push('<li>GPUの長さは「グラボ製品」を選ぶと絵に反映されます</li>');
    if (pp.cooler === 'aio' && isNum(pp.radMm)) {
      var m = Charts.radMount ? Charts.radMount(pp.radMounts, pp.radMm, pp.caseShape) : { listed: null };
      out.push('<li>簡易水冷 ラジエーター <b>' + pp.radMm + 'mm</b>' + (m.listed ? '（' + RAD_POS_LABEL[m.listed] + 'に付けた場合の例）' : (P.cs ? '（このケースの対応位置にこのサイズがありません）' : '（取り付け位置は一例）')) + '</li>');
    }
    if (P.cs) out.push('<li>ケースファン：' + (isNum(pp.caseFans) ? 'ケース付属 ' + pp.caseFans + '個' : 'ケース付属は情報なし') + (pp.fans ? ' ＋ 追加 ' + pp.fans + '個' : '') + '</li>');
    return out.length ? '<ul class="pb-pv-facts">' + out.join('') + '</ul>' : '';
  }

  var PV_CAPTION = '<p class="pb-preview__cap">※ 模式図（イメージ）です。実際の製品の外観・大きさの比率・取り付け位置とは異なります。GPUの長さだけは、ケースの上限に対する比率で描いています。点線は未選択のパーツ。メーカー製品画像は使っていません。</p>';

  /** 完成イメージ（右列と、スマホのシート）。カテゴリを切り替えたときも呼ぶ（強調の位置が変わる） */
  function renderPreview(build) {
    build = build || cur();
    var pp = previewParams(build);
    // 前回の描画から変わったカテゴリだけ、短い出現の演出をつける（初回・構成A/Bの切り替えでは付けない）
    var sig = {};
    Db.CATEGORIES.forEach(function (d) { sig[d.id] = (build.items[d.id] || []).map(function (e) { return e.id + 'x' + (e.qty || 1); }).join(','); });
    var fresh = {};
    if (S.pvSig && S.pvSig.key === S.active) Object.keys(sig).forEach(function (k) { if (sig[k] && sig[k] !== S.pvSig.sig[k]) fresh[k] = true; });
    if (fresh.gpuboard) fresh.gpu = true;
    S.pvSig = { key: S.active, sig: sig };
    pp.fresh = fresh;
    pp.focus = S.cat;
    var facts = previewFacts(pp);
    $('pbPreview').innerHTML = Charts.preview(pp, { id: 'pvA' }) + facts + PV_CAPTION;
    $('pbPvTag').textContent = S.builds.B ? '構成' + S.active + '・模式図' : '模式図';
    var dlg = $('pbPreviewDialog');
    if (dlg && dlg.open) {
      pp.fresh = {};
      $('pbPreviewSheet').innerHTML = Charts.preview(pp, { id: 'pvS' }) + facts + PV_CAPTION;
      $('pbSheetSum').innerHTML = '<div class="pb-total">' + $('pbTotal').innerHTML + '</div><div class="pb-compat-summary">' + $('pbCompatSummary').innerHTML + '</div>';
    }
  }

  function openPreviewSheet() {
    var dlg = $('pbPreviewDialog');
    if (!dlg) return;
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    renderPreview(cur());
    track('pcb_open_preview', {});
  }

  function renderShops(build) {
    var A = global.SippoAffiliate;
    var html = '<h3>販売サイトで探す</h3>';
    var rows = [];
    Db.CATEGORIES.forEach(function (def) {
      (build.items[def.id] || []).forEach(function (e) {
        var p = part(e.id);
        if (!p) return;
        var affId = affiliateIdFor(p);
        var btns = A && A.isReady && A.isReady() && affId ? A.renderAffiliateButtons(affId, { page: 'pc-builder', placement: 'build-parts', disclosure: false, compact: true }) : '';
        var shopPrices = (p.shops || []).filter(function (s) { return s && s.url && isNum(s.price) && s.checkedAt; }).map(function (s) {
          return '<div class="pb-shop-price">' + esc(s.shop) + '：' + yen(s.price) + '（' + esc(s.checkedAt) + '確認）</div>';
        }).join('');
        if (!btns && !shopPrices) return;
        rows.push('<div class="pb-shop-item" id="shop-' + esc(p.id) + '"><div class="pb-shop-item__name">' + esc(def.short) + '：' + esc(p.name) + '</div>' + shopPrices + btns + '</div>');
      });
    });
    if (!rows.length) {
      html += '<p class="pb-note">パーツを選ぶと、Amazon・楽天市場などで探せるリンクを表示します。</p>';
    } else {
      html += '<p class="pb-note">広告リンクを含みます。リンクの多くは各ショップの検索結果です（特定の製品につながるリンクは、メーカー名・製品名を添えて「商品を見る」「価格を比較」と表示）。PC BUILDER に表示している価格は価格比較サイトで確認した目安で、Amazon・楽天などの販売価格・在庫ではありません。購入前にリンク先で価格と型番を確認してください。</p>' + rows.join('');
    }
    $('pbShops').innerHTML = html;
    if (A && A.bindTracking && A.isReady && A.isReady()) A.bindTracking();
  }

  /* ---------------- アフィリエイト（共通基盤を使う） ---------------- */
  function affiliateIdFor(p) {
    var A = global.SippoAffiliate;
    if (!A || !A.getProduct) return null;
    if (p.affiliateId && A.getProduct(p.affiliateId)) return p.affiliateId;
    var runtime = 'pb-' + p.id;
    return A.getProduct(runtime) ? runtime : null;
  }

  function initAffiliate() {
    var A = global.SippoAffiliate;
    if (!A || !A.init) return;
    A.init().then(function () {
      // 商品マスターに無いパーツは「検索リンクだけ」の商品として実行時に登録する。
      // URLは作らず、キーワード検索（アフィリエイトID付き）に限定する＝誤った商品ページへ送らない。
      S.db.list.forEach(function (p) {
        if (p.category === 'gpu') return;
        if (p.affiliateId && A.getProduct(p.affiliateId)) return;
        // 型番があれば型番で検索する（同名の別容量・別色の商品に着地しにくい）。複数型番の表記（A / B）は先頭だけ
        var model = p.model ? String(p.model).split('/')[0].trim() : '';
        var kw = p.kind === 'generic' ? p.name.replace(/（.*?）/g, '') : (p.maker + ' ' + (model || p.name.replace(/（.*?）/g, '')));
        A.addAffiliateProduct('pb-' + p.id, {
          name: p.name, category: p.category, brand: p.maker,
          amazon: { url: '', asin: '', keyword: kw }, rakuten: { url: '', keyword: kw }, yahoo: { url: '' },
          status: 'search-only',
        });
      });
      renderShops(cur());
    }).catch(function () { /* 購入リンクが出ないだけで本体は動く */ });
  }

  /* ==================================================================
   *  ② 性能
   * ================================================================== */
  function renderPerf() {
    var a = S.calc.A.score, b = S.calc.B ? S.calc.B.score : null;
    doc.querySelectorAll('#pbRes button').forEach(function (btn) { btn.setAttribute('aria-checked', String(btn.getAttribute('data-res') === S.res)); });
    var axes = Score.AXES.map(function (ax) { return { id: ax.id, label: ax.short, a: a.axes[ax.id], b: b ? b.axes[ax.id] : null }; });
    Charts.radar($('pbRadar'), axes, !!b);
    var nameA = S.builds.A.name || '構成A', nameB = b ? (S.builds.B.name || '構成B') : '';
    $('pbLegend').innerHTML = '<span><i></i>' + esc(nameA) + '</span>' + (b ? '<span><i class="b"></i>' + esc(nameB) + '</span>' : '')
      + '<span>＊=参考値（推定を含む）</span><span><i class="na"></i>N/A=評価不可（0点ではありません。その項目をまたぐ部分は塗りません）</span>';
    var act = S.calc[S.active].score, gsel = (cur().items.gpu || [])[0];
    var ins = Flow.insights(act, S.res, gsel ? part(gsel.id) : null);
    $('pbInsights').innerHTML = isEmpty(cur()) ? '<li class="pb-insight" data-kind="info">パーツを選ぶと、この構成の強み・注意点を表示します。</li>'
      : (ins.length ? ins.map(function (x) { return '<li class="pb-insight" data-kind="' + x.kind + '">' + esc(x.text) + '</li>'; }).join('') : '<li class="pb-insight" data-kind="info">今の点数から言える特徴はまだありません。パーツを足すと更新されます。</li>')
      + (S.builds.B ? '<li class="pb-insight" data-kind="info">上の説明は編集中の構成' + S.active + 'についてです。</li>' : '');

    $('pbAxes').innerHTML = Score.AXES.map(function (ax) {
      var sa = a.axes[ax.id], sb = b ? b.axes[ax.id] : null;
      var va = isNum(sa.score) ? sa.score : null, vb = sb && isNum(sb.score) ? sb.score : null;
      var diff = va != null && vb != null ? vb - va : null;
      var label = ax.id === 'game' || ax.id === 'stream' ? ax.label + '（' + RES_LABEL[S.res] + '）' : ax.label;
      return '<li class="pb-axis"><div class="pb-axis__row"><div class="pb-axis__name">' + esc(label)
        + ' <span class="pb-grade pb-grade--' + sa.grade + '">' + GRADE_LABEL[sa.grade] + '</span></div>'
        + '<div class="pb-axis__vals"><span class="pb-axis__val' + (va == null ? ' is-na' : '') + '">' + (va == null ? 'N/A' : va) + '</span>'
        + (b ? '<span class="pb-axis__val pb-axis__val--b' + (vb == null ? ' is-na' : '') + '">' + (vb == null ? 'N/A' : vb) + '</span>' : '')
        + (diff != null ? '<span class="pb-axis__diff ' + (diff > 0 ? 'up' : (diff < 0 ? 'down' : '')) + '">B' + (diff > 0 ? '+' : '') + diff + '</span>' : '')
        + '</div></div>'
        + '<div class="pb-axis__bar" aria-hidden="true"><span style="width:' + (va || 0) + '%"></span>' + (b ? '<span class="b" style="width:' + (vb || 0) + '%"></span>' : '') + '</div>'
        + (sa.reasons && sa.reasons.length ? '<p class="pb-axis__why">' + esc(sa.reasons.join(' / ')) + '</p>' : '')
        + '</li>';
    }).join('');
    renderDetail();
  }

  /** スマホ上部のバー：必須パーツの数・ゲーム性能・合計（覆わないよう1行に収める） */
  function renderMobileBar() {
    var pr = S.flow ? S.flow.progress : { done: 0, total: 0 };
    var sc = S.calc[S.active].score;
    $('pbMtParts').textContent = pr.done + '/' + pr.total;
    $('pbMtPerf').textContent = isNum(sc.axes.game.score) ? 'ゲーム ' + sc.axes.game.score : '—';
    // 合計に入っていないパーツ（目安しかない・価格情報なし）があれば「〜」を付け、全パーツ込みの金額に見せない（2026-11-22）
    var mtExtra = sc.prices.refRows.length + sc.prices.unpriced.filter(function (u) { return u.category !== 'gpuboard' || sc.prices.boardPriced; }).length;
    $('pbMtBuild').textContent = sc.prices.rows.length ? '約' + man(sc.prices.total) + (mtExtra ? '〜' : '') : '—';
    $('pbMtBuild').title = sc.prices.rows.length && mtExtra ? '価格がわからない' + mtExtra + '点を除いた合計' : '';
    var n = 0;
    Object.keys(cur().items).forEach(function (k) { n += (cur().items[k] || []).length; });
    $('pbMtPv').textContent = n ? n + '点' : '見る';
  }

  var DETAIL_TABS = [
    { id: 'res', label: '解像度別' },
    { id: 'cpugpu', label: 'CPU・GPU' },
    { id: 'power', label: '消費電力' },
    { id: 'mem', label: 'メモリ・VRAM' },
    { id: 'price', label: '価格内訳' },
    { id: 'budget', label: '予算±' },
    { id: 'compare', label: 'A/B比較' },
  ];

  function renderDetail() {
    $('pbDetailTabs').innerHTML = DETAIL_TABS.map(function (t) {
      return '<button type="button" role="tab" data-detail="' + t.id + '" aria-selected="' + (S.detailTab === t.id) + '">' + esc(t.label) + '</button>';
    }).join('');
    var a = S.calc.A.score, b = S.calc.B ? S.calc.B.score : null;
    var cmp = !!b, html = '';
    switch (S.detailTab) {
      case 'res':
        html = Charts.bars(['fhd', 'wqhd', '4k'].map(function (r) {
          return { label: RES_LABEL[r] + 'ゲーム', a: a.gameByRes[r].score, b: b ? b.gameByRes[r].score : null, unit: '点' };
        }), { compare: cmp })
          + '<p class="pb-note">同じ構成でも解像度が上がるほどGPUの負担が増え、点数が下がります。75点前後が「その解像度を主用途として検討できる」目安です。</p>'
          + '<p class="pb-msg">ゲーム別のFPSは、Sippoに実測データが無いため表示していません（推測の数値を作らないため）。'
          + (S.importInfo && S.importInfo.game ? ' <a href="' + esc(S.importInfo.game.url) + '">' + esc(S.importInfo.game.title) + ' の必要スペックと解像度別の目安</a>はGAME PC GUIDEで確認できます。' : ' ゲームごとの必要スペックは <a href="/game-pc-guide/">GAME PC GUIDE</a> で確認できます。') + '</p>';
        break;
      case 'cpugpu':
        html = Charts.bars([
          { label: 'GPU描画性能', a: a.detail.gpuRaster, b: b ? b.detail.gpuRaster : null, unit: '' },
          { label: 'CPUゲーム性能', a: a.detail.cpuGame, b: b ? b.detail.cpuGame : null, unit: '' },
          { label: 'CPUマルチ（推定）', a: a.detail.cpuMt, b: b ? b.detail.cpuMt : null, unit: '' },
        ], { compare: cmp })
          + '<p class="pb-note">GPU描画性能＝GPU GUIDEの描画性能指数（RTX 5090＝100）。CPUゲーム性能＝PC UPGRADEのCPU性能指数。CPUマルチ＝コア数×クロックからの推定（16コア32スレッド5.7GHz＝100）。「—」は値が未登録です。</p>';
        break;
      case 'power':
        html = powerDetail(S.calc.A, S.builds.A, 'A') + (b ? powerDetail(S.calc.B, S.builds.B, 'B') : '');
        break;
      case 'mem':
        html = Charts.bars([
          { label: 'メモリ', a: a.detail.memoryGB, b: b ? b.detail.memoryGB : null, unit: 'GB', max: 128, marker: 32, markerLabel: '32GB' },
          { label: 'VRAM', a: a.detail.vram, b: b ? b.detail.vram : null, unit: 'GB', max: 32, marker: 12, markerLabel: '12GB' },
        ], { compare: cmp }) + '<p class="pb-note">白い線はメモリ32GB・VRAM12GB（WQHD以上の高画質で余裕が出やすい目安）。</p>';
        break;
      case 'price':
        html = priceDetail(a.prices, 'A') + (b ? priceDetail(b.prices, 'B') : '');
        break;
      case 'budget':
        html = budgetDetail();
        break;
      case 'compare':
        html = compareDetail();
        break;
    }
    $('pbDetail').innerHTML = html;
  }

  function powerDetail(calc, build, key) {
    var p = calc.compat.power;
    var psuE = (build.items.psu || [])[0];
    var psu = psuE ? part(psuE.id) : null;
    var w = psu && isNum(psu.specs.watt) ? psu.specs.watt : null;
    var watt = calc.compat.results.filter(function (r) { return r.id === 'psuwatt'; })[0];
    var official = watt && watt.officialPsuW;
    var title = S.builds.B ? '<strong>構成' + key + '</strong>' : '';
    if (!(build.items.cpu || []).length) return '<p class="pb-msg">' + title + ' CPUを選ぶと推定消費電力を表示します。</p>';
    var segs = [
      { label: 'CPU', value: p.cpuW || 0, color: '#38bdf8' },
      { label: 'GPU', value: p.gpuW || 0, color: '#818cf8' },
      { label: 'その他', value: p.otherW, color: '#64748b' },
    ];
    var html = '<div style="margin-bottom:12px">' + title
      + Charts.stack(segs, Math.max(p.totalW, w || 0), { aria: '推定消費電力の内訳', format: function (v) { return Math.round(v) + 'W'; } })
      + Charts.bars([{ label: '推定負荷', a: Math.round(p.totalW), unit: 'W', max: Math.max(w || 0, official || 0, p.totalW) * 1.1, marker: w, markerLabel: '電源容量', bText: '' }])
      + '<p class="pb-note">' + (w ? '電源容量 ' + w + 'W（白線）' : '電源未選択') + (official ? '／GPUメーカー推奨 ' + official + 'W以上' : '') + (p.complete ? '' : '／CPUまたはGPUの消費電力が未登録のため、合計は分かっている分だけです')
      + '。' + esc(p.note) + '</p></div>';
    return html;
  }

  function priceDetail(prices, key) {
    var title = S.builds.B ? '<strong>構成' + key + '</strong> ' : '';
    var unpriced = prices.unpriced.filter(function (u) { return u.category !== 'gpuboard' || prices.boardPriced; });
    if (!prices.rows.length && !prices.refRows.length) return '<p class="pb-msg">' + title + '価格がわかるパーツがまだありません。</p>';
    var byCat = {};
    prices.rows.forEach(function (r) { byCat[r.category] = (byCat[r.category] || 0) + r.value; });
    var segs = Object.keys(byCat).map(function (k) { return { label: catDef(k).short, value: byCat[k], color: PRICE_COLORS[k] || PRICE_COLORS.gpu || '#94a3b8' }; });
    var cost = S.calc[key] && S.calc[key].score.axes.cost;
    var steps = cost && cost.sensitivity && cost.sensitivity.steps;
    function row(r, inTotal) {
      return '<tr' + (inTotal ? '' : ' class="is-ref"') + '><td>' + esc(r.name) + (r.qty > 1 ? ' ×' + r.qty : '') + '</td><td class="num">' + yen(r.value) + '</td><td><b>' + esc(TIER_LABEL[r.price.tier] || '') + '</b>' + (inTotal ? '' : '（合計に含まない）') + '<br>' + priceSource(r.price) + (r.price.stale ? '<br><span class="pb-price__warn">調べてから' + esc(r.price.ageDays) + '日たった価格です</span>' : '') + '</td></tr>';
    }
    return '<div style="margin-bottom:12px">' + title + '価格の合計（目安） 約' + man(prices.total)
      + (prices.refRows.length || unpriced.length ? '（おおまかな目安しかないもの・価格情報がないもの ' + (prices.refRows.length + unpriced.length) + '点を除く）' : '')
      + (segs.length ? Charts.stack(segs, prices.total, { aria: '価格の内訳', format: function (v) { return '約' + man(v); } }) : '')
      + '<table class="pb-table" style="margin-top:8px"><thead><tr><th>パーツ</th><th class="num">価格</th><th>価格の種類・調べた日・出典</th></tr></thead><tbody>'
      + prices.rows.map(function (r) { return row(r, true); }).join('')
      + prices.refRows.map(function (r) { return row(r, false); }).join('')
      + unpriced.map(function (u) { var why = suspendedNote(u.category); return '<tr class="is-ref"><td>' + esc(u.name) + '</td><td class="num">—</td><td>価格情報なし' + (why ? '（' + esc(why) + '）' : '') + '</td></tr>'; }).join('')
      + '</tbody></table>'
      + '<p class="pb-note">最安値の目安＝同じ型番の製品の、価格比較サイトでの最安値。同等品の相場＝同じ種類・容量（GPUは同じチップ）の製品の最安値の真ん中の値。おおまかな目安＝いつの価格かわからない目安で、合計とコスパには含めません。いずれも価格比較サイトで手で調べた値で、Amazon・楽天などの今の販売価格ではありません。</p>'
      + (steps ? '<table class="pb-table" style="margin-top:8px"><thead><tr><th>合計が変わったとき</th><th class="num">コスパ</th></tr></thead><tbody>'
        + steps.slice().reverse().map(function (x) { return '<tr><td>' + Math.round(x.ratio * 100) + '%上がる</td><td class="num">' + x.up + '点</td></tr>'; }).join('')
        + '<tr><td><b>いま</b></td><td class="num"><b>' + cost.score + '点</b></td></tr>'
        + steps.map(function (x) { return '<tr><td>' + Math.round(x.ratio * 100) + '%下がる</td><td class="num">' + x.down + '点</td></tr>'; }).join('')
        + '</tbody></table><p class="pb-note">コスパは価格に反比例するので、価格が大きく動く時期は点数も大きく動きます（100点で頭打ち）。</p>' : '')
      + '</div>';
  }

  function suspendedNote(category) {
    var p = S.db.rules.pricing && S.db.rules.pricing.suspendFallback;
    return p && typeof p[category] === 'string' ? '既存の目安価格は実売と大きく違うため使っていません' : '';
  }

  function budgetDetail() {
    var build = cur();
    var alts = Score.gpuAlternatives(build, S.db, S.res, 2);
    if (!(build.items.gpu || []).length) return '<p class="pb-msg">GPUを選ぶと、予算を上下させたとき（GPUを近い価格帯に替えたとき）の違いを表示します。</p>';
    if (!alts.length) return '<p class="pb-msg">最近調べた価格があるGPUどうしだけで比べています。このGPU、または比べる候補の価格がわからないため表示できません。</p>';
    var base = S.calc[S.active].score.axes.game.score;
    return '<p class="pb-note" style="margin-top:0">GPUだけを価格が近い新品GPUに替えた場合の、' + RES_LABEL[S.res] + 'ゲーム性能の変化です（今：' + (isNum(base) ? base + '点' : '評価不可') + '）。</p>'
      + '<table class="pb-table"><thead><tr><th>GPU</th><th class="num">予算の差</th><th class="num">ゲーム性能</th><th></th></tr></thead><tbody>'
      + alts.map(function (x) {
        var d = x.scoreDiff;
        return '<tr><td>' + esc(x.name) + '</td><td class="num ' + (x.priceDiff > 0 ? 'down' : 'up') + '">' + (x.priceDiff > 0 ? '+' : '−') + man(Math.abs(x.priceDiff)) + '</td>'
          + '<td class="num">' + (isNum(x.score) ? x.score + '点' : '—') + (isNum(d) ? ' <span class="' + (d > 0 ? 'up' : (d < 0 ? 'down' : '')) + '">(' + (d > 0 ? '+' : '') + d + ')</span>' : '') + '</td>'
          + '<td><button type="button" class="pb-btn pb-btn--sm" data-add="gpu|' + esc(x.id) + '">替える</button></td></tr>';
      }).join('') + '</tbody></table>'
      + '<p class="pb-note">価格はGPUチップごとの相場で比べています。価格がわからないGPUは候補に入れていません。100点で頭打ちになるため、上位GPU同士の差は小さく見えます。</p>';
  }

  function compareDetail() {
    if (!S.builds.B) return '<p class="pb-msg">「⇄ 構成Bと比較」を押すと、今の構成をコピーした構成Bを作れます。パーツを替えて、性能・価格・互換性の差を比べられます。</p>';
    var A = S.builds.A, B = S.builds.B, sa = S.calc.A.score, sb = S.calc.B.score;
    var rows = Db.CATEGORIES.map(function (def) {
      function names(b) { return (b.items[def.id] || []).map(function (e) { var p = part(e.id); return p ? p.name + (e.qty > 1 ? ' ×' + e.qty : '') : e.id; }).join('、') || '—'; }
      var na = names(A), nb = names(B);
      if (na === '—' && nb === '—') return '';
      return '<tr' + (na !== nb ? ' style="background:rgba(245,165,36,0.06)"' : '') + '><th>' + esc(def.short) + '</th><td>' + esc(na) + '</td><td>' + esc(nb) + '</td></tr>';
    }).join('');
    var axes = Score.AXES.map(function (ax) {
      var x = sa.axes[ax.id].score, y = sb.axes[ax.id].score;
      var d = isNum(x) && isNum(y) ? y - x : null;
      return '<tr><th>' + esc(ax.short) + '</th><td class="num">' + (isNum(x) ? x : '評価不可') + '</td><td class="num">' + (isNum(y) ? y : '評価不可') + '</td><td class="num ' + (d > 0 ? 'up' : (d < 0 ? 'down' : '')) + '">' + (d == null ? '—' : (d > 0 ? '+' : '') + d) + '</td></tr>';
    }).join('');
    var pd = sb.prices.total - sa.prices.total;
    return '<table class="pb-table"><thead><tr><th></th><th>' + esc(A.name || '構成A') + '</th><th>' + esc(B.name || '構成B') + '</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<table class="pb-table" style="margin-top:10px"><thead><tr><th>項目</th><th class="num">A</th><th class="num">B</th><th class="num">差（B−A）</th></tr></thead><tbody>' + axes
      + '<tr><th>価格の合計（目安）</th><td class="num">' + man(sa.prices.total) + '</td><td class="num">' + man(sb.prices.total) + '</td><td class="num ' + (pd > 0 ? 'down' : 'up') + '">' + (pd > 0 ? '+' : (pd < 0 ? '−' : '')) + man(Math.abs(pd)) + '</td></tr>'
      + '<tr><th>互換性</th><td class="num">' + STATUS_LABEL[S.calc.A.compat.overall] + '</td><td class="num">' + STATUS_LABEL[S.calc.B.compat.overall] + '</td><td></td></tr>'
      + '</tbody></table><p class="pb-note">価格は最近調べた価格だけの合計です（おおまかな目安しかないパーツ・価格情報がないパーツは含みません）。</p>';
  }

  /* ==================================================================
   *  そのほかの描画
   * ================================================================== */
  function renderPresets() {
    var el = $('pbPresetList');
    if (!S.presets.length) { $('pbPresets').hidden = true; return; }
    el.innerHTML = S.presets.map(function (p) {
      return '<button type="button" class="pb-preset" data-preset="' + esc(p.id) + '">' + esc(p.name) + '<small>' + esc(p.desc) + '</small></button>';
    }).join('');
  }

  function renderScoreHelp() {
    var el = $('pbScoreHelp');
    if (!el) return;
    el.innerHTML = Score.AXES.map(function (ax) { return '<div class="pb-score-card"><strong>' + esc(ax.label) + '</strong>' + esc(ax.help) + '</div>'; }).join('');
  }

  function applyPreset(id) {
    var p = S.presets.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var items = {};
    Object.keys(p.items).forEach(function (cat) {
      items[cat] = p.items[cat].filter(function (e) { return S.db.byId[e.id]; }).map(function (e) { return { id: e.id, qty: e.qty || 1 }; });
    });
    S.builds[S.active] = { name: p.name, items: items };
    if (p.res) S.res = p.res;
    track('pcb_preset', { preset: id });
    toast('「' + p.name + '」を読み込みました');
    update();
  }

  function bump(el) {
    if (!el) return;
    el.classList.remove('is-bump');
    void el.offsetWidth; // 連続で押したときも演出をやり直す
    el.classList.add('is-bump');
  }

  var toastTimer = 0;
  function toast(msg) {
    var el = $('pbToast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  }

  function track(name, paramsObj) {
    try { if (typeof global.gtag === 'function') global.gtag('event', name, paramsObj || {}); } catch (e) { /* 計測は失敗しても無視 */ }
  }

  /* ---------------- 保存・共有 ---------------- */
  function shareUrl() {
    var q = Codec.toQuery(S.builds.A, { name: S.builds.A.name, res: S.res, compare: S.builds.B && !isEmpty(S.builds.B) ? S.builds.B : null, compareName: S.builds.B ? S.builds.B.name : '' });
    return { url: global.location.origin + global.location.pathname + '?' + q.query, tooLong: q.tooLong };
  }

  function copyShare() {
    if (isEmpty(S.builds.A)) { toast('パーツを選んでから共有してください'); return; }
    var s = shareUrl();
    var done = function () { toast(s.tooLong ? 'URLをコピーしました（長いURLです。一部のSNSでは途中で切れる場合があります）' : '共有URLをコピーしました'); };
    track('pcb_share', {});
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard.writeText(s.url).then(done, function () { global.prompt('このURLをコピーしてください', s.url); });
    } else {
      global.prompt('このURLをコピーしてください', s.url);
    }
  }

  function saveCurrent() {
    var b = cur();
    if (isEmpty(b)) { toast('パーツを選んでから保存してください'); return; }
    var rec = Codec.saveBuild({ id: b.savedId, name: b.name || '名前のない構成', res: S.res, build: b });
    if (rec) { b.savedId = rec.id; track('pcb_save', {}); toast('「' + rec.name + '」をこのブラウザに保存しました'); }
    else toast('保存できませんでした（ブラウザの設定で保存が無効になっている可能性があります）');
  }

  function openSaved() {
    var dlg = $('pbSavedDialog');
    var list = Codec.loadSaved();
    $('pbSavedList').innerHTML = list.length ? '<div class="pb-saved">' + list.map(function (r) {
      var n = 0;
      Object.keys(r.build.items || {}).forEach(function (k) { n += (r.build.items[k] || []).length; });
      return '<div class="pb-saved__row"><div><strong>' + esc(r.name) + '</strong><small>' + esc(String(r.savedAt).slice(0, 16).replace('T', ' ')) + ' · ' + n + 'パーツ</small></div>'
        + '<div class="pb-saved__btns"><button type="button" class="pb-btn pb-btn--sm" data-load="' + esc(r.id) + '|A">開く</button>'
        + '<button type="button" class="pb-btn pb-btn--sm" data-load="' + esc(r.id) + '|B">構成Bとして比較</button>'
        + '<button type="button" class="pb-btn pb-btn--sm pb-btn--ghost" data-delete-saved="' + esc(r.id) + '">削除</button></div></div>';
    }).join('') + '</div>' : '<p class="pb-msg">まだ保存した構成はありません。</p>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }

  function loadSaved(id, slotKey) {
    var r = Codec.loadSaved().filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    var items = {};
    Object.keys(r.build.items || {}).forEach(function (cat) {
      if (!Db.CATEGORY_MAP[cat]) return;
      items[cat] = (r.build.items[cat] || []).filter(function (e) { return e && S.db.byId[e.id]; });
    });
    var dropped = Object.keys(r.build.items || {}).reduce(function (n, cat) { return n + (r.build.items[cat] || []).filter(function (e) { return !e || !S.db.byId[e.id]; }).length; }, 0);
    S.builds[slotKey] = { name: r.name, items: items, savedId: r.id };
    S.active = slotKey;
    if (r.res && RES_LABEL[r.res]) S.res = r.res;
    var dlg = $('pbSavedDialog');
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
    toast('「' + r.name + '」を開きました' + (dropped ? '（登録が無くなったパーツ ' + dropped + '件を除外）' : ''));
    update();
  }

  function toggleCompare() {
    if (!S.builds.B) {
      S.builds.B = { name: (S.builds.A.name ? S.builds.A.name + 'のコピー' : '構成B'), items: JSON.parse(JSON.stringify(S.builds.A.items)) };
      S.active = 'B';
      S.detailTab = 'compare';
      if ($('pbDetailBox')) $('pbDetailBox').open = true;
      toast('構成Bを作りました。パーツを替えて比べてみましょう');
    } else {
      if (!global.confirm('構成Bを閉じますか？（構成Aはそのまま残ります）')) return;
      S.builds.B = null;
      S.active = 'A';
    }
    update();
  }

  function showPane(name) {
    $('pbApp').setAttribute('data-pane', name);
    doc.querySelectorAll('.pb-mobile-tabs button').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-pane') === name)); });
    // 切り替えた内容が画面外にあると「何も起きない」ように見えるので、パネルの先頭へ
    var tabs = doc.querySelector('.pb-mobile-tabs');
    if (tabs && global.getComputedStyle(tabs).display !== 'none') {
      var top = $('pbApp').getBoundingClientRect().top + global.pageYOffset - tabs.offsetHeight - 70;
      if (global.pageYOffset > top || $('pbApp').getBoundingClientRect().top > global.innerHeight * 0.6) global.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    }
  }

  /* ==================================================================
   *  イベント
   * ================================================================== */
  function bindEvents() {
    doc.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target : e.target.parentElement;
      var el;
      if ((el = t.closest('[data-cat]')) && el.classList.contains('pb-cat')) { S.cat = el.getAttribute('data-cat'); S.listLimit = 12; S.filters.text = ''; $('pbSearch').value = ''; renderCats(); renderList(); renderPreview(); return; }
      if ((el = t.closest('[data-add]'))) {
        // 非対応の製品はうっかり選ばないよう、理由を見せて確認する（選ぶこと自体はできる）
        var cf = el.getAttribute('data-confirm');
        if (cf && !global.confirm(cf)) return;
        var a = el.getAttribute('data-add').split('|'); addPart(a[0], a[1]); return;
      }
      if ((el = t.closest('[data-remove]'))) { var r = el.getAttribute('data-remove').split('|'); removePart(r[0], r[1]); return; }
      if ((el = t.closest('[data-qty]'))) { var q = el.getAttribute('data-qty').split('|'); setQty(q[0], q[1], Number(q[2])); return; }
      if ((el = t.closest('[data-goto]'))) {
        if (el.tagName === 'A') e.preventDefault();
        closeDialogOf(el);
        S.cat = el.getAttribute('data-goto'); S.filters.text = ''; $('pbSearch').value = ''; S.listLimit = 12;
        showPane('parts'); renderCats(); renderList(); renderPreview();
        var top = $('pane-parts').getBoundingClientRect().top;
        if (top < 0 || top > global.innerHeight * 0.7) $('pane-parts').scrollIntoView({ block: 'start' });
        return;
      }
      if ((el = t.closest('[data-show-pane]'))) {
        var href = el.getAttribute('href') || '';
        var target = href.charAt(0) === '#' ? doc.getElementById(href.slice(1)) : null;
        if (target) e.preventDefault();
        closeDialogOf(el);
        showPane(el.getAttribute('data-show-pane'));
        if (target && target.closest('details')) target.closest('details').open = true;
        if (target) { target.scrollIntoView({ block: 'start', behavior: 'instant' }); try { global.history.replaceState(null, '', global.location.pathname + global.location.search + href); } catch (er) { /* 無視 */ } }
        return;
      }
      if ((el = t.closest('[data-res]'))) { S.res = el.getAttribute('data-res'); update(); return; }
      if ((el = t.closest('[data-build]')) && el.closest('#pbBuildSwitch')) { S.active = el.getAttribute('data-build'); update(); return; }
      if ((el = t.closest('[data-detail]'))) { S.detailTab = el.getAttribute('data-detail'); renderDetail(); return; }
      if ((el = t.closest('[data-preset]'))) { applyPreset(el.getAttribute('data-preset')); return; }
      if ((el = t.closest('[data-game-build]'))) { applyGameBuild(Number(el.getAttribute('data-game-build'))); return; }
      if ((el = t.closest('[data-load]'))) { var l = el.getAttribute('data-load').split('|'); loadSaved(l[0], l[1]); return; }
      if ((el = t.closest('[data-delete-saved]'))) { Codec.deleteSaved(el.getAttribute('data-delete-saved')); openSaved(); return; }
      if ((el = t.closest('[data-close]'))) { var d = el.closest('dialog'); if (d && d.close) d.close(); return; }
      if ((el = t.closest('.pb-mobile-tabs [data-pane]'))) { showPane(el.getAttribute('data-pane')); return; }
      if ((el = t.closest('[data-action]'))) {
        var act = el.getAttribute('data-action');
        if (act === 'save') saveCurrent();
        else if (act === 'share') copyShare();
        else if (act === 'saved') openSaved();
        else if (act === 'compare') toggleCompare();
        else if (act === 'reset') resetBuild();
        else if (act === 'no-gpu') { cur().items.gpu = []; cur().items.gpuboard = []; S.skip.gpu = true; toast('GPUを外しました（内蔵GPUで映像を出す構成）'); update(); }
        else if (act === 'more') { S.listLimit += 24; renderList(); }
        else if (act === 'skip-gpu') { S.skip.gpu = true; refreshFlow(); S.cat = S.flow.next || 'motherboard'; toast('GPUなしで進みます（あとから「GPU」で選べます）'); update(); }
        else if (act === 'close-import') { S.importInfo = null; S.warnings = []; renderImport(); }
        else if (act === 'open-preview') openPreviewSheet();
        else if (act === 'clear-filters') { clearFilters(); }
      }
    });
    var searchTimer = 0;
    $('pbSearch').addEventListener('input', function (e) { clearTimeout(searchTimer); var v = e.target.value; searchTimer = setTimeout(function () { S.filters.text = v; S.listLimit = 12; renderList(); }, 120); });
    $('pbMaker').addEventListener('change', function (e) { S.filters.maker = e.target.value; S.listLimit = 12; renderList(); });
    $('pbSort').addEventListener('change', function (e) { S.filters.sort = e.target.value; S.listLimit = 12; renderList(); });
    $('pbPriceMax').addEventListener('change', function (e) { S.filters.priceMax = e.target.value; S.listLimit = 12; renderList(); });
    $('pbSpec').addEventListener('change', function (e) { S.filters.spec = e.target.value; S.listLimit = 12; renderList(); });
    $('pbCompatMode').addEventListener('change', function (e) { S.filters.compatMode = e.target.value; S.listLimit = 12; renderList(); });
    $('pbHideNg').addEventListener('change', function (e) { S.filters.compatMode = e.target.checked ? 'hide-ng' : 'all'; S.listLimit = 12; renderList(); });
    $('pbFilterToggle').addEventListener('click', function () { S.filterOpen = !S.filterOpen; renderFilterUi(); });
    // 「#pbResults」など折りたたみの中へのページ内リンクは、着地先を開いてから移動する
    global.addEventListener('hashchange', function () { var t = global.location.hash && doc.getElementById(global.location.hash.slice(1)); if (t && t.closest && t.closest('details')) t.closest('details').open = true; });
    $('pbHideUsed').addEventListener('change', function (e) { S.filters.hideUsed = e.target.checked; renderList(); });
    // 完成イメージのシート：外側（背景）を押しても閉じる
    $('pbPreviewDialog').addEventListener('click', function (e) {
      if (e.target !== e.currentTarget) return;
      var r = e.currentTarget.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialogOf(e.target);
    });
    $('pbName').addEventListener('input', function (e) { cur().name = Codec.cleanName(e.target.value); clearTimeout(urlTimer); urlTimer = setTimeout(function () { syncUrl(); renderPerfLegendOnly(); }, 300); });
  }

  /** ダイアログの中のボタン（パーツを選び直す・互換性の詳細へ）は、ダイアログを閉じてから動かす */
  function closeDialogOf(el) {
    var d = el && el.closest ? el.closest('dialog') : null;
    if (d && d.open) { if (d.close) d.close(); else d.removeAttribute('open'); }
  }

  function clearFilters() {
    S.filters.maker = ''; S.filters.spec = ''; S.filters.priceMax = ''; S.filters.hideUsed = false; S.filters.compatMode = 'hide-ng';
    $('pbMaker').value = ''; $('pbSpec').value = ''; $('pbPriceMax').value = ''; $('pbHideUsed').checked = false;
    S.listLimit = 12;
    renderList();
  }

  function renderPerfLegendOnly() {
    var b = S.builds.B;
    $('pbLegend').innerHTML = '<span><i></i>' + esc(S.builds.A.name || '構成A') + '</span>' + (b ? '<span><i class="b"></i>' + esc(b.name || '構成B') + '</span>' : '') + '<span>＊=参考値（推定を含む）</span><span><i class="na"></i>N/A=評価不可（0点ではありません）</span>';
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start);
  else start();
})(typeof window !== 'undefined' ? window : this);
