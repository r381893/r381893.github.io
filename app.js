// ============================================================================
// 我的 GitHub 總覽 — r381893.github.io
// 資料驅動：新增專案只需在 PROJECTS 陣列補一筆資料，書架與卡片會自動同步！
// ============================================================================

const USERNAME = 'r381893';

const CATEGORIES = [
  { key: 'active', label: '使用中', visibility: '公開', desc: '日常投資分析、尋寶工具與互動留言板' },
  { key: 'learning', label: '學習', visibility: '公開', desc: '國家考試與勞動部丙級技術士互動自學系統' },
  { key: 'games', label: '小遊戲', visibility: '公開', desc: '免安裝點開即玩的經典復古與紓壓網頁遊戲' }
];

const PROJECTS = [
  // ==================== 使用中（5） ====================
  {
    id: 'etf',
    cat: 'active',
    spine: 'ETF 策略回測',
    title: 'ETF 策略回測',
    repo: 'tw-etf-backtest',
    height: 295,
    desc: '台灣正 2 ETF 策略回測示範網站（教學用），支援歷史績效模擬與策略比較分析。'
  },
  {
    id: 'construction',
    cat: 'active',
    spine: '營建股雷達',
    title: '營建股雷達',
    repo: 'tw-construction-radar',
    height: 245,
    desc: '台灣主流營建股波段雷達與股價淨值比（P/B）估值追蹤系統，快速掌握族群強弱。'
  },
  {
    id: 'flow',
    cat: 'active',
    spine: '法人資金流向',
    title: '法人資金流向',
    repo: 'tw-institutional-flow',
    height: 274,
    desc: '追蹤上市（TWSE）與上櫃（TPEx）每日三大法人買賣超籌碼，彙整 30 個熱門主題板塊並繪製近 15 日四象限動態泡泡圖。'
  },
  {
    id: 'apple',
    cat: 'active',
    spine: '蘋果二手尋寶',
    title: '蘋果二手尋寶',
    repo: 'apple-secondhand-finder',
    height: 226,
    desc: 'Apple 二手尋寶工作台，整合 FB、蝦皮、Yahoo 與旋轉拍賣快速跨站比價尋寶。'
  },
  {
    id: 'kuromi',
    cat: 'active',
    spine: '庫洛米留言板',
    title: '庫洛米留言板',
    repo: 'MYWEB',
    height: 260,
    desc: '整合 Firebase 即時資料庫的庫洛米主題留言板，支援 Google 登入、頭像與貼圖、愛心回覆、搜尋、換色主題與背景音樂。'
  },

  // ==================== 學習（3） ====================
  {
    id: 'thermo',
    cat: 'learning',
    spine: '國營熱力學',
    title: '國營熱力學',
    repo: 'moea-thermodynamics-trainer',
    height: 278,
    desc: '經濟部國營事業聯招（台電／中油／台水）機械類專 B《熱力學與熱機學》250 堂一年期互動自學與模擬題庫系統。'
  },
  {
    id: 'hvac',
    cat: 'learning',
    spine: '冷凍空調丙級',
    title: '冷凍空調丙級',
    repo: 'hvac-class-c-trainer',
    height: 244,
    desc: '台灣勞動部冷凍空調裝修丙級（00100）56 天每日 30 分鐘互動學習與術科實務模擬系統。'
  },
  {
    id: 'wiring',
    cat: 'learning',
    spine: '室內配線丙級',
    title: '室內配線丙級（00700）',
    repo: 'indoor-wiring-class-c-trainer',
    height: 264,
    isNew: true,
    desc: '台灣勞動部室內配線（屋內線路裝修）丙級 56 天互動拿證系統，內建術科 10 題低壓電機控制盤模擬器、屋內極性與歐姆查線實驗室、台灣中文語音講解與 80 題全真總考。'
  },

  // ==================== 小遊戲（4） ====================
  {
    id: 'mario',
    cat: 'games',
    spine: '超級瑪利歐',
    title: '超級瑪利歐',
    repo: 'super-mario',
    height: 256,
    desc: '完整復刻經典《超級瑪利歐兄弟》全 32 關（1-1 ~ 8-4）瀏覽器網頁版遊戲。'
  },
  {
    id: 'kart',
    cat: 'games',
    spine: '復古賽車',
    title: '復古賽車',
    repo: 'retro-kart-racer',
    height: 218,
    desc: '經典 16-bit 任天堂瑪利歐賽車風格的復古公路競速遊戲，內建 8 條賽道即開即飆。'
  },
  {
    id: 'squishy',
    cat: 'games',
    spine: '脆皮捏捏',
    title: '脆皮捏捏',
    repo: 'crispy-squishy-sim',
    height: 238,
    desc: '療癒系「脆皮捏捏」互動紓壓物理模擬器，打開網頁隨時捏爆放鬆解壓。'
  },
  {
    id: 'tetris',
    cat: 'games',
    spine: '俄羅斯方塊',
    title: '俄羅斯方塊',
    repo: 'arcade-tetris',
    height: 264,
    desc: '經典街機俄羅斯方塊（街機加速版）網頁遊戲，流暢手感搭配漸進加速挑戰高分。'
  }
];

let currentFilter = 'all';

function pagesUrl(repo) {
  return `https://${USERNAME}.github.io/${repo}/`;
}

function repoUrl(repo) {
  return `https://github.com/${USERNAME}/${repo}`;
}

function renderSummary() {
  const counts = {
    active: PROJECTS.filter(p => p.cat === 'active').length,
    learning: PROJECTS.filter(p => p.cat === 'learning').length,
    games: PROJECTS.filter(p => p.cat === 'games').length
  };
  const el = document.getElementById('hero-summary');
  if (el) {
    el.textContent = `一共 ${PROJECTS.length} 個專案：${counts.active} 個使用中，${counts.learning} 個學習，${counts.games} 個小遊戲，全部公開。點書背跳到說明，再點「打開網頁」就能用。`;
  }
}

function renderBookshelf() {
  const groupsEl = document.getElementById('bookshelf-groups');
  const labelsEl = document.getElementById('bookshelf-labels');
  if (!groupsEl || !labelsEl) return;

  groupsEl.innerHTML = CATEGORIES.map(cat => {
    const items = PROJECTS.filter(p => p.cat === cat.key);
    return `
      <div class="shelf-cluster" data-cluster="${cat.key}">
        ${items.map(p => `
          <button
            class="book-spine theme-${p.cat}"
            style="height:${p.height}px"
            data-target="proj-${p.id}"
            title="跳到「${p.title}」說明"
            aria-label="${p.title}（${cat.label}）"
          >
            <span class="book-title-vert">${p.spine}</span>
            ${p.isNew ? '<span class="book-new-dot">NEW</span>' : ''}
          </button>
        `).join('')}
      </div>`;
  }).join('');

  // Align each cluster label cleanly to the width of its books
  labelsEl.innerHTML = CATEGORIES.map(cat => {
    const count = PROJECTS.filter(p => p.cat === cat.key).length;
    const widthPx = count * 60 + Math.max(0, count - 1) * 5;
    return `
      <div class="shelf-label-col" style="min-width:${widthPx}px">
        <span class="shelf-label-title">${cat.label}</span>
        <span class="shelf-label-sub">${cat.visibility}・${count}</span>
      </div>`;
  }).join('');

  groupsEl.querySelectorAll('.book-spine').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      // Ensure the card is visible if filtered out
      if (currentFilter !== 'all') {
        currentFilter = 'all';
        updateFilterChips();
        renderDetails();
      }
      const card = document.getElementById(targetId);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('highlight-pulse');
        void card.offsetWidth; // trigger reflow for animation restart
        card.classList.add('highlight-pulse');
      }
    });
  });
}

function renderDetails() {
  const root = document.getElementById('details-root');
  if (!root) return;

  const visibleCats = currentFilter === 'all'
    ? CATEGORIES
    : CATEGORIES.filter(c => c.key === currentFilter);

  root.innerHTML = visibleCats.map(cat => {
    const items = PROJECTS.filter(p => p.cat === cat.key);
    return `
      <section class="cat-section" id="cat-${cat.key}">
        <div class="cat-section-head">
          <h2 class="cat-section-title">
            <span class="cat-swatch ${cat.key}"></span>
            ${cat.label}（${items.length}）
          </h2>
          <span style="font-size:0.86rem;color:var(--ink-muted)">${cat.desc}</span>
        </div>
        <div class="cards-grid">
          ${items.map(p => `
            <article class="project-card theme-${p.cat}" id="proj-${p.id}">
              <div>
                <div class="card-top">
                  <div>
                    <div class="card-title-row">
                      <h3>${p.title}</h3>
                      ${p.isNew ? '<span class="badge-new">NEW</span>' : ''}
                    </div>
                    <div class="repo-slug">${USERNAME}/${p.repo}</div>
                  </div>
                  <span class="cat-tag ${p.cat}">${cat.label}・${cat.visibility}</span>
                </div>
                <p class="card-desc" style="margin-top:10px">${p.desc}</p>
              </div>
              <div class="card-actions">
                <a class="btn-open" href="${pagesUrl(p.repo)}" target="_blank" rel="noopener noreferrer">打開網頁 ↗</a>
                <a class="btn-repo" href="${repoUrl(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub 原始碼</a>
                <a class="btn-back-top" href="#top">↑ 回書架</a>
              </div>
            </article>
          `).join('')}
        </div>
      </section>`;
  }).join('');
}

function updateFilterChips() {
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === currentFilter);
  });
}

function init() {
  renderSummary();
  renderBookshelf();
  renderDetails();

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.cat;
      updateFilterChips();
      renderDetails();
    });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
