/* =====================================================================
 *  LAPTOP GUIDE データ層 (data/laptops.js)
 *  ---------------------------------------------------------------------
 *  ・file:// で直接開いても動くよう、JSON ではなく JS で window に載せています
 *    （fetch は file:// で失敗するため）。中身は JSON と同じ書式です。
 *  ・1件 = 1つの「機種構成」（同じシリーズでも CPU/GPU/メモリ違いは別の記録）。
 *  ・分からない値は推測で埋めず null にしてください（画面では「掲載なし」）。
 *  ・sample: true の記録は架空データ。画面で必ず「サンプル」と表示され、
 *    既定では一覧に出ず、実データとは同じ比較バーに並びません。
 * ===================================================================== */
window.LAPTOP_GUIDE_DATA = {
  schemaVersion: 2,
  updatedAt: '2026-12-12',

  /* ------------------------------------------------------------------
   *  機種構成の実測スコア用ベンチマーク定義
   *  スコアは「benchmark + version + condition + kind + sample」が
   *  すべて一致するものどうしだけを比較バーにします。
   *  現時点で実データの実測スコアは未登録（各構成の scores は null。外部集計は別枠で管理）。
   *  sample-* はサンプル機専用の架空指標です。
   * ------------------------------------------------------------------ */
  benchmarks: {
    'sample-cpu-multi': {
      label: 'CPUマルチスレッド指標（サンプル）',
      version: 'sample-1',
      unit: 'pt',
      higherIsBetter: true,
      note: '架空の指標です。実在ベンチマークのスコアではありません。'
    },
    'sample-gpu-3d': {
      label: 'GPU 3D描画指標（サンプル）',
      version: 'sample-1',
      unit: 'pt',
      higherIsBetter: true,
      note: '架空の指標です。実機FPSやベンチマーク結果ではありません。'
    }
  },

  /* ------------------------------------------------------------------
   *  GPUチップの目安（機種の実測とは別枠）
   *  同じノートPC用GPUを使ったユーザー投稿の中央値。製品本体の計測値でも
   *  予測FPSでもない。TGP・冷却・個体・設定は揃っていない。
   *  機種側は gpu.chipRef にここの id を入れると比較画面に表示される。
   *  内蔵GPUはこの指標では未掲載。
   * ------------------------------------------------------------------ */
  gpuChipReference: {
    title: 'GPUチップの目安（実機スコアではありません）',
    benchmark: '3DMark Steel Nomad DX12 Graphics Score',
    basis: '同じノートPC用GPUを使ったユーザー投稿の中央値',
    publisher: 'UL Solutions',
    checkedAt: '2026-12-12',
    caveat: '製品本体の計測値でも予測FPSでもありません。投稿ごとにTGP（GPU電力）・冷却・個体・設定が揃っていないため、機種の比較には使いません。',
    chips: [
      { id: 'rtx-5050-laptop', name: 'GeForce RTX 5050 Laptop GPU', score: 2130, url: 'https://benchmarks.ul.com/hardware/gpu/NVIDIA%20GeForce%20RTX%205050%20%28notebook%29%2Breview' },
      { id: 'rtx-5060-laptop', name: 'GeForce RTX 5060 Laptop GPU', score: 2639, url: 'https://benchmarks.ul.com/hardware/gpu/NVIDIA%2BGeForce%2BRTX%2B5060%2B%28notebook%29' },
      { id: 'rtx-4060-laptop', name: 'GeForce RTX 4060 Laptop GPU', score: 2267, url: 'https://benchmarks.ul.com/hardware/gpu/NVIDIA%2BRTX%2B4060%2B%28notebook%29' },
      { id: 'rtx-4050-laptop', name: 'GeForce RTX 4050 Laptop GPU', score: 1786, url: 'https://benchmarks.ul.com/hardware/gpu/NVIDIA%2BRTX%2B4050%2B%28notebook%29/review' },
      { id: 'rtx-5070-laptop', name: 'GeForce RTX 5070 Laptop GPU', score: 3012, url: 'https://benchmarks.ul.com/en-sc/compare/best-gpus?amount=0&minRating=0&reverseOrder=true&sortBy=POPULARITY&types=MOBILE' },
      { id: 'rtx-5070-ti-laptop', name: 'GeForce RTX 5070 Ti Laptop GPU', score: 3847, url: 'https://benchmarks.ul.com/en-sc/compare/best-gpus?amount=0&minRating=0&reverseOrder=true&sortBy=POPULARITY&types=MOBILE' }
    ]
  },

  // Geekbench Browserの機種別集計と、単発投稿は区別する。
  cpuModelReference: {
    checkedAt: '2026-12-12',
    models: {
      "apple-mba13-m5-16-512": {
        "single": 3579,
        "multi": 17055,
        "url": "https://browser.geekbench.com/macs/macbook-air-13-inch-2026-10c-cpu-8c-gpu"
      },
      "apple-mba15-m5-16-512": {
        "single": 3580,
        "multi": 17074,
        "url": "https://browser.geekbench.com/macs/macbook-air-15-inch-2026-10c-cpu-10c-gpu"
      },
      "apple-mbp14-m5-24-1000": {
        "single": 3650,
        "multi": 17921,
        "url": "https://browser.geekbench.com/macs/macbook-pro-14-inch-2025"
      },
      "apple-macbook-neo-8-256": {
        "single": 2930,
        "multi": 7265,
        "url": "https://browser.geekbench.com/macs/macbook-neo"
      },
      "apple-mba15-m2-8-256": {
        "single": 2348,
        "multi": 9571,
        "url": "https://browser.geekbench.com/macs/mac14-15"
      },
      "apple-mba13-m3-8-256": {
        "single": 3023,
        "multi": 11658,
        "run": true,
        "version": "6.3.0",
        "url": "https://browser.geekbench.com/v6/cpu/5740966"
      }
    }
  },

  /* 出典の種類（画面の凡例にも使う） */
  sourceKinds: {
    measured: '実測（同一機種構成での計測）',
    'part-reference': 'パーツ目安（CPU/GPU単体の参考値。機種の実測ではない）',
    spec: 'メーカー仕様',
    sample: 'サンプル（架空データ）'
  },

  /* ------------------------------------------------------------------
   *  おすすめの比較ケース（比較画面のプリセット）
   * ------------------------------------------------------------------ */
  compareCases: [
    {
      "id": "air-2024-vs-2026",
      "title": "MacBook Air：2024年と2026年",
      "ids": [
        "apple-mba13-m3-8-256",
        "apple-mba13-m5-16-512"
      ],
      "note": "掲載構成では、新しいM5機はメモリ16GB・SSD 512GB、M3機は8GB・256GB。CPU欄ではM3の単発投稿とM5の機種別平均を区別しています。"
    },
    {
      "id": "creator-2024-vs-2026",
      "title": "動画編集：32GBと64GB",
      "ids": [
        "msi-prestige16-b1vfg-7003jp",
        "asus-proart-p16-h7606wp"
      ],
      "note": "掲載構成では、MSIは4K+有機EL・32GB、ASUSは3K有機EL・64GB。画面とメモリの違いを比べられます。書き出し速度は比較していません。"
    },
    {
      "id": "nitro-2024-vs-2026",
      "title": "ゲーム：同じRTX 4050で比較",
      "ids": [
        "acer-nitro-v15-anv15-51-f76y45",
        "acer-nitro-v15-anv15-42-f76z45"
      ],
      "note": "RTX 4050 Laptop GPUの名前は同じでも、CPU・保存容量・画面が異なります。個別の実機FPSは未確認です。"
    },
    {
      id: 'air13-vs-air15',
      title: '持ち運びと画面サイズ',
      ids: ['apple-mba13-m5-16-512', 'apple-mba15-m5-16-512'],
      note: '15型は本体が280g重く、この構成ではGPUコア数も異なります。GPU性能差の倍率は示しません。'
    },
    {
      id: 'asus5060-vs-msi4060',
      title: '重さとメモリ',
      ids: ['asus-tuf-a14-fa401um-r7r506016g', 'msi-katana15-b13vfk-0225jp'],
      note: '仕様上、本体はASUSが約790g軽く、メモリはMSIが16GB多い構成です。性能の勝敗は断定しません。'
    },
    {
      id: 'asus5050-vs-asus5060',
      title: '同じ重さ・CPUでGPUだけ違う',
      ids: ['asus-tuf-a14-fa401uh-r7r505016g', 'asus-tuf-a14-fa401um-r7r506016g'],
      note: '公称GPU最大電力・専用メモリ容量は同じでも別のGPUです。GPUチップごとの参考スコアも確認できますが、本体ごとの性能差とは別です。'
    }
  ],

  laptops: [
    /* ===================== メーカー公式で照合済み（確認日 2026-12-12） ===================== */
    {
      id: 'hp-pavilion-aero13-bg0011au',
      sample: false,
      maker: 'HP',
      model: 'HP Pavilion Aero 13',
      config: '13-bg0011AU（Ryzen 7 8840U / 16GB / 1TB）',
      os: 'Windows 11 Home',
      uses: ['work', 'mobile'],
      cpu: { name: 'Ryzen 7 8840U' },
      gpu: { name: 'Radeon 780M（CPU内蔵）', type: 'integrated', tgpW: null, vramGB: null, chipRef: null },
      memoryGB: 16,
      storageGB: 1000,
      weightKg: 0.99,
      weightApprox: true,
      display: { sizeInch: 13.3, resolution: '1920×1200', refreshHz: null },
      scores: { cpu: null, gpu: null },
      sources: [{ id: 'spec', label: 'HP仕様表（PDF）', url: 'https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/portables/personal/spec_pdf/pavilion_aero_13_bg.pdf#page=1', kind: 'spec', checkedAt: '2026-12-12' }]
    },
    {
      id: 'apple-mba13-m5-16-512',
      modelYear: 2026,
      sample: false,
      maker: 'Apple',
      model: 'MacBook Air 13インチ M5',
      config: '8コアGPU / 16GB / 512GB',
      os: 'macOS',
      uses: ['work', 'mobile'],
      cpu: { name: 'Apple M5（10コアCPU）' },
      gpu: { name: 'Apple M5 8コアGPU（CPU内蔵）', type: 'integrated', tgpW: null, vramGB: null, chipRef: null },
      memoryGB: 16,
      storageGB: 512,
      weightKg: 1.23,
      weightApprox: false,
      display: { sizeInch: 13.6, resolution: '2560×1664', refreshHz: null },
      scores: { cpu: null, gpu: null },
      sources: [{ id: 'spec', label: 'Apple 技術仕様', url: 'https://support.apple.com/ja-jp/126320', kind: 'spec', checkedAt: '2026-12-12' }]
    },
    {
      id: 'apple-mba15-m5-16-512',
      modelYear: 2026,
      sample: false,
      maker: 'Apple',
      model: 'MacBook Air 15インチ M5',
      config: '10コアGPU / 16GB / 512GB',
      os: 'macOS',
      uses: ['work', 'mobile'],
      cpu: { name: 'Apple M5（10コアCPU）' },
      gpu: { name: 'Apple M5 10コアGPU（CPU内蔵）', type: 'integrated', tgpW: null, vramGB: null, chipRef: null },
      memoryGB: 16,
      storageGB: 512,
      weightKg: 1.51,
      weightApprox: false,
      display: { sizeInch: 15.3, resolution: '2880×1864', refreshHz: null },
      scores: { cpu: null, gpu: null },
      sources: [{ id: 'spec', label: 'Apple 技術仕様', url: 'https://support.apple.com/ja-jp/126321', kind: 'spec', checkedAt: '2026-12-12' }]
    },
    {
      id: 'asus-tuf-a14-fa401uh-r7r505016g',
      modelYear: 2026,
      sample: false,
      maker: 'ASUS',
      model: 'ASUS TUF Gaming A14',
      config: 'FA401UH-R7R505016G（RTX 5050 Laptop / 16GB / 512GB）',
      os: 'Windows 11 Home',
      uses: ['game', 'mobile'],
      cpu: { name: 'Ryzen 7 260' },
      gpu: { name: 'GeForce RTX 5050 Laptop GPU', type: 'discrete', tgpW: 105, vramGB: 8, chipRef: 'rtx-5050-laptop' },
      memoryGB: 16,
      storageGB: 512,
      weightKg: 1.46,
      weightApprox: true,
      display: { sizeInch: 14, resolution: '2560×1600', refreshHz: null },
      scores: { cpu: null, gpu: null },
      sources: [{ id: 'spec', label: 'ASUS 構成別仕様', url: 'https://store.asus.com/jp/90nr0kq4-m002t0-asus-tuf-gaming-a14-2025.html', kind: 'spec', checkedAt: '2026-12-12' }]
    },
    {
      id: 'asus-tuf-a14-fa401um-r7r506016g',
      modelYear: 2026,
      sample: false,
      maker: 'ASUS',
      model: 'ASUS TUF Gaming A14',
      config: 'FA401UM-R7R506016G（RTX 5060 Laptop / 16GB / 512GB）',
      os: 'Windows 11 Home',
      uses: ['game', 'mobile', 'video'],
      cpu: { name: 'Ryzen 7 260' },
      gpu: { name: 'GeForce RTX 5060 Laptop GPU', type: 'discrete', tgpW: 105, vramGB: 8, chipRef: 'rtx-5060-laptop' },
      memoryGB: 16,
      storageGB: 512,
      weightKg: 1.46,
      weightApprox: true,
      display: { sizeInch: 14, resolution: '2560×1600', refreshHz: null },
      scores: { cpu: null, gpu: null },
      sources: [{ id: 'spec', label: 'ASUS 構成別仕様', url: 'https://store.asus.com/jp/asus-tuf-gaming-a14-fa401.html?config=90NR0KQ1-M002R0', kind: 'spec', checkedAt: '2026-12-12' }]
    },
    {
      id: 'msi-katana15-b13vfk-0225jp',
      modelYear: 2025,
      sample: false,
      maker: 'MSI',
      model: 'MSI Katana 15',
      config: 'B13VFK-0225JP（RTX 4060 Laptop / 32GB / 512GB）',
      os: 'Windows 11 Home',
      uses: ['game', 'video'],
      cpu: { name: 'Core i7-13620H' },
      gpu: { name: 'GeForce RTX 4060 Laptop GPU', type: 'discrete', tgpW: null, vramGB: 8, chipRef: 'rtx-4060-laptop' },
      memoryGB: 32,
      storageGB: 512,
      weightKg: 2.25,
      weightApprox: true,
      display: { sizeInch: 15.6, resolution: '1920×1080', refreshHz: 144 },
      scores: { cpu: null, gpu: null },
      sources: [
        { id: 'news', label: 'MSI 型番別発表', url: 'https://jp.msi.com/news/detail/Katana-15-B13VFK-0225JP-145505', kind: 'spec', checkedAt: '2026-12-12' },
        { id: 'spec', label: 'MSI 公式仕様表', url: 'https://jp.msi.com/Laptop/Katana-15-B13VX/Specification', kind: 'spec', checkedAt: '2026-12-12' }
      ]
    },

    /* 追加掲載：メーカー公式仕様を照合済み */
    {
      "id": "apple-macbook-neo-8-256",
      modelYear: 2026,
      "sample": false,
      "maker": "Apple",
      "model": "MacBook Neo",
      "config": "5コアGPU / 8GB / 256GB",
      "os": "macOS",
      "uses": [
        "work",
        "mobile"
      ],
      "cpu": {
        "name": "Apple A18 Pro（6コアCPU）"
      },
      "gpu": {
        "name": "Apple A18 Pro 5コアGPU（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 8,
      "storageGB": 256,
      "weightKg": 1.23,
      "weightApprox": false,
      "display": {
        "sizeInch": 13,
        "resolution": "2408×1506",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://www.apple.com/jp/macbook-neo/specs/",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "dynabook-gzha-w6gzha5cal",
      modelYear: 2026,
      "sample": false,
      "maker": "Dynabook",
      "model": "dynabook GZ/HA",
      "config": "W6GZHA5CAL（16GB / 512GB）",
      "os": "Windows 11 Home",
      "uses": [
        "work",
        "mobile"
      ],
      "cpu": {
        "name": "Core i5-1340P"
      },
      "gpu": {
        "name": "Intel Iris Xe（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 0.875,
      "weightApprox": true,
      "display": {
        "sizeInch": 13.3,
        "resolution": "1920×1080",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://dynabook.com/direct/w6gzha5cal.html",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra",
          "label": "メーカー補足仕様",
          "url": "https://dynabook.com/direct/pc/catalog/2026-spring/gzha/index.html",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "asus-zenbook-sora-ux3407qa-pu16548be",
      modelYear: 2025,
      "sample": false,
      "maker": "ASUS",
      "model": "ASUS Zenbook SORA",
      "config": "UX3407QA-PU16548BE（16GB / 512GB）",
      "os": "Windows 11 Home（Arm版）",
      "uses": [
        "work",
        "mobile"
      ],
      "cpu": {
        "name": "Snapdragon X X1-26-100"
      },
      "gpu": {
        "name": "Qualcomm Adreno（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 0.899,
      "weightApprox": true,
      "display": {
        "sizeInch": 14,
        "resolution": "1920×1200",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://store.asus.com/jp/asus-zenbook-sora-ux3407qa-pu16548be.html",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "hp-omnibook5-16-ag1014au",
      "sample": false,
      "maker": "HP",
      "model": "HP OmniBook 5 16-ag",
      "config": "16-ag1014AU（32GB / 1TB）",
      "os": "Windows 11 Home",
      "uses": [
        "work"
      ],
      "cpu": {
        "name": "Ryzen AI 7 350"
      },
      "gpu": {
        "name": "Radeon 860M（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 32,
      "storageGB": 1000,
      "weightKg": 1.79,
      "weightApprox": true,
      "display": {
        "sizeInch": 16,
        "resolution": "1920×1200",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/portables/personal/spec_pdf/omnibook_5_bcag.pdf#page=1",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "apple-mbp14-m5-24-1000",
      modelYear: 2025,
      "sample": false,
      "maker": "Apple",
      "model": "MacBook Pro 14インチ M5",
      "config": "10コアGPU / 24GB / 1TB",
      "os": "macOS",
      "uses": [
        "video",
        "work"
      ],
      "cpu": {
        "name": "Apple M5（10コアCPU）"
      },
      "gpu": {
        "name": "Apple M5 10コアGPU（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 24,
      "storageGB": 1000,
      "weightKg": 1.55,
      "weightApprox": false,
      "display": {
        "sizeInch": 14.2,
        "resolution": "3024×1964",
        "refreshHz": 120
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://support.apple.com/ja-jp/125405",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "msi-stealth-a16-6459jp",
      modelYear: 2025,
      "sample": false,
      "maker": "MSI",
      "model": "MSI Stealth A16 AI+",
      "config": "A3HWHG-6459JP（RTX 5070 Ti Laptop / 32GB / 1TB）",
      "os": "Windows 11 Pro",
      "uses": [
        "game",
        "video"
      ],
      "cpu": {
        "name": "Ryzen AI 7 350"
      },
      "gpu": {
        "name": "GeForce RTX 5070 Ti Laptop GPU",
        "type": "discrete",
        "tgpW": null,
        "vramGB": 12,
        "chipRef": "rtx-5070-ti-laptop"
      },
      "memoryGB": 32,
      "storageGB": 1000,
      "weightKg": 2.1,
      "weightApprox": true,
      "display": {
        "sizeInch": 16,
        "resolution": "2560×1600",
        "refreshHz": 240
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://jp.msi.com/news/detail/Vector-16-HX-AI-A2XWHG-0251JP-145897",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra",
          "label": "メーカー補足仕様",
          "url": "https://jp.msi.com/Laptop/Stealth-A16-AI-Plus-A3XWX/Specification",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },

    /* 追加掲載：過去モデル・売上集計掲載機・用途特化機 */
    {
      "id": "apple-mba15-m2-8-256",
      "sample": false,
      "maker": "Apple",
      "model": "MacBook Air 15インチ M2",
      "config": "10コアGPU / 8GB / 256GB",
      "modelYear": 2023,
      "os": "macOS",
      "uses": [
        "work"
      ],
      "cpu": {
        "name": "Apple M2（8コアCPU）"
      },
      "gpu": {
        "name": "Apple M2 10コアGPU（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 8,
      "storageGB": 256,
      "weightKg": 1.51,
      "weightApprox": false,
      "display": {
        "sizeInch": 15.3,
        "resolution": "2880×1864",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "大きめの画面と8GBメモリの旧世代構成。新しいAirと仕様差を比べやすい。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://support.apple.com/ja-jp/111346",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "apple-mba13-m3-8-256",
      "sample": false,
      "maker": "Apple",
      "model": "MacBook Air 13インチ M3",
      "config": "8コアGPU / 8GB / 256GB",
      "modelYear": 2024,
      "os": "macOS",
      "uses": [
        "work",
        "mobile"
      ],
      "cpu": {
        "name": "Apple M3（8コアCPU）"
      },
      "gpu": {
        "name": "Apple M3 8コアGPU（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 8,
      "storageGB": 256,
      "weightKg": 1.24,
      "weightApprox": false,
      "display": {
        "sizeInch": 13.6,
        "resolution": "2560×1664",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "13型Airの旧世代。新しいAirとのメモリ・ストレージ差が分かりやすい。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://support.apple.com/ja-jp/118551",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "microsoft-surface-laptop7-zgm00020",
      "sample": false,
      "maker": "Microsoft",
      "model": "Surface Laptop 第7世代 13.8インチ",
      "config": "ZGM-00020（16GB / 512GB）",
      "modelYear": 2024,
      "os": "Windows 11 Home（Arm版）",
      "uses": [
        "work",
        "mobile"
      ],
      "cpu": {
        "name": "Snapdragon X Plus"
      },
      "gpu": {
        "name": "Qualcomm Adreno（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 1.34,
      "weightApprox": true,
      "display": {
        "sizeInch": 13.8,
        "resolution": "2304×1536",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "縦に広い3:2のタッチ画面。資料閲覧や持ち運びで比較しやすい。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/ja-jp/microsoft-brand/documents/mcaps-atlife-2025MicrosoftSurfacelatestCatalog.pdf#page=13",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-1",
          "label": "メーカー補足資料",
          "url": "https://www.microsoft.com/ja-jp/store/b/surface",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "microsoft-surface-studio2-yzz00018",
      "sample": false,
      "maker": "Microsoft",
      "model": "Surface Laptop Studio 2",
      "config": "YZZ-00018（16GB / 512GB）",
      "modelYear": 2023,
      "os": "Windows 11 Pro",
      "uses": [
        "video"
      ],
      "cpu": {
        "name": "Core i7-13700H"
      },
      "gpu": {
        "name": "GeForce RTX 4050 Laptop GPU",
        "type": "discrete",
        "tgpW": 80,
        "vramGB": 6,
        "chipRef": "rtx-4050-laptop"
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 1.98,
      "weightApprox": false,
      "display": {
        "sizeInch": 14.4,
        "resolution": "2400×1600",
        "refreshHz": 120
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "タッチ・ペン対応と専用GPUを備えた制作向けの旧世代。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://www.microsoft.com/ja-jp/area/biz/surface/newstyle-surface-laptop",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-1",
          "label": "メーカー補足資料",
          "url": "https://support.microsoft.com/ja-jp/surface/models/surface-laptop-studio-2-features",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-2",
          "label": "メーカー補足資料",
          "url": "https://news.microsoft.com/wp-content/uploads/prod/sites/664/2023/09/Surface-Laptop-Studio-2-Fact-Sheet.pdf#page=3",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "asus-rog-g14-ga403uv-r9r4060g",
      "awardEvidence": {"label":"2024 グッドデザイン賞（シリーズ）","url":"https://rog.asus.com/jp/laptops/rog-zephyrus/rog-zephyrus-g14-2024/award/"},
      "sample": false,
      "maker": "ASUS",
      "model": "ROG Zephyrus G14（2024）",
      "config": "GA403UV-R9R4060G（32GB / 1TB）",
      "modelYear": 2024,
      "os": "Windows 11 Home",
      "uses": [
        "game",
        "mobile",
        "video"
      ],
      "cpu": {
        "name": "Ryzen 9 8945HS"
      },
      "gpu": {
        "name": "GeForce RTX 4060 Laptop GPU",
        "type": "discrete",
        "tgpW": 90,
        "vramGB": 8,
        "chipRef": "rtx-4060-laptop"
      },
      "memoryGB": 32,
      "storageGB": 1000,
      "weightKg": 1.5,
      "weightApprox": true,
      "display": {
        "sizeInch": 14,
        "resolution": "2880×1800",
        "refreshHz": 120
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "14型有機EL・約1.5kgと専用GPUを両立。軽さを重視するゲーム・制作向け。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://rog.asus.com/jp/laptops/rog-zephyrus/rog-zephyrus-g14-2024/spec/",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "acer-nitro-v15-anv15-51-f76y45",
      "sample": false,
      "maker": "Acer",
      "model": "Acer Nitro V 15（2024）",
      "config": "ANV15-51-F76Y45（16GB / 512GB）",
      "modelYear": 2024,
      "os": "Windows 11 Home",
      "uses": [
        "game"
      ],
      "cpu": {
        "name": "Core i7-13620H"
      },
      "gpu": {
        "name": "GeForce RTX 4050 Laptop GPU",
        "type": "discrete",
        "tgpW": null,
        "vramGB": 6,
        "chipRef": "rtx-4050-laptop"
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 2.11,
      "weightApprox": true,
      "display": {
        "sizeInch": 15.6,
        "resolution": "1920×1080",
        "refreshHz": 144
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "フルHD・144Hzの旧世代ゲーミング機。現行の同GPU構成と比べやすい。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://www.acer.com/jp-ja/laptops/nitro/nitro-v-15/pdp/NH.QN8SJ.007",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-1",
          "label": "メーカー補足資料",
          "url": "https://www.acer.com/jp-ja/about/news/20240123",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "msi-prestige16-b1vfg-7003jp",
      "sample": false,
      "maker": "MSI",
      "model": "MSI Prestige 16 AI Studio",
      "config": "B1VFG-7003JP（32GB / 1TB）",
      "modelYear": 2024,
      "os": "Windows 11 Pro",
      "uses": [
        "video",
        "work"
      ],
      "cpu": {
        "name": "Core Ultra 7 155H"
      },
      "gpu": {
        "name": "GeForce RTX 4060 Laptop GPU",
        "type": "discrete",
        "tgpW": null,
        "vramGB": 8,
        "chipRef": "rtx-4060-laptop"
      },
      "memoryGB": 32,
      "storageGB": 1000,
      "weightKg": 1.6,
      "weightApprox": false,
      "display": {
        "sizeInch": 16,
        "resolution": "3840×2400",
        "refreshHz": 60
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "4K+有機EL、32GB、NVIDIA Studio認証の制作向け。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://jp.msi.com/news/detail/Prestige-16-AI-Studio-B1VGG-5001JP-143072",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-1",
          "label": "メーカー補足資料",
          "url": "https://jp.msi.com/news/detail/msi_store_2024-143932",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "acer-nitro-v15-anv15-42-f76z45",
      "sample": false,
      "maker": "Acer",
      "model": "Acer Nitro V 15 AI（2026）",
      "config": "ANV15-42-F76Z45（16GB / 1TB）",
      "modelYear": 2026,
      "os": "Windows 11 Home",
      "uses": [
        "game"
      ],
      "cpu": {
        "name": "Ryzen 7 7445HS"
      },
      "gpu": {
        "name": "GeForce RTX 4050 Laptop GPU",
        "type": "discrete",
        "tgpW": 75,
        "vramGB": 6,
        "chipRef": "rtx-4050-laptop"
      },
      "memoryGB": 16,
      "storageGB": 1000,
      "weightKg": 2.1,
      "weightApprox": true,
      "display": {
        "sizeInch": 15.6,
        "resolution": "1920×1080",
        "refreshHz": 165
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "2024年のNitro V 15と同名GPU。SSD・画面・CPUなどの違いを比較できる。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://store.acer.com/ja-jp/acer-anv15-42-f76z45",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-1",
          "label": "メーカー補足資料",
          "url": "https://www.acer.com/jp-ja/about/news/20260423",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "asus-proart-p16-h7606wp",
      "sample": false,
      "maker": "ASUS",
      "model": "ASUS ProArt P16",
      "config": "H7606WP-LPAI9642R5070W（64GB / 2TB）",
      "modelYear": 2026,
      "os": "Windows 11 Home",
      "uses": [
        "video"
      ],
      "cpu": {
        "name": "Ryzen AI 9 HX 370"
      },
      "gpu": {
        "name": "GeForce RTX 5070 Laptop GPU",
        "type": "discrete",
        "tgpW": 105,
        "vramGB": 8,
        "chipRef": "rtx-5070-laptop"
      },
      "memoryGB": 64,
      "storageGB": 2000,
      "weightKg": null,
      "weightApprox": false,
      "display": {
        "sizeInch": 16,
        "resolution": "2880×1800",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "64GBメモリ、2TB SSD、3K有機ELを備えた動画・グラフィック制作用構成。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://store.asus.com/jp/90nb15k1-m00jx0-proart-p16-h7606-copilot-pc.html",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    },
    {
      "id": "nec-lavie-n16-pc-n1635lal",
      "sample": false,
      "maker": "NEC",
      "model": "LAVIE N16 N1635/LAL",
      "config": "PC-N1635LAL（16GB / 512GB）",
      "modelYear": 2026,
      "os": "Windows 11 Home",
      "uses": [
        "work"
      ],
      "cpu": {
        "name": "Core i3-1315U"
      },
      "gpu": {
        "name": "Intel UHD（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 2.2,
      "weightApprox": true,
      "display": {
        "sizeInch": 16,
        "resolution": "1920×1200",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "16型・16GBの家庭・書類作業向け。販売集計も選定の根拠に。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://www.nec-lavie.jp/navigate/products2/pc/261q/02/lavie/n16/spec/index.html",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ],
      "marketEvidence": {
        "label": "BCN 2026年11月 月間1位",
        "url": "https://www.bcnretail.com/ranking/monthly/contents_type%3D176"
      }
    },
    {
      "id": "lenovo-ideapad-slim3i-83k000pdjp",
      "sample": false,
      "maker": "Lenovo",
      "model": "IdeaPad Slim 3i Gen 10（14型）",
      "config": "83K000PDJP（16GB / 512GB）",
      "modelYear": 2026,
      "os": "Windows 11 Home",
      "uses": [
        "work",
        "mobile"
      ],
      "cpu": {
        "name": "Core i5-13420H"
      },
      "gpu": {
        "name": "Intel UHD（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": null,
      "weightApprox": false,
      "display": {
        "sizeInch": 14,
        "resolution": "1920×1200",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "14型・16GBの仕事・学業向け。販売集計も選定の根拠に。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://psref.lenovo.com/Detail/2551?M=83K000PDJP",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ],
      "marketEvidence": {
        "label": "BCN 11/30〜12/6 週間4位（2026年）",
        "url": "https://www.bcnretail.com/ranking/weekly/contents_type%3D147"
      }
    },
    {
      "id": "fujitsu-fmv-a53l2-fmva53l2ba",
      "sample": false,
      "maker": "富士通",
      "model": "FMV Note A A53-L2",
      "config": "FMVA53L2BA（16GB / 512GB）",
      "modelYear": 2026,
      "os": "Windows 11 Home",
      "uses": [
        "work"
      ],
      "cpu": {
        "name": "Ryzen 5 7535U"
      },
      "gpu": {
        "name": "AMD Radeon（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": 1.9,
      "weightApprox": true,
      "display": {
        "sizeInch": 16,
        "resolution": "1920×1200",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "16型でテンキーとDVDドライブを備えた家庭向けモデル。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://www.fmv.com/msd/p/note/note_a/fmva53l2ba",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        },
        {
          "id": "spec-extra-1",
          "label": "メーカー補足資料",
          "url": "https://www.fmv.com/20260602_news-press-releases.html",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ],
      "marketEvidence": {
        "label": "BCN 2026年11月 月間4位",
        "url": "https://www.bcnretail.com/ranking/monthly/contents_type%3D176"
      }
    },
    {
      "id": "lenovo-thinkpad-e14-21m300b0jp",
      "sample": false,
      "maker": "Lenovo",
      "model": "ThinkPad E14 Gen 6（AMD）",
      "config": "21M300B0JP（16GB / 512GB）",
      "modelYear": 2026,
      "os": "Windows 11 Pro",
      "uses": [
        "work"
      ],
      "cpu": {
        "name": "Ryzen 5 7535HS"
      },
      "gpu": {
        "name": "Radeon 660M（CPU内蔵）",
        "type": "integrated",
        "tgpW": null,
        "vramGB": null,
        "chipRef": null
      },
      "memoryGB": 16,
      "storageGB": 512,
      "weightKg": null,
      "weightApprox": false,
      "display": {
        "sizeInch": 14,
        "resolution": "1920×1200",
        "refreshHz": null
      },
      "scores": {
        "cpu": null,
        "gpu": null
      },
      "catalogNote": "Windows 11 Proを搭載した14型の仕事用。掲載年は日本向け型番の発表年。",
      "sources": [
        {
          "id": "spec",
          "label": "メーカー公式仕様",
          "url": "https://psref.lenovo.com/Detail/thinkpad_e14_gen_6_amd?M=21M300B0JP",
          "kind": "spec",
          "checkedAt": "2026-12-12"
        }
      ]
    }
  ]
};
