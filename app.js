(() => {
  'use strict';

  const STORAGE_KEY = 'ktuai_summit_raffle_v2';

  // Sponsor & Stant Avı Sekme Tanımları (En iyi sahne akışı sırasıyla)
  const TABS = [
    {
      id: 'stant-avi',
      name: 'Stant Avı (Mahal Waffle)',
      pool: 'stant',
      logo: 'assets/sponsors/mahal-waffle.png',
      isStant: true,
      prizes: [
        { id: 'stant-waffle', label: '5 Adet Waffle', title: 'Stant Avı — Mahal Wafflecı (5 Waffle)', count: 5 }
      ]
    },
    {
      id: 'sopung',
      name: 'Sopung',
      pool: 'qr',
      logo: 'assets/sponsors/sopung.png',
      prizes: [
        { id: 'sopung-menu', label: "3'lü Menü (2 Adet)", title: "Sopung — 3'lü Menü", count: 2 }
      ]
    },
    {
      id: 'no1',
      name: 'No1',
      pool: 'qr',
      logo: 'assets/sponsors/no1.png',
      prizes: [
        { id: 'no1-menu', label: 'Dürümlü Patatesli İçecekli Menü (2 Adet)', title: 'No1 — Dürümlü Patatesli İçecekli Menü', count: 2 }
      ]
    },
    {
      id: 'hera-cafe',
      name: 'Hera Cafe',
      pool: 'qr',
      logo: 'assets/sponsors/hera-cafe.png',
      prizes: [
        { id: 'hera-menu', label: 'Yemek Menü (4 Adet)', title: 'Hera Cafe — Yemek Menü', count: 4 }
      ]
    },
    {
      id: 'colado',
      name: 'Colado Coffee',
      pool: 'qr',
      logo: 'assets/sponsors/colado.png',
      prizes: [
        { id: 'colado-kahve', label: 'Ücretsiz Kahve (5 Kişi)', title: 'Colado Coffee — Ücretsiz Kahve', count: 5 }
      ]
    },
    {
      id: 'istanbul-kir-pidesi',
      name: 'İstanbul Kır Pidesi',
      pool: 'qr',
      logo: 'assets/sponsors/istanbul-kir-pidesi.png',
      prizes: [
        { id: 'ikp-menu', label: "2'li Kır Pide + 1 Ayran Menü (7 Adet)", title: "İstanbul Kır Pidesi — 2'li Kır Pide + Ayran", count: 7 }
      ]
    },
    {
      id: 'mila-cafe',
      name: 'Mila Cafe',
      pool: 'qr',
      logo: 'assets/sponsors/mila-cafe.png',
      prizes: [
        {
          id: 'mila-all',
          label: 'Dürüm & Pilav Çekilişi',
          title: 'Mila Cafe — Dürüm+Ayran & Pilav+Ayran',
          count: 8,
          breakdown: [
            { count: 3, label: 'Mila Dürüm + Ayran' },
            { count: 5, label: 'Pilav + Ayran' }
          ]
        }
      ]
    },
    {
      id: 'teol',
      name: 'Teol Dil Kursu (Final)',
      tier: 'GÜMÜŞ SPONSOR',
      pool: 'qr',
      logo: 'assets/sponsors/teol.png',
      prizes: [
        {
          id: 'teol-all',
          label: 'Dil Kursu Çekilişi',
          title: 'Teol Dil Kursu — 6 Aylık / 3 Aylık / %50 İndirim',
          count: 6,
          breakdown: [
            { count: 2, label: '6 Aylık Ücretsiz Kurs' },
            { count: 2, label: '3 Aylık Ücretsiz Kurs' },
            { count: 2, label: '%50 İndirim' }
          ]
        }
      ]
    }
  ];

  const state = {
    activeTabId: 'sopung',
    activePrizeId: 'sopung-menu',
    drawerPool: 'qr', // 'qr' | 'stant'
    pools: {
      qr: { rawText: '', rawRecords: [], sessions: [], nameCol: null, contactCol: null, scoreCol: null },
      stant: { rawText: '', rawRecords: [], nameCol: null, contactCol: null, scoreCol: null }
    },
    minScore: 6,
    minSessions: 1,
    winnerCount: 2,
    reserveCount: 2,
    autoReserve: true,
    excludePrevious: true,
    isRolling: false,
    history: []
  };

  const el = {
    tabsBar: document.getElementById('tabsBar'),
    drawerToggleBtn: document.getElementById('drawerToggleBtn'),
    drawerCloseBtn: document.getElementById('drawerCloseBtn'),
    doneDrawerBtn: document.getElementById('doneDrawerBtn'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    setupDrawer: document.getElementById('setupDrawer'),
    poolListLabel: document.getElementById('poolListLabel'),
    fileInput: document.getElementById('fileInput'),
    pasteInput: document.getElementById('pasteInput'),
    applyListBtn: document.getElementById('applyListBtn'),
    loadSampleBtn: document.getElementById('loadSampleBtn'),
    poolStatus: document.getElementById('poolStatus'),
    stantBlock: document.getElementById('stantBlock'),
    minScoreInput: document.getElementById('minScoreInput'),
    minScoreDec: document.getElementById('minScoreDec'),
    minScoreInc: document.getElementById('minScoreInc'),
    stantHint: document.getElementById('stantHint'),
    sessionFilterBlock: document.getElementById('sessionFilterBlock'),
    minSessionsInput: document.getElementById('minSessionsInput'),
    minSessionsDec: document.getElementById('minSessionsDec'),
    minSessionsInc: document.getElementById('minSessionsInc'),
    sessionHint: document.getElementById('sessionHint'),
    clearSessionsBtn: document.getElementById('clearSessionsBtn'),
    prizeInput: document.getElementById('prizeInput'),
    winnerCountInput: document.getElementById('winnerCountInput'),
    winnerDec: document.getElementById('winnerDec'),
    winnerInc: document.getElementById('winnerInc'),
    reserveCountInput: document.getElementById('reserveCountInput'),
    reserveDec: document.getElementById('reserveDec'),
    reserveInc: document.getElementById('reserveInc'),
    autoReserveToggle: document.getElementById('autoReserveToggle'),
    excludePreviousToggle: document.getElementById('excludePreviousToggle'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    resetHistoryBtn: document.getElementById('resetHistoryBtn'),
    sponsorLogoWrap: document.getElementById('sponsorLogoWrap'),
    sponsorLogoImg: document.getElementById('sponsorLogoImg'),
    stageModeLabel: document.getElementById('stageModeLabel'),
    tierBadge: document.getElementById('tierBadge'),
    stagePrizeTitle: document.getElementById('stagePrizeTitle'),
    prizePills: document.getElementById('prizePills'),
    stageMeta: document.getElementById('stageMeta'),
    drumBox: document.getElementById('drumBox'),
    drumKicker: document.getElementById('drumKicker'),
    drumName: document.getElementById('drumName'),
    drumPrimaryList: document.getElementById('drumPrimaryList'),
    drawBtn: document.getElementById('drawBtn'),
    resultsArea: document.getElementById('resultsArea'),
    reserveWinnersList: document.getElementById('reserveWinnersList'),
    confettiCanvas: document.getElementById('confettiCanvas')
  };

  function getActiveTab() {
    return TABS.find((t) => t.id === state.activeTabId) || TABS[0];
  }

  function getActivePrize() {
    const tab = getActiveTab();
    return tab.prizes.find((p) => p.id === state.activePrizeId) || tab.prizes[0];
  }

  function getLastDrawForPrize(prizeId) {
    for (let i = state.history.length - 1; i >= 0; i--) {
      if (state.history[i].prizeId === prizeId) return state.history[i];
    }
    return null;
  }

  function openDrawer(poolToShow) {
    if (poolToShow) {
      state.drawerPool = poolToShow;
      syncDrawerPoolInputs();
    }
    el.setupDrawer.classList.add('is-open');
    el.drawerBackdrop.classList.add('is-open');
    el.setupDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    el.setupDrawer.classList.remove('is-open');
    el.drawerBackdrop.classList.remove('is-open');
    el.setupDrawer.setAttribute('aria-hidden', 'true');
  }

  function cryptoRandomInt(max) {
    if (max <= 0) return 0;
    const array = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;
    let rand;
    do {
      window.crypto.getRandomValues(array);
      rand = array[0];
    } while (rand >= limit);
    return rand % max;
  }

  function shuffleCrypto(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = cryptoRandomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLocaleLowerCase('tr-TR')
      .replace(/\s+/g, ' ');
  }

  function computeOptimalReserves(winners, poolSize) {
    const recommended = Math.max(0, winners * 2);
    if (poolSize > 0) {
      return Math.min(recommended, Math.max(0, poolSize - winners));
    }
    return recommended;
  }

  function detectDelimiter(lines) {
    const sample = lines.slice(0, 5).join('\n');
    const counts = {
      '\t': (sample.match(/\t/g) || []).length,
      ';': (sample.match(/;/g) || []).length,
      ',': (sample.match(/,/g) || []).length
    };
    let best = ',';
    let max = 0;
    for (const [delim, count] of Object.entries(counts)) {
      if (count > max) {
        max = count;
        best = delim;
      }
    }
    return max > 0 ? best : null;
  }

  function splitDelimitedLine(line, delimiter) {
    const out = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delimiter && !inQuotes) {
        out.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    out.push(current.trim());
    return out;
  }

  function parseInputText(raw) {
    const text = String(raw || '').replace(/^\uFEFF/, '').trim();
    if (!text) return { records: [], columns: [] };

    if (text.startsWith('[') || text.startsWith('{')) {
      try {
        const parsed = JSON.parse(text);
        const arr = Array.isArray(parsed) ? parsed : (parsed.participants || parsed.data || []);
        if (Array.isArray(arr) && arr.length > 0 && typeof arr[0] === 'object') {
          const cols = Array.from(new Set(arr.flatMap((r) => Object.keys(r))));
          return { records: arr, columns: cols };
        }
      } catch (_) {
        // fall through
      }
    }

    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) return { records: [], columns: [] };

    const delimiter = detectDelimiter(lines);
    if (!delimiter) {
      return {
        records: lines.map((name) => ({ 'Ad Soyad': name })),
        columns: ['Ad Soyad']
      };
    }

    const rows = lines.map((l) => splitDelimitedLine(l, delimiter));
    const firstRow = rows[0];
    const headerKeywords = ['ad', 'isim', 'name', 'soyad', 'mail', 'eposta', 'e-posta', 'tel', 'puan', 'skor', 'dogru', 'doğru', 'score', 'ogrenci', 'öğrenci', 'no'];
    const looksLikeHeader = firstRow.some((cell) =>
      headerKeywords.some((kw) => normalizeText(cell).includes(kw))
    );

    let columns;
    let dataRows;
    if (looksLikeHeader && rows.length > 1) {
      columns = firstRow.map((c, idx) => c || `Sütun ${idx + 1}`);
      dataRows = rows.slice(1);
    } else {
      const colCount = Math.max(...rows.map((r) => r.length));
      columns = Array.from({ length: colCount }, (_, i) => {
        if (i === 0) return 'Ad Soyad';
        if (i === 1 && rows.some((r) => /^\d+([.,]\d+)?$/.test(r[1] || ''))) return 'Puan';
        if (i === 1) return 'İletişim';
        if (i === 2 && rows.some((r) => /^\d+([.,]\d+)?$/.test(r[2] || ''))) return 'Puan';
        return `Sütun ${i + 1}`;
      });
      dataRows = rows;
    }

    const records = dataRows.map((r) => {
      const obj = {};
      columns.forEach((col, i) => {
        obj[col] = r[i] !== undefined ? r[i] : '';
      });
      return obj;
    });

    return { records, columns };
  }

  function detectColumnsForRecords(columns, records) {
    const findCol = (patterns) =>
      columns.find((c) => patterns.some((p) => normalizeText(c).includes(p))) || null;

    const nameCol =
      findCol(['ad soyad', 'ad_soyad', 'isim', 'full name', 'name', 'katılımcı', 'ad']) ||
      columns[0] ||
      null;

    const contactCol = findCol(['e-posta', 'eposta', 'email', 'mail', 'telefon', 'tel', 'öğrenci', 'ogrenci', 'no']);

    let scoreCol = findCol(['puan', 'skor', 'doğru', 'dogru', 'score', 'correct', 'stand', 'stant']);
    if (!scoreCol) {
      scoreCol = columns.find((col) => {
        if (col === nameCol || col === contactCol) return false;
        const vals = records.map((r) => String(r[col] ?? '').trim()).filter(Boolean);
        if (vals.length === 0) return false;
        const numCount = vals.filter((v) => /^-?\d+([.,]\d+)?$/.test(v)).length;
        return numCount / vals.length >= 0.7;
      }) || null;
    }
    return { nameCol, contactCol, scoreCol };
  }

  function detectColumnsForPool(poolKey, columns, records) {
    const poolObj = state.pools[poolKey];
    const detected = detectColumnsForRecords(columns, records);
    poolObj.nameCol = detected.nameCol;
    poolObj.contactCol = detected.contactCol;
    poolObj.scoreCol = detected.scoreCol;
  }

  function parseNumericScore(val) {
    if (val === null || val === undefined || val === '') return NaN;
    const str = String(val).trim().replace(',', '.');
    const slashMatch = str.match(/^(\d+(?:\.\d+)?)\s*\/\s*\d+/);
    if (slashMatch) return parseFloat(slashMatch[1]);
    return parseFloat(str);
  }

  function getPreviousWinnerKeys(poolKey) {
    const keys = new Set();
    state.history.forEach((draw) => {
      if (draw.pool === poolKey) {
        draw.primary.forEach((p) => keys.add(p.key));
      }
    });
    return keys;
  }

  function getProcessedPool(poolKey) {
    const poolObj = state.pools[poolKey];
    const prevKeys = state.excludePrevious ? getPreviousWinnerKeys(poolKey) : new Set();

    // Multi-session aggregation for QR pool
    if (poolKey === 'qr' && poolObj.sessions && poolObj.sessions.length > 0) {
      const personMap = new Map();

      poolObj.sessions.forEach((session) => {
        const seenInSession = new Set();
        session.records.forEach((row) => {
          const rawName = session.nameCol ? String(row[session.nameCol] || '').trim() : '';
          if (!rawName) return;

          const rawContact = session.contactCol ? String(row[session.contactCol] || '').trim() : '';
          const key = rawContact ? normalizeText(rawContact) : normalizeText(rawName);
          if (seenInSession.has(key)) return;
          seenInSession.add(key);

          const existing = personMap.get(key);
          if (!existing) {
            personMap.set(key, {
              key,
              name: rawName,
              contact: rawContact,
              score: null,
              sessionCount: 1
            });
          } else {
            existing.sessionCount += 1;
          }
        });
      });

      const minReq = Math.max(1, state.minSessions);
      return Array.from(personMap.values()).filter((p) => {
        if (prevKeys.has(p.key)) return false;
        return p.sessionCount >= minReq;
      });
    }

    const dedupMap = new Map();
    poolObj.rawRecords.forEach((row) => {
      const rawName = poolObj.nameCol ? String(row[poolObj.nameCol] || '').trim() : '';
      if (!rawName) return;

      const rawContact = poolObj.contactCol ? String(row[poolObj.contactCol] || '').trim() : '';
      const key = rawContact ? normalizeText(rawContact) : normalizeText(rawName);
      const score = poolObj.scoreCol ? parseNumericScore(row[poolObj.scoreCol]) : NaN;

      const existing = dedupMap.get(key);
      if (!existing) {
        dedupMap.set(key, {
          key,
          name: rawName,
          contact: rawContact,
          score: Number.isNaN(score) ? null : score
        });
      } else if (!Number.isNaN(score) && (existing.score === null || score > existing.score)) {
        existing.score = score;
      }
    });

    const unique = Array.from(dedupMap.values());
    return unique.filter((p) => {
      if (prevKeys.has(p.key)) return false;
      if (poolKey === 'stant' && poolObj.scoreCol) {
        if (p.score === null || p.score < state.minScore) return false;
      }
      return true;
    });
  }

  function selectTab(tabId) {
    const tab = TABS.find((t) => t.id === tabId) || TABS[0];
    state.activeTabId = tab.id;
    state.activePrizeId = tab.prizes[0].id;
    state.drawerPool = tab.pool;

    const prize = getActivePrize();
    el.prizeInput.value = prize.title;
    state.winnerCount = prize.count;
    el.winnerCountInput.value = prize.count;

    syncDrawerPoolInputs();
    updateUI();
  }

  function selectPrize(prizeId) {
    const tab = getActiveTab();
    const prize = tab.prizes.find((p) => p.id === prizeId);
    if (!prize) return;

    state.activePrizeId = prize.id;
    el.prizeInput.value = prize.title;
    state.winnerCount = prize.count;
    el.winnerCountInput.value = prize.count;
    updateUI();
  }

  function syncDrawerPoolInputs() {
    el.pasteInput.value = state.pools[state.drawerPool].rawText || '';
    if (state.drawerPool === 'stant') {
      el.poolListLabel.textContent = 'Stant Avı Skor Listesi';
      el.stantBlock.classList.remove('is-hidden');
      el.sessionFilterBlock.classList.add('is-hidden');
      const scoreCol = state.pools.stant.scoreCol;
      el.stantHint.textContent = scoreCol
        ? `"${scoreCol}" değeri en az ${state.minScore} olanlar dahil edilir.`
        : 'Puan sütunu yoksa listedeki tüm isimler dahil edilir.';
    } else if (state.drawerPool === 'stand') {
      el.poolListLabel.textContent = 'Kulüp Standı Oyunu Listesi';
      el.stantBlock.classList.add('is-hidden');
      el.sessionFilterBlock.classList.add('is-hidden');
    } else {
      el.poolListLabel.textContent = 'Oturum Yoklama Listeleri (1–4. Oturum)';
      el.stantBlock.classList.add('is-hidden');
      el.sessionFilterBlock.classList.remove('is-hidden');
      const sessCount = state.pools.qr.sessions.length;
      if (sessCount > 0) {
        const eligibleCount = getProcessedPool('qr').length;
        el.sessionHint.textContent = `${sessCount} oturum yüklendi • En az ${state.minSessions} oturuma katılan: ${eligibleCount} kişi`;
        el.clearSessionsBtn.classList.remove('is-hidden');
      } else {
        el.sessionHint.textContent = "4 oturum CSV'sini birlikte seçerseniz en az 3'üne katılanları otomatik süzer.";
        el.clearSessionsBtn.classList.add('is-hidden');
      }
    }
  }

  function renderTabs() {
    el.tabsBar.innerHTML = '';
    TABS.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isActive = tab.id === state.activeTabId;
      const allDrawn = tab.prizes.every((p) => Boolean(getLastDrawForPrize(p.id)));
      btn.className = `tab-btn${isActive ? ' is-active' : ''}${tab.isStant ? ' tab-btn--stant' : ''}`;
      btn.innerHTML = `${allDrawn ? '<span class="tab-btn__dot" title="Çekiliş yapıldı"></span>' : ''}${escapeHtml(tab.name)}`;
      btn.addEventListener('click', () => selectTab(tab.id));
      el.tabsBar.appendChild(btn);
    });
  }

  function renderPrizePills(tab) {
    if (tab.prizes.length <= 1) {
      el.prizePills.classList.add('is-hidden');
      el.prizePills.innerHTML = '';
      return;
    }

    el.prizePills.classList.remove('is-hidden');
    el.prizePills.innerHTML = '';
    tab.prizes.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isDrawn = Boolean(getLastDrawForPrize(p.id));
      btn.className = `prize-pill${p.id === state.activePrizeId ? ' is-active' : ''}${isDrawn ? ' is-drawn' : ''}`;
      btn.textContent = p.label;
      btn.addEventListener('click', () => selectPrize(p.id));
      el.prizePills.appendChild(btn);
    });
  }

  function updateUI() {
    const tab = getActiveTab();
    const prize = getActivePrize();
    const activePoolKey = tab.pool;
    const eligible = getProcessedPool(activePoolKey);
    const count = eligible.length;

    const drawerEligibleCount = getProcessedPool(state.drawerPool).length;
    el.poolStatus.textContent = `${drawerEligibleCount} kişi hazır`;

    renderTabs();
    renderPrizePills(tab);

    // Logo display (auto-hides gracefully if image file doesn't exist yet)
    if (tab.logo) {
      el.sponsorLogoImg.onload = () => el.sponsorLogoWrap.classList.remove('is-hidden');
      el.sponsorLogoImg.onerror = () => el.sponsorLogoWrap.classList.add('is-hidden');
      el.sponsorLogoImg.src = tab.logo;
      el.sponsorLogoImg.alt = `${tab.name} Logo`;
    } else {
      el.sponsorLogoWrap.classList.add('is-hidden');
    }

    el.stageModeLabel.textContent = tab.isStant
      ? 'STANT AVI ÇEKİLİŞİ (14.00)'
      : (tab.isStand ? 'KULÜP STANDI OYUNU' : 'SON OTURUM ÇEKİLİŞİ');
    if (tab.tier) {
      el.tierBadge.textContent = tab.tier;
      el.tierBadge.classList.remove('is-hidden');
    } else {
      el.tierBadge.classList.add('is-hidden');
    }

    if (state.autoReserve) {
      state.reserveCount = computeOptimalReserves(state.winnerCount, count);
      el.reserveCountInput.value = state.reserveCount;
    }

    el.reserveCountInput.disabled = state.autoReserve;
    el.reserveDec.disabled = state.autoReserve;
    el.reserveInc.disabled = state.autoReserve;

    const prizeTitle = el.prizeInput.value.trim() || prize.title;
    el.stagePrizeTitle.textContent = prizeTitle;

    if (count === 0) {
      el.stageMeta.textContent = tab.isStant
        ? 'Stant Avı listesini yüklemek için sağ üstten "Liste & Ayarlar"ı açın'
        : (tab.isStand
          ? 'Kulüp Standı listesini yüklemek için sağ üstten "Liste & Ayarlar"ı açın'
          : 'Son oturum QR listesini yüklemek için sağ üstten "Liste & Ayarlar"ı açın');
    } else {
      el.stageMeta.textContent = `${count} Katılımcı • ${state.winnerCount} Asil + ${state.reserveCount} Yedek`;
    }

    el.drawBtn.disabled = state.isRolling || count < state.winnerCount || state.winnerCount < 1;

    const existingDraw = getLastDrawForPrize(prize.id);
    if (!state.isRolling) {
      if (existingDraw) {
        renderDrawOnStage(existingDraw);
      } else {
        renderDrawOnStage(null, count);
      }
    }

    el.exportCsvBtn.disabled = state.history.length === 0;
    el.resetHistoryBtn.disabled = state.history.length === 0;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderDrawOnStage(draw, readyCount = 0) {
    if (!draw) {
      el.drumBox.classList.remove('is-done');
      el.drumKicker.classList.add('is-hidden');
      el.drumPrimaryList.classList.add('is-hidden');
      el.drumPrimaryList.innerHTML = '';
      el.drumName.classList.remove('is-hidden');
      el.drumName.textContent = readyCount > 0 ? `${readyCount} Kişi Çekilişe Hazır` : 'Çekilişe Hazır';
      el.resultsArea.classList.add('is-hidden');
      el.reserveWinnersList.innerHTML = '';
      return;
    }

    el.drumBox.classList.add('is-done');
    el.drumKicker.textContent = draw.primary.length === 1 ? 'ASİL KAZANAN' : 'ASİL KAZANANLAR';
    el.drumKicker.classList.remove('is-hidden');

    if (draw.primary.length === 1) {
      el.drumName.textContent = draw.primary[0].name;
      el.drumName.classList.remove('is-hidden');
      el.drumPrimaryList.classList.add('is-hidden');
    } else {
      el.drumName.classList.add('is-hidden');
      el.drumPrimaryList.innerHTML = '';
      draw.primary.forEach((p, i) => {
        const li = document.createElement('li');
        li.className = 'drum__list-item';
        const awardHtml = p.award ? `<span class="drum__award">${escapeHtml(p.award)}</span>` : '';
        li.innerHTML = `<span>${i + 1}. ${escapeHtml(p.name)}</span>${awardHtml}`;
        el.drumPrimaryList.appendChild(li);
      });
      el.drumPrimaryList.classList.remove('is-hidden');
    }

    if (draw.reserves.length === 0) {
      el.resultsArea.classList.add('is-hidden');
      el.reserveWinnersList.innerHTML = '';
      return;
    }

    el.resultsArea.classList.remove('is-hidden');
    el.reserveWinnersList.innerHTML = '';
    draw.reserves.forEach((r, idx) => {
      const li = document.createElement('li');
      li.className = 'result-item result-item--reserve';
      li.innerHTML = `
        <span class="result-item__rank">YEDEK #${idx + 1}</span>
        <span class="result-item__name">${escapeHtml(r.name)}</span>
      `;
      el.reserveWinnersList.appendChild(li);
    });
  }

  function spinDrumOnce(pool, durationMs) {
    return new Promise((resolve) => {
      const startTime = performance.now();
      let lastTick = 0;

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const interval = 40 + Math.pow(progress, 2.3) * 170;

        if (now - lastTick >= interval) {
          const pick = pool[cryptoRandomInt(pool.length)];
          el.drumName.textContent = pick.name;
          lastTick = now;
        }

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          resolve();
        }
      }

      requestAnimationFrame(tick);
    });
  }

  function waitMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function runDraw() {
    const tab = getActiveTab();
    const prize = getActivePrize();
    const eligible = getProcessedPool(tab.pool);
    if (eligible.length < state.winnerCount || state.isRolling) return;

    closeDrawer();
    state.isRolling = true;
    el.drawBtn.disabled = true;
    el.drumBox.classList.remove('is-done', 'is-hit');
    el.drumBox.classList.add('is-rolling');
    el.drumKicker.classList.remove('is-hidden');
    el.drumName.classList.remove('is-hidden');
    el.drumPrimaryList.classList.add('is-hidden');
    el.drumPrimaryList.innerHTML = '';
    el.resultsArea.classList.add('is-hidden');

    const shuffled = shuffleCrypto(eligible);
    const primary = shuffled.slice(0, state.winnerCount).map((p, idx) => {
      let award = '';
      if (prize.breakdown && prize.breakdown.length > 0) {
        let cursor = 0;
        for (const tier of prize.breakdown) {
          if (idx >= cursor && idx < cursor + tier.count) {
            award = tier.label;
            break;
          }
          cursor += tier.count;
        }
      }
      return { ...p, award };
    });
    const reserves = shuffled.slice(state.winnerCount, state.winnerCount + state.reserveCount);

    const spinDuration = primary.length === 1 ? 1600 : 950;

    for (let i = 0; i < primary.length; i++) {
      const winner = primary[i];
      el.drumBox.classList.remove('is-hit');
      el.drumBox.classList.add('is-rolling');
      el.drumKicker.classList.add('is-rolling');
      el.drumKicker.textContent = primary.length === 1
        ? 'ASİL KAZANAN SEÇİLİYOR...'
        : `${i + 1}. ASİL SEÇİLİYOR${winner.award ? ` • ${winner.award.toUpperCase()}` : '...'}`;

      await spinDrumOnce(eligible, spinDuration);

      // Reveal this winner with punch
      el.drumBox.classList.remove('is-rolling');
      el.drumBox.classList.add('is-hit');
      el.drumKicker.classList.remove('is-rolling');
      el.drumKicker.textContent = primary.length === 1
        ? 'ASİL KAZANAN'
        : `${i + 1}. ASİL KAZANAN${winner.award ? ` • ${winner.award.toUpperCase()}` : ''}`;
      el.drumName.textContent = winner.name;

      if (primary.length > 1) {
        el.drumPrimaryList.classList.remove('is-hidden');
        const li = document.createElement('li');
        li.className = 'drum__list-item';
        const awardHtml = winner.award ? `<span class="drum__award">${escapeHtml(winner.award)}</span>` : '';
        li.innerHTML = `<span>${i + 1}. ${escapeHtml(winner.name)}</span>${awardHtml}`;
        el.drumPrimaryList.appendChild(li);

        await waitMs(650);
      }
    }

    el.drumBox.classList.remove('is-hit');
    finalizeDraw(tab, prize, primary, reserves);
  }

  function finalizeDraw(tab, prize, primary, reserves) {
    state.isRolling = false;
    el.drumBox.classList.remove('is-rolling');

    const drawRecord = {
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      pool: tab.pool,
      tabId: tab.id,
      prizeId: prize.id,
      prize: el.prizeInput.value.trim() || prize.title,
      primary,
      reserves
    };

    state.history.push(drawRecord);
    saveHistory();

    renderDrawOnStage(drawRecord);
    updateUI();
    launchConfetti();
  }

  function applyRawTextToPool(poolKey, rawText) {
    const { records, columns } = parseInputText(rawText);
    state.pools[poolKey].rawText = rawText;
    state.pools[poolKey].rawRecords = records;
    detectColumnsForPool(poolKey, columns, records);
    if (poolKey === 'qr') {
      const detected = detectColumnsForRecords(columns, records);
      state.pools.qr.sessions = records.length > 0
        ? [{ fileName: 'Yapıştırılan Liste', records, ...detected }]
        : [];
      state.minSessions = 1;
      el.minSessionsInput.value = 1;
    }
    syncDrawerPoolInputs();
    updateUI();
  }

  function applySessionFilesToQrPool(fileEntries) {
    const sessions = [];
    fileEntries.forEach(({ name, text }) => {
      const { records, columns } = parseInputText(text);
      if (records.length > 0) {
        const detected = detectColumnsForRecords(columns, records);
        sessions.push({ fileName: name, records, ...detected });
      }
    });
    state.pools.qr.sessions = sessions;
    state.pools.qr.rawText = sessions.map((s) => `• ${s.fileName} (${s.records.length} kayıt)`).join('\n');
    state.minSessions = sessions.length >= 3 ? 3 : 1;
    el.minSessionsInput.value = state.minSessions;
    syncDrawerPoolInputs();
    updateUI();
  }

  function loadSampleData() {
    const firstNames = [
      'Ahmet', 'Ayşe', 'Mehmet', 'Zeynep', 'Emirhan', 'Elif', 'Burak', 'Selin',
      'Kerem', 'İrem', 'Deniz', 'Buse', 'Mert', 'Nisa', 'Kaan', 'Ece',
      'Yiğit', 'Melis', 'Taha', 'Ebrar', 'Oğuzhan', 'Zehra', 'Furkan', 'Sena',
      'Batuhan', 'Aslıhan', 'Yusuf', 'Ceren', 'Alperen', 'Sude', 'Caner', 'Yağmur',
      'Umut', 'Berfin', 'Arda', 'Beyza', 'Enes', 'Dilara', 'Eren', 'Defne'
    ];
    const lastNames = [
      'Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Yıldız', 'Yıldırım', 'Öztürk',
      'Aydın', 'Özdemir', 'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kara',
      'Koç', 'Kurt', 'Özkan', 'Şimşek', 'Polat', 'Korkmaz', 'Aksoy', 'Tekin',
      'Güneş', 'Taş', 'Bulut', 'Erdem', 'Karahan', 'Soylu', 'Aksu', 'Yüksel',
      'Karabulut', 'Turan', 'Sarı', 'Keskin', 'Ünal', 'Avcı', 'Kaplan', 'Güler'
    ];

    const isStant = state.drawerPool === 'stant';
    const rows = [isStant ? 'Ad Soyad,E-posta,Doğru Sayısı' : 'Ad Soyad,E-posta'];

    for (let i = 0; i < 80; i++) {
      const fn = firstNames[i % firstNames.length];
      const ln = lastNames[(i * 7 + Math.floor(i / firstNames.length) * 3) % lastNames.length];
      const slug = `${fn}.${ln}.${i + 1}`
        .toLocaleLowerCase('tr-TR')
        .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
        .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c');

      if (isStant) {
        const score = i % 5 === 0 ? 5 : 6 + (i % 3); // ~64 kişi >= 6 doğru
        rows.push(`${fn} ${ln},${slug}@ktu.edu.tr,${score}`);
      } else {
        rows.push(`${fn} ${ln},${slug}@ktu.edu.tr`);
      }
    }

    const sample = rows.join('\n');
    el.pasteInput.value = sample;
    applyRawTextToPool(state.drawerPool, sample);
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
    } catch (_) {
      // ignore
    }
  }

  function loadHistory() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) state.history = parsed;
      }
    } catch (_) {
      state.history = [];
    }
  }

  function exportHistoryCsv() {
    if (state.history.length === 0) return;
    const rows = [['Saat', 'Havuz', 'Ödül', 'Sıra', 'Ad Soyad', 'İletişim', 'Puan']];
    state.history.forEach((draw) => {
      const poolLabel = draw.pool === 'stant' ? 'Stant Avı' : (draw.pool === 'stand' ? 'Kulüp Standı' : 'Son Oturum QR');
      draw.primary.forEach((p, idx) => {
        rows.push([draw.timestamp, poolLabel, p.award ? `${draw.prize} (${p.award})` : draw.prize, `Asil #${idx + 1}`, p.name, p.contact || '', p.score !== null ? p.score : '']);
      });
      draw.reserves.forEach((r, idx) => {
        rows.push([draw.timestamp, poolLabel, draw.prize, `Yedek #${idx + 1}`, r.name, r.contact || '', r.score !== null ? r.score : '']);
      });
    });

    const csv = '\uFEFF' + rows.map((r) =>
      r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ktuai-summit-cekilis-sonuclari.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#0284c7', '#2563eb', '#38bdf8', '#059669', '#f59e0b'];
    const particles = Array.from({ length: 80 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 4,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vRot;
        p.alpha -= 0.011;
        if (p.alpha > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    requestAnimationFrame(frame);
  }

  // Events
  el.drawerToggleBtn.addEventListener('click', () => openDrawer(getActiveTab().pool));
  el.drawerCloseBtn.addEventListener('click', closeDrawer);
  el.doneDrawerBtn.addEventListener('click', closeDrawer);
  el.drawerBackdrop.addEventListener('click', closeDrawer);

  el.fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (state.drawerPool === 'qr' && files.length > 1) {
      Promise.all(files.map((file) => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (evt) => resolve({ name: file.name, text: String(evt.target.result || '') });
        reader.readAsText(file, 'UTF-8');
      }))).then((entries) => {
        el.pasteInput.value = entries.map((item) => item.name).join('\n');
        applySessionFilesToQrPool(entries);
      });
      return;
    }

    const file = files[0];
    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = String(evt.target.result || '');
      el.pasteInput.value = content;
      applyRawTextToPool(state.drawerPool, content);
    };
    reader.readAsText(file, 'UTF-8');
  });

  el.minSessionsDec.addEventListener('click', () => {
    state.minSessions = Math.max(1, state.minSessions - 1);
    el.minSessionsInput.value = state.minSessions;
    syncDrawerPoolInputs();
    updateUI();
  });
  el.minSessionsInc.addEventListener('click', () => {
    state.minSessions = Math.min(10, state.minSessions + 1);
    el.minSessionsInput.value = state.minSessions;
    syncDrawerPoolInputs();
    updateUI();
  });
  el.minSessionsInput.addEventListener('input', () => {
    state.minSessions = Math.max(1, Math.min(10, parseInt(el.minSessionsInput.value, 10) || 1));
    syncDrawerPoolInputs();
    updateUI();
  });
  el.clearSessionsBtn.addEventListener('click', () => {
    state.pools.qr.sessions = [];
    state.pools.qr.rawRecords = [];
    state.pools.qr.rawText = '';
    state.minSessions = 1;
    el.minSessionsInput.value = 1;
    el.fileInput.value = '';
    syncDrawerPoolInputs();
    updateUI();
  });

  el.applyListBtn.addEventListener('click', () => applyRawTextToPool(state.drawerPool, el.pasteInput.value));
  el.loadSampleBtn.addEventListener('click', loadSampleData);

  el.minScoreDec.addEventListener('click', () => {
    state.minScore = Math.max(0, state.minScore - 1);
    el.minScoreInput.value = state.minScore;
    syncDrawerPoolInputs();
    updateUI();
  });
  el.minScoreInc.addEventListener('click', () => {
    state.minScore += 1;
    el.minScoreInput.value = state.minScore;
    syncDrawerPoolInputs();
    updateUI();
  });
  el.minScoreInput.addEventListener('input', () => {
    state.minScore = Math.max(0, parseInt(el.minScoreInput.value, 10) || 0);
    syncDrawerPoolInputs();
    updateUI();
  });

  el.prizeInput.addEventListener('input', updateUI);

  el.winnerDec.addEventListener('click', () => {
    state.winnerCount = Math.max(1, state.winnerCount - 1);
    el.winnerCountInput.value = state.winnerCount;
    updateUI();
  });
  el.winnerInc.addEventListener('click', () => {
    state.winnerCount = Math.min(50, state.winnerCount + 1);
    el.winnerCountInput.value = state.winnerCount;
    updateUI();
  });
  el.winnerCountInput.addEventListener('input', () => {
    state.winnerCount = Math.max(1, Math.min(50, parseInt(el.winnerCountInput.value, 10) || 1));
    updateUI();
  });

  el.reserveDec.addEventListener('click', () => {
    state.reserveCount = Math.max(0, state.reserveCount - 1);
    el.reserveCountInput.value = state.reserveCount;
    updateUI();
  });
  el.reserveInc.addEventListener('click', () => {
    state.reserveCount = Math.min(50, state.reserveCount + 1);
    el.reserveCountInput.value = state.reserveCount;
    updateUI();
  });
  el.reserveCountInput.addEventListener('input', () => {
    state.reserveCount = Math.max(0, Math.min(50, parseInt(el.reserveCountInput.value, 10) || 0));
    updateUI();
  });

  el.autoReserveToggle.addEventListener('change', () => {
    state.autoReserve = el.autoReserveToggle.checked;
    updateUI();
  });
  el.excludePreviousToggle.addEventListener('change', () => {
    state.excludePrevious = el.excludePreviousToggle.checked;
    updateUI();
  });

  el.drawBtn.addEventListener('click', runDraw);
  el.exportCsvBtn.addEventListener('click', exportHistoryCsv);
  el.resetHistoryBtn.addEventListener('click', () => {
    state.history = [];
    saveHistory();
    updateUI();
  });

  loadHistory();
  selectTab('stant-avi');
})();
