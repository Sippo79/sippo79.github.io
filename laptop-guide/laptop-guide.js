/* =====================================================================
 *  LAPTOP GUIDE（ノートPC 性能比較） — 画面ロジック
 *  依存ライブラリなし。データは data/laptops.js（window.LAPTOP_GUIDE_DATA）。
 *
 *  採点・表示の約束
 *   - 比較バー＋差の％を出すのは「同じベンチマーク・版・条件・種別・
 *     サンプル区分」の実測スコアが2台以上そろったときだけ。
 *   - それ以外のスコアは値と条件を文字で示し「比較対象外」とする。
 *   - null は「掲載なし」。推測で埋めない。
 *   - 重さ・メモリ・SSD などメーカー仕様の差は、数値の差を文字で示す
 *     （重さは比較バーでも示す）。
 *   - GPUチップの目安（UL Solutions）は機種の実測とは別枠。勝敗・％は出さない。
 *   - 色だけに頼らず、▲記号と文字で「最も○○」を示す。
 * ===================================================================== */
(function () {
  'use strict';

  var DATA = window.LAPTOP_GUIDE_DATA;
  var root = document.getElementById('compare-root');
  if (!DATA || !Array.isArray(DATA.laptops)) {
    if (root) root.innerHTML = '<div class="empty"><p class="empty__title">データを読み込めませんでした</p><p>data/laptops.js が同じフォルダにあるか確認してください。</p></div>';
    return;
  }

  var MAX = 3;
  var ALL = DATA.laptops;
  var BY_ID = {};
  ALL.forEach(function (l) { BY_ID[l.id] = l; });
  var CPU_REF = DATA.cpuModelReference || { models: {} };
  var CHIPS = (DATA.gpuChipReference && DATA.gpuChipReference.chips) || [];
  var CHIP_BY_ID = {};
  CHIPS.forEach(function (c) { CHIP_BY_ID[c.id] = c; });

  var USES = {
    work: '仕事・学業',
    mobile: '持ち運び',
    game: 'ゲーム',
    video: '動画編集'
  };
  var KIND_LABEL = {
    measured: '実測',
    'part-reference': 'パーツ目安',
    spec: 'メーカー仕様',
    sample: 'サンプル'
  };

  var state = {
    use: null,
    q: '',
    fUse: '',
    fGpu: '',
    fWeight: '',
    fMem: '',
    fYear: '',
    selected: [],
    diffOnly: false,
    caseId: null,
    restoreNote: ''
  };

  /* ------------------------------ helpers ------------------------------ */
  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function round2(v) { return Math.round(v * 100) / 100; }
  function fmtKg(v, approx) {
    if (!isNum(v)) return null;
    return (approx ? '約' : '') + String(Math.round(v * 1000) / 1000) + 'kg';
  }
  function fmtStorage(gb) {
    if (!isNum(gb)) return null;
    if (gb >= 1000) return (round2(gb / 1000)) + 'TB';
    return gb + 'GB';
  }
  function fmtGB(v) { return isNum(v) ? v + 'GB' : null; }
  function na(text) { return '<span class="na">' + esc(text || '掲載なし') + '</span>'; }
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\s\-_・／/（）()]/g, '')
      .replace(/[Ａ-Ｚａ-ｚ０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); });
  }
  function gpuTypeLabel(t) {
    return t === 'discrete' ? '独立GPU（専用）' : t === 'integrated' ? 'CPU内蔵GPU' : null;
  }
  function announce(msg) {
    var el = $('announcer');
    if (!el) return;
    el.textContent = '';
    window.setTimeout(function () { el.textContent = msg; }, 30);
  }
  function dataBadge(l) {
    if (l.sample) return '<span class="badge badge--sample">サンプル（架空）</span>';
    var d = (l.sources && l.sources[0] && l.sources[0].checkedAt) || null;
    return '<span class="kind kind--spec">メーカー仕様 照合済み' + (d ? ' ' + esc(d) : '') + '</span>';
  }
  /* 同じ型番名が並ぶとき（ASUS 5050機/5060機など）はGPU名で見分ける */
  function nameIn(l, list) {
    var dup = list.some(function (o) { return o !== l && o.model === l.model; });
    if (!dup) return l.model;
    return l.model + '（' + (l.gpu && l.gpu.name ? l.gpu.name.replace(/^GeForce\s+/, '') : l.config) + '）';
  }

  function pool() {
    return ALL;
  }

  /* ------------------------------ 用途の理由（1行） ------------------------------ */
  function reasonFor(l, use) {
    var mem = fmtGB(l.memoryGB) || 'メモリ容量 掲載なし';
    var ssd = fmtStorage(l.storageGB) || '容量 掲載なし';
    var w = fmtKg(l.weightKg, l.weightApprox);
    var size = l.display && isNum(l.display.sizeInch) ? l.display.sizeInch + '型' : '画面サイズ 掲載なし';
    if (use === 'work') {
      var tail = !isNum(l.memoryGB) ? 'メモリ容量が未確認なので購入前に要確認'
        : l.memoryGB >= 16 ? '複数のアプリやタブを同時に開いても余裕のある容量'
        : 'メモリは少なめで、たくさんのアプリの同時利用は苦手';
      return 'メモリ' + mem + '・SSD ' + ssd + (l.os ? '・' + l.os : '') + '。' + tail;
    }
    if (use === 'mobile') {
      if (!w) return size + '。重さはメーカー仕様で未確認';
      var t = l.weightKg <= 1.3 ? '毎日カバンに入れても負担が少ない重さ'
        : l.weightKg <= 1.6 ? '持ち歩ける重さ。毎日だとやや重め'
        : '持ち歩きより据え置き中心向けの重さ';
      return '重さ' + w + '・' + size + '。' + t;
    }
    if (use === 'game') {
      if (l.gpu && l.gpu.type === 'discrete') {
        var parts = [];
        if (isNum(l.gpu.vramGB)) parts.push('専用メモリ' + l.gpu.vramGB + 'GB');
        if (isNum(l.gpu.tgpW)) parts.push('GPU最大電力' + l.gpu.tgpW + 'W');
        return l.gpu.name + (parts.length ? '（' + parts.join('・') + '）' : '') + 'を搭載。実際の性能は電力設定と冷却で変わる';
      }
      return 'CPU内蔵GPUのため、3Dゲームは軽めのものが中心';
    }
    if (use === 'video') {
      var g = l.gpu && l.gpu.type === 'discrete' ? l.gpu.name.replace(/^GeForce\s+/, '') : 'CPU内蔵GPU';
      var tv = !isNum(l.memoryGB) ? 'メモリ容量が未確認'
        : l.memoryGB >= 32 ? '重い素材や長めの動画でもメモリに余裕'
        : '重い素材を扱うなら32GBの機種とも比べたい';
      return 'メモリ' + mem + '・' + g + '・SSD ' + ssd + '。' + tv;
    }
    return '';
  }

  /* ------------------------------ 選択の操作 ------------------------------ */
  function isSelected(id) { return state.selected.indexOf(id) !== -1; }
  function toggleSelect(id) {
    var l = BY_ID[id];
    if (!l) return;
    if (isSelected(id)) {
      state.selected = state.selected.filter(function (x) { return x !== id; });
      announce(l.model + ' を比較から外しました。比較候補 ' + state.selected.length + '台');
    } else {
      if (state.selected.length >= MAX) {
        announce('比較は' + MAX + '台までです。いずれかを外してから追加してください。');
        return;
      }
      state.selected.push(id);
      announce(l.model + ' を比較に追加しました。比較候補 ' + state.selected.length + '台');
    }
    state.caseId = null;
    state.restoreNote = '';
    renderAll();
  }
  function clearSelection() {
    state.selected = [];
    state.caseId = null;
    announce('比較候補をすべて解除しました');
    renderAll();
  }
  function pickButton(l) {
    var sel = isSelected(l.id);
    var full = !sel && state.selected.length >= MAX;
    var label = sel ? '比較に追加済み（外す）' : full ? '比較は3台まで' : '比較に追加';
    return '<button type="button" class="pick-btn' + (sel ? ' is-on' : '') + '" data-pick="' + esc(l.id) + '"'
      + ' aria-pressed="' + (sel ? 'true' : 'false') + '"'
      + (full ? ' aria-disabled="true"' : '') + '>'
      + '<span aria-hidden="true">' + (sel ? '✓ ' : '+ ') + '</span>'
      + '<span class="visually-hidden">' + esc(l.model + ' ' + l.config + '：') + '</span>' + label + '</button>';
  }

  /* ------------------------------ STEP 1: 用途 ------------------------------ */
  function renderUse() {
    var btns = document.querySelectorAll('.use-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-use') === state.use ? 'true' : 'false');
    }
    var box = $('use-result');
    if (!state.use) {
      box.innerHTML = '<p class="use-result__placeholder">上のボタンから用途を1つ選んでください。</p>';
      return;
    }
    var list = pool().filter(function (l) { return l.uses && l.uses.indexOf(state.use) !== -1; });
    if (state.use === 'mobile') {
      list = list.slice().sort(function (a, b) {
        var aw = isNum(a.weightKg) ? a.weightKg : Infinity;
        var bw = isNum(b.weightKg) ? b.weightKg : Infinity;
        return aw - bw;
      });
    }
    var head = '<div class="use-result__head"><h3>' + esc(USES[state.use]) + 'に合う候補 <span class="count-pill">' + list.length + '件</span></h3>'
      + '<button type="button" class="text-btn" data-apply-use="' + esc(state.use) + '">この用途で一覧を絞り込む</button></div>'
      + '<p class="use-result__note">用途は仕様から付けた目安です。' + (state.use === 'mobile' ? '軽い順に表示しています。' : '') + '</p>';
    if (!list.length) {
      box.innerHTML = head + '<div class="empty"><p class="empty__title">この用途の候補はまだありません</p></div>';
      return;
    }
    box.innerHTML = head + '<ul class="pick-list">' + list.map(function (l) {
      return '<li class="pick-item">'
        + '<div class="pick-item__main">'
        + '<p class="pick-item__name">' + esc(l.model) + ' <span class="pick-item__config">' + esc(l.config) + '</span></p>'
        + '<p class="pick-item__reason"><span class="visually-hidden">合う理由：</span>' + esc(reasonFor(l, state.use)) + '</p>'
        + '<p class="pick-item__meta">' + dataBadge(l) + '</p>'
        + '</div>'
        + pickButton(l)
        + '</li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------ STEP 2: 一覧 ------------------------------ */
  function matches(l) {
    if (state.q) {
      var hay = norm([l.maker, l.model, l.config, l.cpu && l.cpu.name, l.gpu && l.gpu.name, l.os, l.modelYear].join(' '));
      var words = state.q.split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) {
        if (hay.indexOf(norm(words[i])) === -1) return false;
      }
    }
    if (state.fYear && l.modelYear !== Number(state.fYear)) return false;
    if (state.fUse && (!l.uses || l.uses.indexOf(state.fUse) === -1)) return false;
    if (state.fGpu && (!l.gpu || l.gpu.type !== state.fGpu)) return false;
    if (state.fWeight) {
      if (!isNum(l.weightKg) || l.weightKg > parseFloat(state.fWeight)) return false;
    }
    if (state.fMem) {
      if (!isNum(l.memoryGB) || l.memoryGB < parseInt(state.fMem, 10)) return false;
    }
    return true;
  }
  function specRow(label, valueHtml) {
    return '<div><dt>' + esc(label) + '</dt><dd>' + valueHtml + '</dd></div>';
  }
  function card(l) {
    var g = l.gpu || {};
    var gpuExtra = [];
    if (isNum(g.vramGB)) gpuExtra.push('専用' + g.vramGB + 'GB');
    if (isNum(g.tgpW)) gpuExtra.push('最大' + g.tgpW + 'W');
    var disp = l.display || {};
    var dispTxt = isNum(disp.sizeInch) ? disp.sizeInch + '型' + (disp.resolution ? ' ' + disp.resolution : '') + (isNum(disp.refreshHz) ? '・' + disp.refreshHz + 'Hz' : '') : null;
    var uses = (l.uses || []).map(function (u) { return '<li>' + esc(USES[u] || u) + '</li>'; }).join('');
    var titleId = 'card-' + l.id;
    return '<article class="lp-card' + (isSelected(l.id) ? ' is-selected' : '') + (l.sample ? ' is-sample' : '') + '" aria-labelledby="' + esc(titleId) + '">'
      + '<div class="lp-card__top">' + dataBadge(l) + '<ul class="tag-list" aria-label="用途の目安">' + uses + '</ul></div>'
      + '<h3 class="lp-card__title" id="' + esc(titleId) + '">' + esc(l.model) + '</h3>'
      + '<p class="lp-card__config">' + esc(l.config) + (isNum(l.modelYear) ? ' ・ ' + esc(l.modelYear) + '年' : '') + refLabel(l) + '</p>'
      + (l.catalogNote ? '<p class="lp-card__selection">' + esc(l.catalogNote) + '</p>' : '')
      + (l.marketEvidence ? '<a class="lp-card__market" href="' + esc(l.marketEvidence.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.marketEvidence.label) + '<span class="visually-hidden">（新しいタブ）</span></a>' : '')
      + (l.awardEvidence ? '<a class="lp-card__market lp-card__award" href="' + esc(l.awardEvidence.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.awardEvidence.label) + '<span class="visually-hidden">（新しいタブ）</span></a>' : '')
      + '<dl class="spec">'
      + specRow('OS', l.os ? esc(l.os) : na())
      + specRow('CPU', l.cpu && l.cpu.name ? esc(l.cpu.name) : na())
      + specRow('GPU', g.name ? esc(g.name) + (gpuExtra.length ? '<small>（' + esc(gpuExtra.join('・')) + '）</small>' : '') : na())
      + specRow('メモリ', fmtGB(l.memoryGB) ? esc(fmtGB(l.memoryGB)) : na())
      + specRow('SSD', fmtStorage(l.storageGB) ? esc(fmtStorage(l.storageGB)) : na())
      + specRow('重さ', fmtKg(l.weightKg, l.weightApprox) ? esc(fmtKg(l.weightKg, l.weightApprox)) : na())
      + specRow('画面', dispTxt ? esc(dispTxt) : na())
      + '</dl>'
      + pickButton(l)
      + '</article>';
  }
  function filtersActive() {
    return !!(state.q || state.fUse || state.fGpu || state.fWeight || state.fMem || state.fYear);
  }
  function renderList() {
    var list = ALL.filter(matches);
    var total = pool().length;
    $('list-count').textContent = list.length + '件を表示中（' + '公式照合済み' + ' ' + total + '件中）';
    $('f-clear').hidden = !filtersActive();
    $('list-hint').hidden = !(state.fWeight || state.fMem);
    $('card-grid').innerHTML = list.map(card).join('');
    $('list-empty').hidden = list.length !== 0;
  }

  /* ------------------------------ 比較バー ------------------------------ */
  function renderBar() {
    var bar = $('cbar');
    var n = state.selected.length;
    bar.hidden = n === 0;
    document.body.classList.toggle('has-cbar', n > 0);
    if (!n) return;
    var sel = state.selected.map(function (id) { return BY_ID[id]; });
    $('cbar-count').innerHTML = '比較候補 <strong>' + n + '</strong>/' + MAX + '台'
      + (n < 2 ? '<span class="cbar__hint">あと1台で比較できます</span>' : '');
    $('cbar-chips').innerHTML = sel.map(function (l) {
      var nm = nameIn(l, sel);
      return '<li class="chip"><span class="chip__name">' + esc(nm) + '</span>'
        + '<button type="button" class="chip__x" data-remove="' + esc(l.id) + '" aria-label="' + esc(nm) + ' を比較から外す">×</button></li>';
    }).join('');
  }

  /* ------------------------------ STEP 3: 比較 ------------------------------ */
  function cpuRef(l) { return CPU_REF.models[l.id] || null; }
  function gpuRef(l) { return l.gpu && CHIP_BY_ID[l.gpu.chipRef] || null; }
  function refLabel(l) {
    var labels = [];
    if (cpuRef(l)) labels.push('CPU');
    if (gpuRef(l)) labels.push('GPU');
    return labels.length ? ' <span class="kind kind--part">' + labels.join('・') + '参考スコアあり</span>' : '';
  }
  function referenceCell(number, title, meta, url, date) {
    return '<span class="cell-val">' + esc(number.toLocaleString('ja-JP')) + ' pt</span>'
      + '<span class="cell-meta">' + esc(meta) + ' · <a href="' + esc(url)
      + '" target="_blank" rel="noopener noreferrer">出典<span class="visually-hidden">：' + esc(title)
      + '（新しいタブ）</span></a></span>'
      + '<span class="cell-meta">確認日 ' + esc(date) + '</span>';
  }
  function scoreKey(l, s) {
    return [s.benchmark, (DATA.benchmarks[s.benchmark] || {}).version, s.condition, s.kind, l.sample ? 'sample' : 'real'].join('|');
  }
  /* スコア行：比較可能なグループ（2台以上）を決める */
  function scoreGroup(sel, which) {
    var groups = {};
    sel.forEach(function (l) {
      var s = l.scores && l.scores[which];
      if (!s || !isNum(s.value)) return;
      if (s.kind !== 'measured') return; // パーツ目安は順位付けしない
      var k = scoreKey(l, s);
      (groups[k] = groups[k] || []).push(l.id);
    });
    var best = null;
    Object.keys(groups).forEach(function (k) {
      if (groups[k].length >= 2 && (!best || groups[k].length > best.ids.length)) best = { key: k, ids: groups[k] };
    });
    return best;
  }
  function scoreMeta(l, s) {
    var b = DATA.benchmarks[s.benchmark] || {};
    return '<span class="cell-meta">' + esc(b.label || s.benchmark) + (b.version ? '（版 ' + esc(b.version) + '）' : '')
      + '／' + esc(s.condition || '条件 掲載なし') + '／' + esc(KIND_LABEL[s.kind] || s.kind)
      + (l.sample ? '／サンプル' : '') + '</span>';
  }

  function buildRows(sel) {
    var rows = [];
    function numRow(group, label, getter, fmt, better, opts) {
      opts = opts || {};
      var vals = sel.map(getter);
      var nums = vals.filter(isNum);
      var allSame = nums.length === sel.length && nums.every(function (v) { return v === nums[0]; });
      var target = null;
      if (nums.length >= 2 && !allSame && better !== 'neutral') {
        target = better === 'lower' ? Math.min.apply(null, nums) : Math.max.apply(null, nums);
      }
      var maxV = nums.length ? Math.max.apply(null, nums) : 0;
      var cells = sel.map(function (l, i) {
        var v = vals[i];
        if (!isNum(v)) return na();
        var html = '<span class="cell-val">' + esc(fmt(v, l)) + '</span>';
        if (target !== null) {
          if (v === target) {
            html += '<span class="diff diff--best"><span aria-hidden="true">▲</span> ' + esc(opts.bestText || (better === 'lower' ? '最も少ない' : '最も多い')) + '</span>';
          } else {
            var d = Math.abs(v - target);
            html += '<span class="diff diff--delta">' + esc(opts.diffText ? opts.diffText(d) : (better === 'lower' ? '+' : '−') + d) + '</span>';
          }
        } else if (allSame && sel.length > 1) {
          html += '<span class="diff diff--muted">同じ</span>';
        }
        if (opts.bar && nums.length >= 2 && maxV > 0) {
          html += '<span class="bar bar--spec" aria-hidden="true"><span style="width:' + Math.max(4, Math.round(v / maxV * 100)) + '%"></span></span>';
        }
        return html;
      });
      rows.push({ group: group, label: label, cells: cells, note: opts.note || '', same: vals.every(function (v) { return v === vals[0]; }) });
    }
    function textRow(group, label, getter) {
      var vals = sel.map(getter);
      rows.push({
        group: group, label: label,
        cells: vals.map(function (v) { return v ? '<span class="cell-val">' + esc(v) + '</span>' : na(); }),
        same: vals.every(function (v) { return v === vals[0]; })
      });
    }
    function scoreRow(label, which) {
      var grp = scoreGroup(sel, which);
      var gmax = 0;
      if (grp) grp.ids.forEach(function (id) { gmax = Math.max(gmax, BY_ID[id].scores[which].value); });
      var cells = sel.map(function (l) {
        var s = l.scores && l.scores[which];
        if (!s || !isNum(s.value)) return na(l.sample ? '掲載なし' : '掲載なし（実機スコア未登録）');
        var b = DATA.benchmarks[s.benchmark] || {};
        var html = '<span class="cell-val">' + esc(s.value) + (b.unit ? ' ' + esc(b.unit) : '') + '</span>';
        if (grp && grp.ids.indexOf(l.id) !== -1) {
          if (s.value === gmax) html += '<span class="diff diff--best"><span aria-hidden="true">▲</span> 同条件で最も高い</span>';
          else html += '<span class="diff diff--delta">最高比 −' + Math.round((1 - s.value / gmax) * 100) + '%</span>';
          html += '<span class="bar bar--score" aria-hidden="true"><span style="width:' + Math.max(4, Math.round(s.value / gmax * 100)) + '%"></span></span>';
        } else {
          html += '<span class="diff diff--muted">' + (s.kind !== 'measured' ? 'パーツ目安のため順位付けしない' : '条件が異なるため比較対象外') + '</span>';
        }
        return html + scoreMeta(l, s);
      });
      var anyVal = sel.some(function (l) { return l.scores && l.scores[which] && isNum(l.scores[which].value); });
      rows.push({ group: '性能スコア（機種の実測）', label: label, cells: cells, same: !anyVal, isScore: true });
    }

    numRow('持ち運び', '重さ', function (l) { return l.weightKg; },
      function (v, l) { return fmtKg(v, l.weightApprox); }, 'lower',
      { bar: true, bestText: '最も軽い', diffText: function (d) { return (sel.some(function (l) { return l.weightApprox; }) ? '約' : '') + '+' + Math.round(d * 1000) + 'g 重い'; } });
    numRow('持ち運び', '画面サイズ', function (l) { return l.display && l.display.sizeInch; },
      function (v) { return v + '型'; }, 'neutral');
    // 同条件の実機測定は別行。全機種が未掲載なら空欄の行を増やさない。
    ['cpu', 'gpu'].forEach(function (kind) {
      if (sel.some(function (l) { return l.scores && l.scores[kind] && isNum(l.scores[kind].value); })) {
        scoreRow(kind === 'cpu' ? 'CPU性能' : 'GPU性能', kind);
      }
    });
    function referenceRow(label, getter, key, isCpu, note) {
      var refs = sel.map(getter);
      if (!refs.some(Boolean)) return;
      var equal = refs.every(function (x) {
        return x && refs[0] && x[key] === refs[0][key] && (isCpu ? x.run === refs[0].run : x.id === refs[0].id);
      });
      rows.push({
        group: '性能の目安（公開ベンチマーク）', label: label, note: note, same: equal,
        cells: refs.map(function (x) {
          if (!x) return na('参考スコアの掲載なし');
          var meta = isCpu ? (x.run ? '単発投稿（8GB・版 ' + x.version + '）' : '機種別の投稿平均') : 'GPUチップ別の投稿中央値';
          return referenceCell(x[key], label, meta, x.url, isCpu ? CPU_REF.checkedAt : DATA.gpuChipReference.checkedAt);
        })
      });
    }
    referenceRow('CPU：1コア（Geekbench 6）', cpuRef, 'single', true, '軽めの処理の目安。集計には異なる構成・測定条件が含まれます。');
    referenceRow('CPU：全コア（Geekbench 6）', cpuRef, 'multi', true, '複数コアを使う処理の目安。単発投稿と機種別平均は区別しています。');
    referenceRow('GPU：3D描画（Steel Nomad）', gpuRef, 'score', false, 'チップの参考値。GPU電力・冷却が異なるため、同名GPUでも実機性能は同じとは限りません。');
    textRow('構成', '発売・発表年', function (l) { return isNum(l.modelYear) ? l.modelYear + '年' : null; });
    textRow('構成', 'OS', function (l) { return l.os; });
    textRow('構成', 'CPU', function (l) { return l.cpu && l.cpu.name; });
    textRow('構成', 'GPU', function (l) { return l.gpu && l.gpu.name; });
    textRow('構成', 'GPUの種類', function (l) { return l.gpu && gpuTypeLabel(l.gpu.type); });
    numRow('構成', 'GPU専用メモリ', function (l) { return l.gpu && l.gpu.vramGB; }, function (v) { return v + 'GB'; }, 'neutral');
    numRow('構成', 'GPU最大電力', function (l) { return l.gpu && l.gpu.tgpW; }, function (v) { return '最大' + v + 'W'; }, 'neutral',
      { note: 'メーカー公称のGPU電力設定の上限（ACアダプター容量とは別）。電力が同じでもGPUが違えば性能は異なります。' });
    numRow('構成', 'メモリ', function (l) { return l.memoryGB; }, function (v) { return v + 'GB'; }, 'higher',
      { diffText: function (d) { return '−' + d + 'GB'; } });
    numRow('構成', 'SSD', function (l) { return l.storageGB; }, function (v) { return fmtStorage(v); }, 'higher',
      { diffText: function (d) { return '−' + fmtStorage(d); } });
    textRow('画面', '解像度', function (l) { return l.display && l.display.resolution; });
    numRow('画面', 'リフレッシュレート', function (l) { return l.display && l.display.refreshHz; }, function (v) { return v + 'Hz'; }, 'neutral');
    return rows;
  }

  /* 「自分にはどっち？」 */
  function verdicts(sel) {
    var out = [];
    function bestBy(getter, lower) {
      var withV = sel.filter(function (l) { return isNum(getter(l)); });
      if (withV.length < 2) return null;
      var vals = withV.map(getter);
      var t = lower ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
      var o = lower ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
      if (t === o) return { tie: true, t: t, missing: sel.length - withV.length };
      var winners = withV.filter(function (l) { return getter(l) === t; });
      return { winners: winners, t: t, o: o, missing: sel.length - withV.length };
    }
    function names(ls) { return ls.map(function (l) { return nameIn(l, sel); }).join('・'); }

    // OS
    var oses = sel.map(function (l) { return l.os; }).filter(Boolean);
    var osMixed = oses.some(function (o) { return /mac/i.test(o); }) && oses.some(function (o) { return /windows/i.test(o); });
    if (osMixed) out.push({ check: true, k: '先に確認：OSの対応', v: '<strong>macOS と Windows が混在しています。</strong>使いたいソフト・ゲームがどちらに対応しているかを先に確認してください。' });

    if (oses.some(function (o) { return /Windows.*Arm/i.test(o); })) out.push({ check: true, k: '先に確認：Arm版Windows', v: '使いたいソフト・ゲームや周辺機器の対応を確認してください。<a href="https://support.microsoft.com/ja-jp/windows/experience/platform-variants/windows-arm-based-pcs-faq" target="_blank" rel="noopener noreferrer">Microsoftの対応ガイド</a>' });

    // 持ち運び
    var w = bestBy(function (l) { return l.weightKg; }, true);
    out.push({ highlight: !!w && !w.tie, k: '持ち運びやすさ', v: !w ? '重さが2台以上そろっていないため判断できません。'
      : w.tie ? (w.missing ? '重さを確認できた機種は同じです。' : '重さは同じです（仕様上の差なし）。')
      : '<strong>' + esc(names(w.winners)) + '</strong>（最も重い機種より' + (sel.some(function (l) { return l.weightApprox; }) ? '約' : '') + ' ' + Math.round((w.o - w.t) * 1000) + 'g 軽い）' + (w.missing ? '。重さ掲載なしの機種は除外' : '') });

    // 画面
    var s = bestBy(function (l) { return l.display && l.display.sizeInch; }, false);
    if (s && !s.tie) out.push({ highlight: true, k: '画面の大きさ', v: '<strong>' + esc(names(s.winners)) + '</strong>（' + s.t + '型）。画面が大きいほど本体も重くなりがちです。' });

    // ゲーム・GPU
    var gg = scoreGroup(sel, 'gpu');
    var gv;
    var gpuHasSpecDifference = false;
    if (gg) {
      var ls = gg.ids.map(function (id) { return BY_ID[id]; });
      var mx = Math.max.apply(null, ls.map(function (l) { return l.scores.gpu.value; }));
      gv = '<strong>' + esc(names(ls.filter(function (l) { return l.scores.gpu.value === mx; }))) + '</strong>（同じ条件の実測GPUスコアで最も高い'
        + (ls[0].sample ? '・サンプル値' : '') + '）';
    } else {
      var disc = sel.filter(function (l) { return l.gpu && l.gpu.type === 'discrete'; });
      if (disc.length && disc.length < sel.length) {
        gpuHasSpecDifference = true;
        gv = '<strong>' + esc(names(disc)) + '</strong>（独立GPUを搭載。実機スコアが未登録のため、GPUの種類だけで判断）';
      } else if (disc.length) {
        gv = '実機の同条件スコアが未登録のため、どれが速いかは判断しません。GPUの違いは下の「性能の目安」（実機スコアではない参考値）を参照してください。';
      } else {
        gv = 'どれもCPU内蔵GPUです。3Dゲームで差がつくかは実機スコアが未登録のため判断しません。';
      }
    }
    out.push({ highlight: !!gg || gpuHasSpecDifference, k: gg ? 'ゲーム・3D（GPU実測）' : 'ゲーム・3D（GPUの種類）', v: gv });

    // CPU
    var cg = scoreGroup(sel, 'cpu');
    var cv;
    if (cg) {
      var cl = cg.ids.map(function (id) { return BY_ID[id]; });
      var cm = Math.max.apply(null, cl.map(function (l) { return l.scores.cpu.value; }));
      cv = '<strong>' + esc(names(cl.filter(function (l) { return l.scores.cpu.value === cm; }))) + '</strong>（同じ条件の実測CPUスコアで最も高い' + (cl[0].sample ? '・サンプル値' : '') + '）';
    } else {
      var cpus = sel.map(function (l) { return l.cpu && l.cpu.name; });
      cv = cpus.every(function (c) { return c && c === cpus[0]; })
        ? '同じCPU（' + esc(cpus[0]) + '）です。冷却・電力設定による差は未確認です。'
        : (sel.some(cpuRef) ? '条件をそろえた実機比較ではありません。下の比較表でGeekbench 6の参考値を確認できます。' : '選択中の機種に同条件のスコアはありません。');
    }
    out.push({ highlight: !!cg, k: '処理の速さ（CPU）', v: cv });

    // メモリ
    var m = bestBy(function (l) { return l.memoryGB; }, false);
    out.push({ highlight: !!m && !m.tie, k: '同時作業向けのメモリ', v: !m ? 'メモリ容量が2台以上そろっていないため判断できません。'
      : m.tie ? (m.missing ? '確認できた機種は同じメモリ容量です（' : 'メモリ容量は同じです（') + m.t + 'GB）。'
      : '<strong>' + esc(names(m.winners)) + '</strong>（' + m.t + 'GB。少ない機種より ' + (m.t - m.o) + 'GB 多い）' });

    // SSD
    var d = bestBy(function (l) { return l.storageGB; }, false);
    if (d && !d.tie) out.push({ highlight: true, k: '写真・動画などの保存容量', v: '<strong>' + esc(names(d.winners)) + '</strong>（SSD ' + esc(fmtStorage(d.t)) + '）' });

    return out;
  }

  function chipRefBlock(sel, headingTag, headingId) {
    var ref = DATA.gpuChipReference;
    if (!ref || !CHIPS.length) return '';
    var max = Math.max.apply(null, CHIPS.map(function (c) { return c.score; }));
    var chips = CHIPS;
    var users = {};
    if (sel) {
      sel.forEach(function (l) {
        var id = l.gpu && l.gpu.chipRef;
        if (id && CHIP_BY_ID[id]) (users[id] = users[id] || []).push(nameIn(l, sel));
      });
      chips = CHIPS.filter(function (c) { return users[c.id]; });
    }
    var body;
    if (!chips.length) {
      body = '<p class="chipref__empty">選択中の機種のGPUは、この目安に掲載がありません（CPU内蔵GPUなど）。</p>';
    } else {
      body = '<ul class="chipref__list">' + chips.map(function (c) {
        return '<li class="chipref__row">'
          + '<span class="chipref__name">' + esc(c.name)
          + (users[c.id] ? '<small>搭載：' + esc(users[c.id].join('、')) + '</small>' : '') + '</span>'
          + '<span class="chipref__val">' + esc(c.score.toLocaleString('ja-JP')) + '</span>'
          + '<span class="bar bar--chip" aria-hidden="true"><span style="width:' + Math.round(c.score / max * 100) + '%"></span></span>'
          + '<a class="chipref__src" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">出典<span class="visually-hidden">：' + esc(ref.publisher + ' ' + c.name) + '（新しいタブ）</span></a>'
          + '</li>';
      }).join('') + '</ul>';
    }
    return '<div class="chipref__box">'
      + '<' + headingTag + ' class="chipref__title" id="' + headingId + '">' + esc(ref.title) + '</' + headingTag + '>'
      + '<dl class="chipref__meta">'
      + '<div><dt>対象</dt><dd>ノートPC用GPUチップ（' + esc(ref.basis) + '）</dd></div>'
      + '<div><dt>ベンチマーク</dt><dd>' + esc(ref.benchmark) + '</dd></div>'
      + '<div><dt>出典</dt><dd>' + esc(ref.publisher) + '（各GPUの「出典」リンク）</dd></div>'
      + '<div><dt>確認日</dt><dd>' + esc(ref.checkedAt) + '</dd></div>'
      + '</dl>'
      + '<p class="chipref__caveat"><span aria-hidden="true">⚠ </span>' + esc(ref.caveat) + (sel ? ' 上の機種比較の勝敗には使っていません。' : '') + '</p>'
      + body
      + '</div>';
  }

  function sourcesBlock(sel) {
    return '<div class="sources"><h3 class="sources__title">この比較の出典</h3><ul>' + sel.map(function (l) {
      var src = (l.sources || []).map(function (s) {
        var lab = esc(s.label) + '（' + esc(KIND_LABEL[s.kind] || s.kind) + '・確認日 ' + esc(s.checkedAt || '未確認') + '）';
        return s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + lab + '<span class="visually-hidden">（新しいタブ）</span></a>' : lab;
      }).join(' / ');
      return '<li><strong>' + esc(nameIn(l, sel)) + '</strong>：' + (src || '出典 掲載なし') + '</li>';
    }).join('') + '</ul></div>';
  }

  function casesBlock() {
    var cases = DATA.compareCases || [];
    if (!cases.length) return '';
    return '<div class="cases" role="group" aria-labelledby="cases-title"><p class="cases__title" id="cases-title">おすすめの比較ケース</p>' + (state.selected.length ? '<p class="cases__hint">例を選ぶと、選択中の機種が入れ替わります。</p>' : '') + '<div class="cases__list">'
      + cases.map(function (c) {
        var on = c.ids.length === state.selected.length && c.ids.every(function (id) { return state.selected.indexOf(id) !== -1; });
        return '<button type="button" class="case-btn' + (on ? ' is-on' : '') + '" data-case="' + esc(c.id) + '" aria-pressed="' + on + '">' + esc(c.title) + '</button>';
      }).join('') + '</div></div>';
  }

  function shareUrl() {
    var base = window.location.href.split('#')[0].split('?')[0];
    var q = [];
    if (state.selected.length) q.push('compare=' + state.selected.map(encodeURIComponent).join(','));
    if (state.diffOnly) q.push('diff=1');
    return base + (q.length ? '?' + q.join('&') : '') + (state.selected.length ? '#compare' : '');
  }
  function syncUrl() {
    try {
      var base = window.location.pathname;
      var q = [];
      if (state.selected.length) q.push('compare=' + state.selected.map(encodeURIComponent).join(','));
      if (state.diffOnly) q.push('diff=1');
      window.history.replaceState(null, '', base + (q.length ? '?' + q.join('&') : '') + window.location.hash);
    } catch (e) { /* file:// などで使えない場合は共有欄のURLを使う */ }
  }

  function renderCompare() {
    var sel = state.selected.map(function (id) { return BY_ID[id]; }).filter(Boolean);
    var html = '';
    if (state.restoreNote) html += '<p class="notice notice--warn" role="status">' + esc(state.restoreNote) + '</p>';
    html += casesBlock();
    var cs = (DATA.compareCases || []).find(function (c) {
      return c.ids.length === state.selected.length && c.ids.every(function (id) {
        return state.selected.indexOf(id) !== -1;
      });
    });

    if (sel.length < 2) {
      html += '<div class="empty empty--compare">'
        + '<p class="empty__title">' + (sel.length ? 'あと1台選ぶと比較できます' : '比較する機種を2〜3台選んでください') + '</p>'
        + '<p>STEP 1 の候補や STEP 2 の一覧で「比較に追加」を押すか、上の「おすすめの比較ケース」を選んでください。</p>'
        + (sel.length ? '<p>選択中：' + esc(sel[0].model) + '</p>' : '')
        + '<a class="secondary-btn" href="#list">一覧から選ぶ</a>'
        + '</div>';
      root.innerHTML = html;
      return;
    }

    var mixed = sel.some(function (l) { return l.sample; }) && sel.some(function (l) { return !l.sample; });
    if (mixed) html += '<p class="notice notice--warn">サンプル（架空）と実在機種が混在しています。サンプルの値は実機の値ではありません。</p>';

    // 比較結果を先に、操作や細かい仕様は後に。
    var judgments = verdicts(sel);
    var sameTuf = cs && cs.id === 'asus5050-vs-asus5060';
    var shownSpec = sameTuf ? '<div class="verdict__spec"><p>掲載モデルの仕様の違い</p><strong>RTX 5050 と RTX 5060</strong><span>本体重量とメモリ容量は同じ。実機での速さの差は未確認です。</span></div>' : '';
    function verdictEntry(v) {
      return '<div><dt>' + esc(v.k) + '</dt><dd>' + v.v + '</dd></div>';
    }
    var checks = judgments.filter(function (v) { return v.check; });
    var highlights = judgments.filter(function (v) { return v.highlight; });
    var other = judgments.filter(function (v) { return !v.check && !v.highlight; });
    html += '<div class="verdict" aria-labelledby="verdict-title">'
      + '<p class="verdict__eyebrow">まず見るポイント</p>'
      + '<h3 class="verdict__title" id="verdict-title">自分にはどっち？</h3>'
      + '<p class="verdict__lead">重視する項目を選んで見てください。比較できる違いだけを先にまとめています。</p>'
      + (checks.length ? '<dl class="verdict__check">' + checks.map(verdictEntry).join('') + '</dl>' : '')
      + shownSpec
      + (highlights.length ? '<dl class="verdict__list">' + highlights.map(verdictEntry).join('') + '</dl>'
              : sameTuf ? '' : '<p class="verdict__quiet">条件のそろった情報からは、はっきりした差を示せません。</p>')
      + (other.length ? '<details class="verdict__details"><summary>同じ項目・判断できない項目</summary><dl>' + other.map(verdictEntry).join('') + '</dl></details>' : '')
      + '<p class="verdict__note">メーカー仕様と、条件のそろった実測から分かる範囲です。総合順位ではありません。</p></div>';

    html += '<h3 class="cmp-detail-title" id="cmp-detail-title">性能スコアとスペックの差</h3>';
    if (sel.some(function (l) { return cpuRef(l) || gpuRef(l); })) {
      html += '<p class="notice">参考スコアは同じ指標の中で見てください。機種間の勝敗やFPSは示していません。同じ値の行も見るには「違いだけ表示」を外してください。</p>';
    } else {
      html += '<p class="notice">選択中の機種には、掲載できる参考スコアがありません。下の比較表ではメーカー公式仕様を見比べられます。</p>';
    }
    if (cs) html += '<p class="notice cmp-case-note">' + esc(cs.id === 'air13-vs-air15'
        ? '掲載構成では、13型（13.6インチ）は1.23kg・8コアGPU、15型（15.3インチ）は1.51kg・10コアGPU。13型には別構成もあります。' : cs.note) + '</p>';
    // ツール
    html += '<div class="cmp-tools">'
      + '<label class="switch"><input type="checkbox" id="diff-only"' + (state.diffOnly ? ' checked' : '') + ' /> <span>違いだけ表示</span></label>'
      + '<div class="share"><label for="share-url">この比較のURL</label>'
      + '<div class="share__row"><input type="text" id="share-url" readonly value="' + esc(shareUrl()) + '" />'
      + '<button type="button" class="secondary-btn secondary-btn--sm" id="share-copy">URLをコピー</button></div>'
      + '<p class="share__status" id="share-status" aria-live="polite"></p></div>'
      + '</div>';

    // 比較表
    var rows = buildRows(sel);
    var visible = rows.filter(function (r) { return !(state.diffOnly && r.same); });
    var n = sel.length;
    var thead = '<thead><tr><th scope="col" class="cmp-corner">項目</th>' + sel.map(function (l) {
      return '<th scope="col" class="cmp-col">'
        + '<span class="cmp-col__name">' + esc(l.model) + '</span>'
        + '<span class="cmp-col__config">' + esc(l.config) + '</span>'
        + '<span class="cmp-col__badge">' + dataBadge(l) + '</span>'
        + '<button type="button" class="text-btn text-btn--sm" data-remove="' + esc(l.id) + '" aria-label="' + esc(nameIn(l, sel)) + ' を比較から外す">外す</button>'
        + '</th>';
    }).join('') + '</tr></thead>';
    var body = '';
    var lastGroup = null;
    visible.forEach(function (r) {
      if (r.group !== lastGroup) {
        body += '<tr class="cmp-group"><th scope="colgroup" colspan="' + (n + 1) + '">' + esc(r.group) + '</th></tr>';
        lastGroup = r.group;
      }
      body += '<tr class="cmp-labelrow" aria-hidden="true"><td colspan="' + n + '">' + esc(r.label) + '</td></tr>';
      body += '<tr class="cmp-row' + (r.same ? ' is-same' : '') + '"><th scope="row" class="cmp-rowhead">' + esc(r.label)
        + (r.note ? '<span class="cmp-rowhead__note">' + esc(r.note) + '</span>' : '') + '</th>'
        + r.cells.map(function (c) { return '<td' + (c.indexOf('diff--best') !== -1 ? ' class="cmp-best"' : '') + '>' + c + '</td>'; }).join('') + '</tr>';
      if (r.note) body += '<tr class="cmp-noterow" aria-hidden="true"><td colspan="' + n + '">' + esc(r.note) + '</td></tr>';
    });
    if (!visible.length) {
      body += '<tr><td colspan="' + (n + 1) + '" class="cmp-allsame">選択中の機種は、掲載項目がすべて同じです。「違いだけ表示」を外すと全項目を確認できます。</td></tr>';
    }
    html += '<div class="cmp-wrap" role="region" aria-labelledby="cmp-detail-title"><table class="cmp cmp--' + n + '"><caption class="visually-hidden">選択中の' + n + '台の比較表</caption>'
      + thead + '<tbody>' + body + '</tbody></table></div>';
    if (state.diffOnly && visible.length < rows.length) {
      html += '<p class="cmp-hidden-note">同じ値の ' + (rows.length - visible.length) + '項目を非表示にしています。</p>';
    }

    if (sel.some(gpuRef)) html += '<div class="chipref chipref--compare" aria-labelledby="chipref-cmp-title">' + chipRefBlock(sel, 'h3', 'chipref-cmp-title') + '</div>';
    html += sourcesBlock(sel);
    root.innerHTML = html;
  }

  function renderCount() {
    $('data-count').textContent = '公式照合済み ' + ALL.length + '構成を掲載';
  }

  function renderAll() {
    renderUse();
    renderList();
    renderBar();
    renderCompare();
    syncUrl();
  }

  /* ------------------------------ URLから復元 ------------------------------ */
  function restore() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
    var raw = params.get('compare');
    if (raw) {
      var ids = raw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var ok = [];
      var bad = 0;
      ids.forEach(function (id) {
        if (BY_ID[id] && ok.indexOf(id) === -1 && ok.length < MAX) ok.push(id);
        else bad++;
      });
      state.selected = ok;
      if (bad) state.restoreNote = 'URLの比較対象のうち ' + bad + '件は見つからない（または重複・4台目以降の）ため除外しました。';
    }
    state.diffOnly = params.get('diff') === '1';
  }

  /* ------------------------------ イベント ------------------------------ */
  function bindFilters() {
    var map = { 'f-q': 'q', 'f-use': 'fUse', 'f-gpu': 'fGpu', 'f-weight': 'fWeight', 'f-mem': 'fMem', 'f-year': 'fYear' };
    Object.keys(map).forEach(function (id) {
      var el = $(id);
      var ev = el.tagName === 'INPUT' ? 'input' : 'change';
      el.addEventListener(ev, function () {
        state[map[id]] = el.value.trim();
        renderUse();
        renderList();
      });
    });
    function clear() {
      state.q = state.fUse = state.fGpu = state.fWeight = state.fMem = state.fYear = '';
      $('f-q').value = ''; $('f-use').value = ''; $('f-gpu').value = '';
      $('f-weight').value = ''; $('f-mem').value = ''; $('f-year').value = '';
      renderUse();
      renderList();
      announce('絞り込み条件をクリアしました');
    }
    $('f-clear').addEventListener('click', function () { clear(); $('f-q').focus(); });
    $('f-clear-empty').addEventListener('click', function () { clear(); $('f-q').focus(); });
    $('cbar-clear').addEventListener('click', clearSelection);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button, a') : null;
    if (!t) return;
    var pick = t.getAttribute('data-pick');
    if (pick) {
      if (t.getAttribute('aria-disabled') === 'true') {
        announce('比較は' + MAX + '台までです。いずれかを外してから追加してください。');
        return;
      }
      toggleSelect(pick);
      var again = document.querySelector('[data-pick="' + pick + '"]');
      // 再描画後も同じ機種のボタンにフォーカスを戻す（同じ場所にある方）
      var same = t.closest('#use-result') ? document.querySelector('#use-result [data-pick="' + pick + '"]') : document.querySelector('#card-grid [data-pick="' + pick + '"]');
      (same || again) && (same || again).focus();
      return;
    }
    var rm = t.getAttribute('data-remove');
    if (rm) {
      var inTable = !!t.closest('#compare-root');
      toggleSelect(rm);
      if (inTable) {
        $('compare').focus();
      } else {
        // 比較バーから外したら、残っている次のチップへ。無ければ比較セクションへ
        var nextChip = document.querySelector('#cbar-chips .chip__x');
        if (nextChip) nextChip.focus(); else $('compare').focus();
      }
      return;
    }
    var use = t.getAttribute('data-use');
    if (use) {
      state.use = state.use === use ? null : use;
      renderUse();
      return;
    }
    var applyUse = t.getAttribute('data-apply-use');
    if (applyUse) {
      state.fUse = applyUse;
      $('f-use').value = applyUse;
      renderList();
      $('list').scrollIntoView({ block: 'start' });
      $('f-use').focus({ preventScroll: true });
      announce('用途「' + USES[applyUse] + '」で一覧を絞り込みました');
      return;
    }
    var cs = t.getAttribute('data-case');
    if (cs) {
      var c = (DATA.compareCases || []).filter(function (x) { return x.id === cs; })[0];
      if (!c) return;
      state.selected = c.ids.filter(function (id) { return BY_ID[id]; }).slice(0, MAX);
      state.caseId = c.id;
      state.restoreNote = '';
      renderAll();
      announce('比較ケース「' + c.title + '」の' + state.selected.length + '台を比較しています');
      var btn = document.querySelector('[data-case="' + cs + '"]');
      if (btn) btn.focus();
      return;
    }
    if (t.id === 'share-copy') {
      var input = $('share-url');
      var status = $('share-status');
      var done = function () { status.textContent = 'URLをコピーしました'; };
      var fail = function () {
        input.focus(); input.select();
        status.textContent = 'コピーできませんでした。選択されたURLを手動でコピーしてください。';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(input.value).then(done, function () {
          try { input.select(); if (document.execCommand('copy')) done(); else fail(); } catch (er) { fail(); }
        });
      } else {
        try { input.select(); if (document.execCommand('copy')) done(); else fail(); } catch (er2) { fail(); }
      }
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'diff-only') {
      state.diffOnly = e.target.checked;
      renderCompare();
      syncUrl();
      var cb = $('diff-only');
      if (cb) cb.focus();
      announce(state.diffOnly ? '違いのある項目だけを表示しています' : 'すべての項目を表示しています');
    }
  });

  /* ------------------------------ 起動 ------------------------------ */
  var dock = $('cbar');
  if (dock && window.ResizeObserver) {
    new ResizeObserver(function () {
      document.documentElement.style.setProperty('--cmp-bar-h', Math.ceil(dock.getBoundingClientRect().height) + 'px');
    }).observe(dock);
  }
  restore();
  bindFilters();
  renderCount();
  var chipNotes = $('chip-ref');
  if (chipNotes) chipNotes.innerHTML = chipRefBlock(null, 'h3', 'chipref-title');
  renderAll();
})();
