/* UniLingo Wave 2 — Mobile & Desktop Distribution (Inline Offline QR SVG Generator + Install Modal + 1,004 Audio Offline Cacher) */
(function () {
  'use strict';

  const CACHE_NAME = 'unilingo-audio-r21-colab';
  const SYNC_URL_KEY = 'unilingo-sync-url-v1';
  const DEFAULT_SYNC_URL = 'https://script.google.com/macros/s/AKfycbwHUxkI-1f460gRz49TSKoUqcxQFUL9CrzM-jq5Oq5rqzmWBS2HUeG56-CJp5SSOWPDUw/exec';

  // Complete verified audio manifest, including lazy-loaded lessons (1,004 MP3s).
  const AUDIO_FILES = "c01 c01_ice c02 c02_ice c03 c03_ice c04 c04_ice c05 c05_ice c06 c06_ice c07 c07_ice c08 c08_ice c09 c09_ice c10 c10_ice c11 c11_ice c12 c12_ice d1 d2 d3 d4 d5 d6 d7 d8 d9 g01 g02 g03 g04 g06 g07 g08 g09 g10 g11 g12 g13 g14 g15 g16 g17 g18 g19 g20 g21 g22 g23 g24 h01 h01_ice h02 h02_ice h03 h03_ice h04 h04_ice h05 h05_ice h06 h06_ice h07 h07_ice h08 h08_ice h09 h09_ice h10 h10_ice h11 h11_ice h12 h12_ice k01 k02 k03 k04 k05 k06 k07 k08 k09 l02_1 l02_2 l02_3 l02_4 l02_5 l02_6 l03_1 l03_2 l03_3 l03_4 l03_5 l03_6 l04_1 l04_2 l04_3 l04_4 l04_5 l04_6 l05_1 l05_2 l05_3 l05_4 l05_5 l05_6 l06_1 l06_2 l06_3 l06_4 l06_5 l06_6 l07_1 l07_2 l07_3 l07_4 l07_5 l07_6 l08_1 l08_2 l08_3 l08_4 l08_5 l08_6 l09_1 l09_2 l09_3 l09_4 l09_5 l09_6 l1 l10_1 l10_2 l10_3 l10_4 l10_5 l10_6 l11_1 l11_2 l11_3 l11_4 l11_5 l11_6 l12_1 l12_2 l12_3 l12_4 l12_5 l12_6 l13_1 l13_2 l13_3 l13_4 l13_5 l13_6 l14_1 l14_2 l14_3 l14_4 l14_5 l14_6 l15_1 l15_2 l15_3 l15_4 l15_5 l15_6 l16_1 l16_2 l16_3 l16_4 l16_5 l16_6 l17_1 l17_2 l17_3 l17_4 l17_5 l17_6 l18_1 l18_2 l18_3 l18_4 l18_5 l18_6 l19_1 l19_2 l19_3 l19_4 l19_5 l19_6 l2 l20_1 l20_2 l20_3 l20_4 l20_5 l20_6 l21_1 l21_2 l21_3 l21_4 l21_5 l21_6 l22_1 l22_2 l22_3 l22_4 l22_5 l22_6 l23_1 l23_2 l23_3 l23_4 l23_5 l23_6 l24_1 l24_2 l24_3 l24_4 l24_5 l24_6 l25_1 l25_2 l25_3 l25_4 l25_5 l25_6 l26_1 l26_2 l26_3 l26_4 l26_5 l26_6 l27_1 l27_2 l27_3 l27_4 l27_5 l27_6 l28_1 l28_2 l28_3 l28_4 l28_5 l28_6 l29_1 l29_2 l29_3 l29_4 l29_5 l29_6 l3 l30_1 l30_2 l30_3 l30_4 l30_5 l30_6 l4 l5 l6 l7 lg01 lg02 lg03 lg04 lg05 lg06 lg07 lg08 m1 m6 mp01 mp02 mp03 mp04 mp05 mp06 op01 op02 op03 op04 p01 p01_cr p02 p02_cr p03 p03_cr p04 p04_cr p05 p05_cr p06 p06_cr p07 p07_cr p08 p08_cr p09 p09_cr p10 p10_cr p11 p11_cr p12 p12_cr p13 p13_cr p14 p14_cr r01 r02 r03 r04 r05 s01 s02 s03 s04 s05 s06 s07 s08 s09 s1 s10 s11 s12 s13 s14 s15 sh01 sh02 sh03 v001 v002 v003 v004 v005 v006 v007 v008 v009 v010 v011 v012 v013 v014 v015 v016 v017 v018 v019 v020 v021 v022 v023 v024 v025 v026 v027 v028 v029 v030 v031 v032 v033 v034 v035 v036 v037 v038 v039 v040 v041 v042 v043 v044 v045 v046 v047 v048 v049 v050 v051 v052 v053 v054 v055 v056 v057 v058 v059 v060 v061 v062 v063 v064 v065 v066 v067 v068 v069 v070 v071 v072 v073 v074 v075 v076 v077 v078 v079 v080 v081 v082 v083 v084 v085 v086 v087 v088 v089 v090 v091 v092 v093 v094 v095 v096 v097 v098 v099 v100 v101 v102 v103 v104 v105 v106 v107 v108 v109 v110 v111 v112 v113 v114 v115 v116 v117 v118 v119 v120 v121 v122 v123 v124 v125 v126 v127 v128 v129 v130 v131 v132 v133 v134 v135 v136 v137 v138 v139 v140 v141 v142 v143 v144 v145 v146 v147 v148 v149 v150 v151 v152 v153 v154 v155 v156 v157 v158 v159 v160".split(" ").flatMap(id=>[id+".mp3",id+"_s.mp3"]);

  /* =========================================================================
   * 1. Tiny, Zero-Dependency QR Code SVG Generator (ISO/IEC 18004, EC Level M)
   *    Supports Versions 1..10 (up to 271 UTF-8 bytes) — ideal for any URL.
   * ========================================================================= */
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // EC Level M capacity & block structure for Versions 1..10:
  // [totalDataCodewords, ecPerBlock, g1Blocks, g1DataCW, g2Blocks, g2DataCW]
  const QR_M_SPECS = [
    null,
    [16, 10, 1, 16, 0, 0],   // V1 (21x21)
    [28, 16, 1, 28, 0, 0],   // V2 (25x25)
    [44, 26, 1, 44, 0, 0],   // V3 (29x29)
    [64, 18, 2, 32, 0, 0],   // V4 (33x33)
    [86, 24, 2, 43, 0, 0],   // V5 (37x37)
    [108, 16, 4, 27, 0, 0],  // V6 (41x41)
    [124, 18, 4, 31, 0, 0],  // V7 (45x45)
    [154, 22, 2, 38, 2, 39], // V8 (49x49)
    [182, 22, 3, 36, 2, 37], // V9 (53x53)
    [216, 26, 4, 43, 1, 44]  // V10 (57x57)
  ];

  const ALIGN_POS = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  // 15-bit BCH format info for EC Level M (00) + mask 0..7, XORed with 0x5412
  const FORMAT_INFO_M = [
    0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0
  ];

  // 18-bit BCH version info for Versions 7..10
  const VERSION_INFO = {
    7: 0x07c94,
    8: 0x085bc,
    9: 0x09a99,
    10: 0x0a4d3
  };

  function encodeUtf8(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return bytes;
  }

  function encodeQRMatrix(text) {
    const bytes = encodeUtf8(String(text || ''));
    let version = 1;
    for (; version <= 10; version++) {
      const capBits = QR_M_SPECS[version][0] * 8;
      const countBits = version <= 9 ? 8 : 16;
      const neededBits = 4 + countBits + bytes.length * 8;
      if (neededBits <= capBits) break;
    }
    if(version>10)throw new RangeError("QR capacity exceeded");

    const spec = QR_M_SPECS[version];
    const [totalDataCW, ecPerBlock, g1B, g1CW, g2B, g2CW] = spec;
    const countBits = version <= 9 ? 8 : 16;
    const maxBytes = Math.floor((totalDataCW * 8 - 4 - countBits) / 8);
    const payload = bytes.slice(0, maxBytes);

    // Build bitstream: Byte mode (0100) + length + payload + terminator
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, countBits);
    for (const b of payload) pushBits(b, 8);
    const maxBits = totalDataCW * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCW = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCW.push(byte);
    }
    let padToggle = 0;
    while (dataCW.length < totalDataCW) {
      dataCW.push(padToggle === 0 ? 0xec : 0x11);
      padToggle ^= 1;
    }

    // Split into blocks & compute Reed-Solomon EC
    const blocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < g1B; b++) {
      const blk = dataCW.slice(offset, offset + g1CW);
      offset += g1CW;
      blocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }
    for (let b = 0; b < g2B; b++) {
      const blk = dataCW.slice(offset, offset + g2CW);
      offset += g2CW;
      blocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }

    // Interleave data codewords, then EC codewords
    const finalCW = [];
    const maxDataLen = Math.max(g1CW, g2CW);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].length) finalCW.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        finalCW.push(ecBlocks[b][i]);
      }
    }

    const size = version * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size)); // 0=white, 1=black
    const fn = Array.from({ length: size }, () => new Uint8Array(size)); // 1=function/reserved

    function setFn(r, c, val) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mod[r][c] = val ? 1 : 0;
      fn[r][c] = 1;
    }

    function placeFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFn(r, c, dark ? 1 : 0);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment patterns
    const pos = ALIGN_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const cr = pos[i];
        const cc = pos[j];
        if (fn[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setFn(cr + dr, cc + dc, dark ? 1 : 0);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const dark = i % 2 === 0 ? 1 : 0;
      if (!fn[6][i]) setFn(6, i, dark);
      if (!fn[i][6]) setFn(i, 6, dark);
    }

    // Dark module
    setFn(4 * version + 9, 8, 1);

    // Reserve format info
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        fn[8][i] = 1;
        fn[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      fn[8][size - 1 - i] = 1;
      if (i < 7) fn[size - 1 - i][8] = 1;
    }

    // Version info for V7+
    if (version >= 7) {
      const vInfo = VERSION_INFO[version];
      for (let i = 0; i < 18; i++) {
        const bit = (vInfo >> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setFn(r, c, bit);
        setFn(c, r, bit);
      }
    }

    // Place data bits in zig-zag
    const dataBits = [];
    for (const cw of finalCW) {
      for (let i = 7; i >= 0; i--) dataBits.push((cw >> i) & 1);
    }
    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = dir === -1 ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!fn[r][c]) {
            mod[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          }
        }
      }
      dir = -dir;
    }

    // Evaluate all 8 masks
    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    function applyFormat(grid, m) {
      const fmt = FORMAT_INFO_M[m];
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        // Vertical strip
        if (i < 6) grid[i][8] = bit;
        else if (i < 8) grid[i + 1][8] = bit;
        else grid[size - 15 + i][8] = bit;
        // Horizontal strip
        if (i < 8) grid[8][size - 1 - i] = bit;
        else if (i < 9) grid[8][7] = bit;
        else grid[8][14 - i] = bit;
      }
    }

    function penalty(grid) {
      let score = 0;
      // N1: 5+ consecutive same-color modules
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) {
            run++;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === grid[r - 1][c]) {
            run++;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      // N2: 2x2 blocks
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = grid[r][c];
          if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
            score += 3;
          }
        }
      }
      // N3: finder-like 1:1:3:1:1 patterns
      const patA = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
      const patB = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
      const matchLine = (arr) => {
        for (let i = 0; i <= arr.length - 11; i++) {
          let okA = true, okB = true;
          for (let k = 0; k < 11; k++) {
            if (arr[i + k] !== patA[k]) okA = false;
            if (arr[i + k] !== patB[k]) okB = false;
          }
          if (okA || okB) score += 40;
        }
      };
      for (let r = 0; r < size; r++) matchLine(grid[r]);
      for (let c = 0; c < size; c++) {
        const col = [];
        for (let r = 0; r < size; r++) col.push(grid[r][c]);
        matchLine(col);
      }
      // N4: dark ratio
      let dark = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) dark += grid[r][c];
      }
      const pct = (dark * 100) / (size * size);
      const prev5 = Math.floor(pct / 5) * 5;
      const next5 = prev5 + 5;
      score += Math.min(Math.abs(prev5 - 50), Math.abs(next5 - 50)) * 2;
      return score;
    }

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const grid = mod.map((row) => Int8Array.from(row));
      const mf = maskFns[m];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!fn[r][c] && mf(r, c)) grid[r][c] ^= 1;
        }
      }
      applyFormat(grid, m);
      const sc = penalty(grid);
      if (sc < bestScore) {
        bestScore = sc;
        bestGrid = grid;
      }
    }

    return bestGrid;
  }

  function makeQRSvg(text, opts) {
    const grid = encodeQRMatrix(text);
    const size = grid.length;
    const quiet = (opts && typeof opts.quiet === 'number') ? opts.quiet : 4;
    const total = size + quiet * 2;
    const fg = (opts && opts.fg) || '#111111';
    const bg = (opts && opts.bg) || '#ffffff';

    let d = '';
    for (let r = 0; r < size; r++) {
      let runStart = -1;
      for (let c = 0; c <= size; c++) {
        const bit = c < size ? grid[r][c] : 0;
        if (bit === 1 && runStart === -1) {
          runStart = c;
        } else if (bit === 0 && runStart !== -1) {
          d += `M${runStart + quiet},${r + quiet}h${c - runStart}v1h-${c - runStart}z`;
          runStart = -1;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="220" height="220" shape-rendering="crispEdges" role="img" aria-label="QR Code">` +
      `<rect width="${total}" height="${total}" fill="${bg}" rx="4"/>` +
      `<path d="${d}" fill="${fg}"/>` +
      `</svg>`;
  }

  /* =========================================================================
   * 2. PWA Install Prompt Capture & Offline 1,004-Audio Cacher
   * ========================================================================= */
  let deferredPrompt = typeof window !== "undefined" ? window.UniLingoEarlyInstallPrompt || null : null;
  let isInstalled = false;

  if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      refreshModalInstallState();
    });
    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      isInstalled = true;
      refreshModalInstallState();
    });
  }

  function isStandalone() {
    if (typeof window === 'undefined') return false;
    return isInstalled ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  const LIVE_INVITE_URL = 'https://uckgethiopiaon.github.io/unilingo/';

  function getStoredSyncUrl() {
    if (typeof localStorage === 'undefined') return '';
    try {
      const raw = String(localStorage.getItem(SYNC_URL_KEY) || '').trim();
      if (/^https:\/\/.+/i.test(raw)) {
        const parsed = new URL(raw);
        if (parsed.protocol === 'https:') return raw;
      }
    } catch (_) {}
    return '';
  }

  function applySyncQueryParam() {
    if (typeof location === 'undefined' || !location.search) return;
    try {
      const params = new URLSearchParams(location.search);
      if (!params.has('sync')) return;
      const raw = String(params.get('sync') || '').trim();
      let validSyncUrl = '';
      if (/^https:\/\/.+/i.test(raw)) {
        try {
          const parsed = new URL(raw);
          if (parsed.protocol === 'https:') validSyncUrl = raw;
        } catch (_) {}
      }
      if (validSyncUrl && typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(SYNC_URL_KEY, validSyncUrl);
        } catch (_) {}
      }
      params.delete('sync');
      const rest = params.toString();
      const cleanUrl = location.pathname + (rest ? '?' + rest : '') + (location.hash || '');
      if (typeof history !== 'undefined' && history.replaceState) {
        history.replaceState(null, '', cleanUrl);
      }
      if (validSyncUrl && typeof window !== 'undefined') {
        if (window.UniLingoSync && typeof window.UniLingoSync.pullNow === 'function') {
          window.UniLingoSync.pullNow({ silent: true });
        } else if (typeof document !== 'undefined') {
          document.addEventListener('DOMContentLoaded', () => {
            if (window.UniLingoSync && typeof window.UniLingoSync.pullNow === 'function') {
              window.UniLingoSync.pullNow({ silent: true });
            }
          }, { once: true });
        }
      }
    } catch (_) {}
  }

  if (typeof window !== 'undefined') {
    applySyncQueryParam();
  }

  function getAudioFiles() {
    // Include lazy-loaded courses before a learner has opened them.
    return AUDIO_FILES.slice();
  }

  function formatCount(n, lang) {
    try {
      return Number(n).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US');
    } catch (_) {
      return String(n);
    }
  }

  function isLoopbackOrFile() {
    if (typeof location === 'undefined') return true;
    const h = location.hostname;
    return location.protocol === 'file:' || h === '127.0.0.1' || h === 'localhost' || h === '::1';
  }

  function getShareUrl() {
    let baseUrl = '';
    if (isLoopbackOrFile()) {
      baseUrl = LIVE_INVITE_URL;
    } else {
      const cleanPath = location.pathname.replace(/\/index\.html$/, '/');
      baseUrl = location.hostname === 'uckgethiopiaon.github.io'
        ? LIVE_INVITE_URL
        : (location.origin + cleanPath);
    }
    const syncUrl = getStoredSyncUrl();
    if (syncUrl && syncUrl !== DEFAULT_SYNC_URL) {
      baseUrl += (baseUrl.includes('?') ? '&' : '?') + 'sync=' + encodeURIComponent(syncUrl);
    }
    return baseUrl;
  }

  async function cacheAllAudio(onProgress,ids) {
    const selected=ids&&new Set(ids);
    const files=getAudioFiles().filter(f=>!selected||selected.has(f.replace(/(?:_s)?\.mp3$/,'')));
    const total = files.length;
    const fileFor=window.UniLingo?.audioFile;
    const urls = files.map((f) => `./audio/${fileFor?fileFor(f.slice(0,-4)):f}`);
    const lang = getLang();
    const fmtTotal = formatCount(total, lang);

    if (typeof caches === 'undefined' || (typeof location !== 'undefined' && location.protocol === 'file:')) {
      const msg = lang === 'pt'
        ? `Abra via https:// ou http:// para salvar os ${fmtTotal} áudios offline.`
        : `Open via https:// or http:// to cache all ${fmtTotal} audios offline.`;
      if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(msg);
      return { total, cached: 0, newlyCached: 0, unsupported: true };
    }

    let cache;
    try {cache=await caches.open(CACHE_NAME)} catch(_){
      window.UniLingo?.toast(lang==='pt'?'Armazenamento indisponível.':'Offline storage unavailable.');
      return {total,cached:0,unsupported:true}
    }
    let cached=0;
    let done = 0;
    let newlyCached = 0;
    let idx = 0;
    const concurrency = navigator.connection?.saveData?2:4;

    const worker = async () => {
      while (idx < total) {
        const url = urls[idx++];
        try {
          const hit = await cache.match(url);
          if (hit?.status===200) cached++; else {
            const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
            let res;
            try{res=await fetch(url+"?voice=r21-colab",{signal:controller.signal,cache:"reload"});
            if(res.ok)await res.clone().arrayBuffer();
            }finally{clearTimeout(timer)}
            if (res?.status===200 && !res.headers.get("content-type")?.includes("text/html")) {
              if(!(await cache.match(url)))await cache.put(url, res);
              newlyCached++;cached++;
            }
          }
        } catch (_) {
          // Continue on individual network hiccup
        }
        done++;
        if (typeof onProgress === 'function') {
          onProgress({ done, total, newlyCached, cached });
        }
      }
    };

    await Promise.all(Array.from({ length: concurrency }, worker));

    // Also notify active Service Worker if present
    if (!selected && navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({type:'WARM_OFFLINE_APP'});

    }

    const doneMsg = cached<total ? (lang==='pt'?`${cached}/${total} salvos. Tente novamente.`:`${cached}/${total} saved. Retry to download missing clips.`) : lang === 'pt'
      ? `Todos os ${fmtTotal} áudios prontos para uso offline!`
      : `All ${fmtTotal} audios cached for offline use!`;
    if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(doneMsg);
    return { total, cached, newlyCached };
  }

  if (typeof window !== 'undefined') {
    window.UniLingoCacheAllAudio = cacheAllAudio;
  }

  /* =========================================================================
   * 3. Install Modal UI (Bilingual PT/EN, 4-Platform Tabs, QR + Audio Cache)
   * ========================================================================= */
  function getLang() {
    if (typeof window !== 'undefined' && window.UniLingo && typeof window.UniLingo.lang === 'function') {
      return window.UniLingo.lang();
    }
    return 'pt';
  }

  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  const COPY = {
    pt: {
      title: 'Instalar UniLingo — Celular & Notebook',
      sub: 'Aponte a câmera do celular para o QR Code ou instale direto no seu aparelho.',
      qrTitle: 'QR Code para Celular',
      readyLan: 'Pronto! Aponte a câmera do iPhone ou Android para abrir no celular:',
      localWarn: 'Aberto localmente — o QR Code aponta automaticamente para o link oficial da equipe para qualquer celular escanear!',
      copyBtn: 'Copiar Link',
      copied: 'Link copiado!',
      pwaBtn: 'Instalar App Agora (PWA)',
      pwaReady: 'Pronto para instalar com 1 clique neste navegador.',
      pwaInstalled: 'App já instalado em modo standalone!',
      pwaFallback: 'No iPhone (Chrome ou Safari): toque em Compartilhar (ícone ↑ no topo no Chrome ou embaixo no Safari) → Adicionar à Tela de Início. No Android/Windows Chrome: clique em Instalar.',
      tabsLabel: 'Como instalar em cada aparelho',
      audioTitle: 'Pacote Offline ({N} Áudios Neurais)',
      audioDesc: 'Salve todos os {N} áudios em amárico no aparelho para estudar sem internet.',
      audioBtn: 'Baixar Todos os {N} Áudios Offline',
      audioWorking: 'Salvando áudios...',
      audioDone: '{N} áudios salvos offline!',
      close: 'Fechar',
      platforms: {
        iphone: {
          label: 'iPhone (Chrome / Safari)',
          steps: [
            'Abra este link no <b>Chrome</b> (ou Safari) do seu iPhone.',
            'No <b>Chrome</b>, toque no ícone <b>Compartilhar</b> (quadrado com ↑ no canto superior direito da barra de endereço; no Safari fica embaixo).',
            'Role e toque em <b>Adicionar à Tela de Início</b> — vira ícone de app na hora (regra padrão do iOS para Chrome/Safari).'
          ]
        },
        android: {
          label: 'Android (Chrome)',
          steps: [
            'Abra este link no <b>Chrome</b> do seu Android.',
            'Toque no <b>Menu</b> (⋮ no canto superior direito).',
            'Toque em <b>Instalar aplicativo</b> (ou Adicionar à tela inicial).'
          ]
        },
        windows: {
          label: 'Windows (Chrome/Edge)',
          steps: [
            'Abra o UniLingo no <b>Chrome</b> ou <b>Microsoft Edge</b>.',
            'Clique no ícone <b>Instalar</b> (⊕) no canto direito da barra de endereços.',
            'Confirme em <b>Instalar</b> para usar como Desktop App.'
          ]
        },
        mac: {
          label: 'Mac (UniLingo.app)',
          steps: [
            'App nativo standalone: rode <code>./mac/build.sh</code> para gerar <b>mac/build/UniLingo.app</b> (já inclui HTML, mascote e {N} MP3s).',
            'Ou no <b>Chrome / Safari</b> do Mac: clique no ícone Instalar na barra ou <b>Arquivo → Adicionar ao Dock</b>.'
          ]
        }
      }
    },
    en: {
      title: 'Install UniLingo — Phone & Laptop',
      sub: 'Point your phone camera at the QR code or install directly on your device.',
      qrTitle: 'Phone Camera QR Code',
      readyLan: 'Ready! Point your iPhone or Android camera to open on your phone:',
      localWarn: 'Opened locally — QR code automatically points to the live team invite URL so any phone can scan it!',
      copyBtn: 'Copy URL',
      copied: 'URL copied!',
      pwaBtn: 'Install App Now (PWA)',
      pwaReady: 'One-click browser install is ready on this device.',
      pwaInstalled: 'Already running as an installed standalone app!',
      pwaFallback: 'On iPhone (Chrome or Safari): tap Share (↑ icon top-right in Chrome, bottom in Safari) → Add to Home Screen. On Android/Windows Chrome: click Install.',
      tabsLabel: 'Quick install guide by platform',
      audioTitle: 'Offline Audio Pack ({N} Neural MP3s)',
      audioDesc: 'Cache all {N} Amharic audio files on your device for 100% offline study.',
      audioBtn: 'Offline Cache All {N} Audios',
      audioWorking: 'Caching audios...',
      audioDone: 'All {N} audios cached offline!',
      close: 'Close',
      platforms: {
        iphone: {
          label: 'iPhone (Chrome / Safari)',
          steps: [
            'Open this URL in <b>Chrome</b> (or Safari) on your iPhone.',
            'In <b>Chrome</b>, tap the <b>Share</b> icon (box with ↑ at top-right of the address bar; bottom bar in Safari).',
            'Scroll down and tap <b>Add to Home Screen</b> — saves as a full-screen Home Screen app (iOS uses Share → Add to Home Screen for both Chrome and Safari).'
          ]
        },
        android: {
          label: 'Android (Chrome)',
          steps: [
            'Open this URL in <b>Chrome</b> on your Android.',
            'Tap the <b>Menu</b> (⋮ in the top-right corner).',
            'Tap <b>Install App</b> (or Add to Home screen).'
          ]
        },
        windows: {
          label: 'Windows (Chrome/Edge)',
          steps: [
            'Open UniLingo in <b>Chrome</b> or <b>Microsoft Edge</b>.',
            'Click the <b>Install icon</b> (⊕) on the right side of the address bar.',
            'Click <b>Install</b> to run it as a standalone Desktop App.'
          ]
        },
        mac: {
          label: 'Mac (UniLingo.app)',
          steps: [
            'Standalone native bundle: run <code>./mac/build.sh</code> to build <b>mac/build/UniLingo.app</b> (embeds HTML, mascot & all {N} MP3s).',
            'Or in <b>Chrome / Safari</b> on Mac: click the address-bar Install icon or <b>File → Add to Dock</b>.'
          ]
        }
      }
    }
  };

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('ul-install-style')) return;
    const style = document.createElement('style');
    style.id = 'ul-install-style';
    style.textContent = `
      .ul-inst-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(8,22,15,.68);backdrop-filter:blur(4px);display:grid;place-items:center;padding:14px;overflow-y:auto}
      .ul-inst-card{width:100%;max-width:620px;background:var(--bg,#fff);color:var(--ink,#14211a);border:2px solid var(--line,#dbe6df);border-radius:22px;box-shadow:0 22px 54px rgba(0,0,0,.32);overflow:hidden;max-height:92vh;display:flex;flex-direction:column}
      .ul-inst-head{display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(135deg,#085738,#0b6b45);color:#fff;border-bottom:4px solid var(--gold,#f2b705)}
      .ul-inst-head img{width:44px;height:44px;border-radius:12px;background:#fff;border:2px solid var(--gold,#f2b705);object-fit:contain;padding:2px;flex:none}
      .ul-inst-head h2{margin:0;font-size:18px;line-height:1.2}
      .ul-inst-head p{margin:2px 0 0;font-size:13px;opacity:.9}
      .ul-inst-close{margin-left:auto;width:36px;height:36px;border-radius:10px;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font-size:20px;line-height:1;display:grid;place-items:center;flex:none}
      .ul-inst-body{padding:16px 18px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:14px}
      .ul-inst-qrbox{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;background:var(--card,#f4f8f5);border:2px solid var(--line,#dbe6df);border-radius:16px;padding:14px}
      .ul-inst-qrsvg{background:#fff;padding:8px;border-radius:12px;border:2px solid var(--line,#dbe6df);display:grid;place-items:center;width:168px;height:168px}
      .ul-inst-qrsvg svg{width:100%;height:100%;display:block}
      .ul-inst-url{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;background:var(--bg,#fff);border:1.5px solid var(--line,#dbe6df);padding:7px 10px;border-radius:10px;word-break:break-all;margin:8px 0}
      .ul-inst-badge{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px}
      .ul-inst-badge.ok{background:var(--soft,#e7f3ec);color:var(--gd,#0b6b45)}
      .ul-inst-badge.warn{background:var(--warm,#fff9e6);color:var(--gold-ink,#8a6400);border:1px solid var(--warm-line,#f0d788)}
      .ul-inst-tabs{display:flex;gap:6px;flex-wrap:wrap}
      .ul-inst-tab{padding:7px 12px;border-radius:11px;border:2px solid var(--line,#dbe6df);background:var(--card,#f4f8f5);font-size:13px;font-weight:700}
      .ul-inst-tab[aria-selected=true]{background:var(--g,#0b6b45);color:#fff;border-color:var(--g,#0b6b45)}
      .ul-inst-panel{background:var(--card,#f4f8f5);border:2px solid var(--line,#dbe6df);border-radius:14px;padding:12px 14px;font-size:14px}
      .ul-inst-panel ol{margin:4px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:5px}
      .ul-inst-audio{background:var(--soft,#e7f3ec);border:2px solid var(--line,#dbe6df);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
      .ul-inst-prog{height:10px;border-radius:99px;background:rgba(0,0,0,.12);overflow:hidden;display:none}
      .ul-inst-prog i{display:block;height:100%;width:0%;background:var(--g,#0b6b45);transition:width .15s}
      @media(max-width:540px){.ul-inst-qrbox{grid-template-columns:1fr;justify-items:center;text-align:center}}
    `;
    document.head.appendChild(style);
  }

  let activePlatform = 'iphone';

  function detectDefaultPlatform() {
    if (typeof navigator === 'undefined') return 'iphone';
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'iphone';
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
    if (/Mac/i.test(ua)) return 'mac';
    return 'iphone';
  }

  function refreshModalInstallState() {
    const slot = typeof document !== 'undefined' && document.getElementById('ul-inst-pwa-slot');
    if (!slot) return;
    const c = COPY[getLang()] || COPY.pt;
    if (isStandalone()) {
      slot.innerHTML = `<span class="ul-inst-badge ok">✓ ${escHtml(c.pwaInstalled)}</span>`;
    } else if (deferredPrompt) {
      slot.innerHTML = `<button type="button" class="btn y" id="ul-inst-pwa-btn" style="width:100%">⬇ ${escHtml(c.pwaBtn)}</button><p class="small mut" style="margin:6px 0 0">${escHtml(c.pwaReady)}</p>`;
      const btn = document.getElementById('ul-inst-pwa-btn');
      if (btn) {
        btn.onclick = async () => {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          try { await deferredPrompt.userChoice; } catch (_) {}
          deferredPrompt = null;
          window.UniLingoEarlyInstallPrompt=null;
          refreshModalInstallState();
        };
      }
    } else {
      slot.innerHTML = `<p class="small mut" style="margin:0">${escHtml(c.pwaFallback)}</p>`;
    }
  }

  function closeModal() {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('ul-install-modal');
    if (el) el.remove();
  }

  function openModal() {
    if (typeof document === 'undefined') return;
    injectStyles();
    closeModal();

    activePlatform = detectDefaultPlatform();
    const lang = getLang();
    const c = COPY[lang] || COPY.pt;
    const shareUrl = getShareUrl();
    const localMode = isLoopbackOrFile();
    let qrSvg;
    try{qrSvg=makeQRSvg(shareUrl)}catch{qrSvg=lang==="pt"?"Link longo. Copie abaixo.":"Long link. Copy it below."}
    const audioCountFmt = formatCount(getAudioFiles().length, lang);
    const audioTitle = c.audioTitle.replace('{N}', audioCountFmt);
    const audioDesc = c.audioDesc.replace('{N}', audioCountFmt);
    const audioBtnTxt = c.audioBtn.replace('{N}', audioCountFmt);
    const audioDoneTxt = c.audioDone.replace('{N}', audioCountFmt);

    const wrap = document.createElement('div');
    wrap.id = 'ul-install-modal';
    wrap.className = 'ul-inst-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', c.title);

    const platformKeys = ['iphone', 'android', 'windows', 'mac'];
    wrap.innerHTML = `
      <div class="ul-inst-card">
        <div class="ul-inst-head">
          <img src="mascot-anbessa.jpg" alt="Anbessa">
          <div>
            <h2>${escHtml(c.title)}</h2>
            <p>${escHtml(c.sub)}</p>
          </div>
          <button type="button" class="ul-inst-close" id="ul-inst-close" aria-label="${escHtml(c.close)}">×</button>
        </div>
        <div class="ul-inst-body">
          <div class="ul-inst-qrbox">
            <div class="ul-inst-qrsvg">${qrSvg}</div>
            <div>
              <span class="ul-inst-badge ok">✓ ${localMode ? (lang === 'pt' ? 'Link Oficial da Equipe' : 'Live Team Invite') : 'HTTPS / Wi-Fi'}</span>
              <p class="small" style="margin:8px 0 0">${escHtml(localMode ? c.localWarn : c.readyLan)}</p>
              <div class="ul-inst-url">${escHtml(shareUrl)}</div>
              <button type="button" class="btn o" id="ul-inst-copy" style="min-height:38px;padding:6px 14px;font-size:13px">${escHtml(c.copyBtn)}</button>
            </div>
          </div>

          <div id="ul-inst-pwa-slot"></div>

          <div>
            <div class="small" style="font-weight:700;margin-bottom:6px">${escHtml(c.tabsLabel)}</div>
            <div class="ul-inst-tabs" role="tablist">
              ${platformKeys.map((k) => `<button type="button" class="ul-inst-tab" role="tab" data-plat="${k}" aria-selected="${k === activePlatform}">${escHtml(c.platforms[k].label)}</button>`).join('')}
            </div>
            <div class="ul-inst-panel" id="ul-inst-plat-panel" style="margin-top:8px"></div>
          </div>

          <div class="ul-inst-audio">
            <div>
              <b>🔊 ${escHtml(audioTitle)}</b>
              <p class="small mut" style="margin:2px 0 0">${escHtml(audioDesc)}</p>
            </div>
            <button type="button" class="btn" id="ul-inst-audio-btn" style="min-height:42px">${escHtml(audioBtnTxt)}</button>
            <div class="ul-inst-prog" id="ul-inst-prog"><i id="ul-inst-prog-bar"></i></div>
            <div class="small mut" id="ul-inst-audio-status"></div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(wrap);
    refreshModalInstallState();

    const renderPlat = (k) => {
      activePlatform = k;
      wrap.querySelectorAll('[data-plat]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.plat === k)));
      const panel = document.getElementById('ul-inst-plat-panel');
      if (panel) {
        panel.innerHTML = `<ol>${c.platforms[k].steps.map((s) => `<li>${s.replace('{N}', audioCountFmt)}</li>`).join('')}</ol>`;
      }
    };
    renderPlat(activePlatform);

    wrap.querySelectorAll('[data-plat]').forEach((b) => {
      b.onclick = () => renderPlat(b.dataset.plat);
    });

    document.getElementById('ul-inst-close').onclick = closeModal;
    wrap.onclick = (e) => { if (e.target === wrap) closeModal(); };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeModal();
        document.removeEventListener('keydown', onKey);
      }
    };
    document.addEventListener('keydown', onKey);

    document.getElementById('ul-inst-copy').onclick = async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(c.copied);
      } catch (_) {
        if (window.UniLingo && window.UniLingo.toast) window.UniLingo.toast(shareUrl);
      }
    };

    const audioBtn = document.getElementById('ul-inst-audio-btn');
    audioBtn.onclick = async () => {
      audioBtn.disabled = true;
      audioBtn.textContent = c.audioWorking;
      const progWrap = document.getElementById('ul-inst-prog');
      const progBar = document.getElementById('ul-inst-prog-bar');
      const statusEl = document.getElementById('ul-inst-audio-status');
      if (progWrap) progWrap.style.display = 'block';

      const res = await cacheAllAudio(({ done, total, cached }) => {
        const pct = Math.round((done / total) * 100);
        if (progBar) progBar.style.width = `${pct}%`;
        if (statusEl) statusEl.textContent = `${cached} / ${total}`;
      });

      audioBtn.disabled = false;
      audioBtn.textContent = res && (res.unsupported || res.cached<res.total) ? audioBtnTxt : audioDoneTxt;
    };
  }

  if(typeof window!=="undefined"){
    window.UniLingoInstall = {
      open: openModal,
      close: closeModal,
      makeQRSvg,
      isStandalone,
      getShareUrl
    };
  } else if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makeQRSvg, encodeQRMatrix, AUDIO_FILES, getAudioFiles };
  }
})();
