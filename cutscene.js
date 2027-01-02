(function () {
  let root;
  let styleInjected = false;
  let phase = 'cutscene'; // cutscene | tutorial | main | win
  let renderedPhase = null;
  let activeSlot = null;
  let winTimers = [];
  let tutorialTransitionScheduled = false;
  let mainWinScheduled = false;

  let tutorialSlots = [null, null];
  let mainSlots = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ];

  const POS_BUTTONS = [
    { key: "pron", label: "pron. 代名詞" },
    { key: "n", label: "n. 名詞" },
    { key: "v", label: "v. 動詞" },
    { key: "adj", label: "adj. 形容詞" },
    { key: "adv", label: "adv. 副詞" },
    { key: "art", label: "art. 冠詞" },
    { key: "prep", label: "prep. 介詞" },
    { key: "conj", label: "conj. 連詞" }
  ];

  function clearWinTimers() {
    winTimers.forEach(t => clearTimeout(t));
    winTimers = [];
  }

  function injectStyle() {
    if (styleInjected) return;
    styleInjected = true;
    const s = document.createElement('style');
    s.textContent = `
      /* ===== Grok 過場動畫 ===== */
      .cutscene {
        position: fixed; inset: 0; z-index: 9999;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        background: rgba(0,0,0,0.92);
        overflow: hidden;
      }
      .cutscene-bg {
        position: absolute; inset: 0;
        background: radial-gradient(circle at 50% 45%, rgba(255,80,0,0.28), rgba(0,0,0,0.95) 68%);
        pointer-events: none;
        animation: bgPulse 2.2s ease-in-out infinite alternate;
      }
      @keyframes bgPulse {
        from { opacity: 0.75; }
        to   { opacity: 1; }
      }

      .cutscene-bg.win-bg {
        background: radial-gradient(circle at 50% 45%, rgba(120,140,160,0.22), rgba(0,0,0,0.96) 70%);
        animation: none;
      }

      .instructor-wrap {
        position: relative;
        z-index: 2;
        animation: jumpIn 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) both;
      }
      @keyframes jumpIn {
        0%   { transform: translateY(120%) scale(0.6); opacity: 0; }
        60%  { transform: translateY(-12%) scale(1.08); }
        80%  { transform: translateY(4%) scale(0.98); }
        100% { transform: translateY(0) scale(1); opacity: 1; }
      }

      .instructor-wrap img {
        width: min(280px, 70vw);
        max-height: 46vh;
        object-fit: contain;
        filter: drop-shadow(0 0 24px rgba(255,80,0,0.55));
        animation: shake 0.45s 0.5s ease-in-out;
        display: block; margin: 0 auto;
      }
      @keyframes shake {
        0%,100% { transform: translateX(0); }
        20% { transform: translateX(-6px) rotate(-2deg); }
        40% { transform: translateX(6px) rotate(2deg); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }

      /* ===== 勝利過場：先全屏全身，後特寫 ===== */
      .instructor-wrap.win {
        animation: sighIn 0.9s ease-out both;
      }
      @keyframes sighIn {
        0%   { transform: translateY(40%) scale(0.9); opacity: 0; }
        100% { transform: translateY(0) scale(1); opacity: 1; }
      }

      .instructor-wrap.win img {
        width: min(260px, 65vw);
        max-height: 52vh;
        filter: drop-shadow(0 0 16px rgba(120,140,160,0.4));
        animation: softSigh 2.2s 0.6s ease-in-out infinite;
        transition: all 0.35s ease;
      }
      @keyframes softSigh {
        0%, 100% { transform: translateY(0); }
        50%      { transform: translateY(4px); }
      }

      /* 第一階段：全屏幕顯示 */
      .instructor-wrap.win.fullscreen {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0;
        z-index: 3;
        animation: none;
      }
      .instructor-wrap.win.fullscreen img {
        width: 100vw;
        height: 100vh;
        max-width: none;
        max-height: none;
        object-fit: cover;
        border-radius: 0;
        filter: none;
        animation: none;
        display: block;
        margin: 0;
      }

      .instructor-wrap.win img.face-mode {
        width: min(300px, 72vw);
        max-height: 44vh;
        border-radius: 14px;
        animation: faceFade 0.7s ease both, softSigh 2.2s 0.7s ease-in-out infinite;
        filter: drop-shadow(0 0 18px rgba(120,140,160,0.55));
      }
      @keyframes faceFade {
        from { opacity: 0; transform: scale(1.08); }
        to   { opacity: 1; transform: scale(1); }
      }

      .speech-bubble {
        position: relative;
        margin-top: 10px;
        background: rgba(20, 20, 24, 0.92);
        border: 2px solid #ff6b35;
        border-radius: 14px;
        padding: 14px 20px;
        max-width: min(520px, 88vw);
        text-align: center;
        box-shadow: 0 0 28px rgba(255,80,0,0.35);
      }
      .speech-bubble.win-bubble {
        border-color: #81c784;
        box-shadow: 0 0 24px rgba(129,199,132,0.35);
        animation: bubblePop 0.45s ease both;
      }
      @keyframes bubblePop {
        from { opacity: 0; transform: translateY(10px) scale(0.96); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }

      .speech-main {
        font-size: 2rem; font-weight: 900; color: #ff6b35;
        text-shadow: 0 0 18px rgba(255,80,0,0.6);
        animation: popText 0.4s 0.65s both;
      }
      @keyframes popText {
        0%   { transform: scale(0.3); opacity: 0; }
        70%  { transform: scale(1.15); }
        100% { transform: scale(1); opacity: 1; }
      }

      .win-text {
        font-size: 2rem;
        font-weight: 900;
        color: #81c784;
        text-shadow: 0 0 14px rgba(129,199,132,0.45);
        animation: fadeInText 0.7s 0.1s both;
      }
      @keyframes fadeInText {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      .speech-sub {
        margin-top: 8px;
        color: #ffcdd2;
        font-weight: bold;
        font-size: 1.05em;
        line-height: 1.5;
      }
      .win-bubble .speech-sub {
        color: #cfd8dc;
      }

      .cutscene-footer {
        position: relative; z-index: 2;
        margin-top: 24px; text-align: center; max-width: 440px;
        animation: fadeUp 0.5s 1s both;
        color: #ccc; line-height: 1.6;
        padding: 0 14px;
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .cutscene-btn {
        margin-top: 18px; padding: 14px 28px;
        background: #ff9800; color: #111; border: none;
        border-radius: 10px; font-size: 1.1em; font-weight: bold;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(255,152,0,0.45);
        transition: 0.2s;
      }
      .cutscene-btn:active { transform: scale(0.96); }
      .cutscene-btn.green  { background: #4caf50; color: #fff; box-shadow: 0 4px 16px rgba(76,175,80,0.45); }
      .cutscene-btn.purple { background: #9c27b0; color: #fff; box-shadow: 0 4px 16px rgba(156,39,176,0.45); }

      .cutscene-btns {
        display: flex;
        gap: 12px;
        justify-content: center;
        flex-wrap: wrap;
        margin-top: 16px;
      }

      /* ===== 詞性陣列介面 ===== */
      .cs-overlay {
        position: fixed; inset: 0; z-index: 9998;
        background: rgba(10, 12, 16, 0.95);
        display: flex; align-items: center; justify-content: center;
        padding: 16px; overflow-y: auto;
      }
      .cs-card {
        width: 100%; max-width: 720px;
        background: #222b36; color: #fff;
        border: 2px solid #ff9800; border-radius: 16px;
        padding: 22px; box-shadow: 0 10px 40px rgba(0,0,0,0.7);
        text-align: center; animation: csPop 0.35s ease;
      }
      @keyframes csPop {
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      .cs-sub {
        color: #cfd8dc; line-height: 1.6; margin-bottom: 16px;
      }
      .cs-btn {
        padding: 12px 22px; font-size: 1.1em; font-weight: bold;
        border: none; border-radius: 10px; cursor: pointer; margin: 6px;
      }
      .cs-btn-green { background: #4CAF50; color: #fff; }
      .cs-btn-grey { background: #607D8B; color: #fff; }
      .cs-btn-purple { background: #8e44ad; color: #fff; }

      .cs-pos-row {
        display: flex; align-items: center; justify-content: center;
        gap: 10px; margin: 12px 0; flex-wrap: wrap;
      }
      .cs-row-tag {
        font-size: 0.85em; color: #FFC107; font-weight: bold; min-width: 62px;
      }
      .cs-slot {
        min-width: 110px; min-height: 48px;
        border: 2px dashed #78909c; border-radius: 10px;
        display: inline-flex; align-items: center; justify-content: center;
        padding: 6px 10px; cursor: pointer; background: #1e1e1e;
        font-weight: bold; color: #fff; font-size: 1em;
        transition: 0.15s;
      }
      .cs-slot.empty { color: #78909c; }
      .cs-slot.active { border-color: #FFC107; box-shadow: 0 0 12px rgba(255,193,7,0.7); }
      .cs-slot.filled { border-style: solid; border-color: #3498db; color: #64B5F6; }
      .cs-plus { color: #FFC107; font-weight: bold; font-size: 1.2em; }

      .cs-pos-bank {
        display: flex; flex-wrap: wrap; justify-content: center; gap: 8px;
        margin: 18px 0;
      }
      .cs-pos-btn {
        background: #34495e; color: #fff; border: 1px solid #3498db;
        border-radius: 10px; padding: 10px 14px; font-weight: bold;
        cursor: pointer; font-size: 0.95em; transition: 0.15s;
      }
      .cs-pos-btn:hover { background: #3d566e; transform: translateY(-2px); }
      .cs-pos-btn:active { transform: scale(0.95); }

      .cs-msg {
        min-height: 28px; font-weight: bold; margin: 10px 0;
        font-size: 1.05em;
      }
      .cs-msg.ok { color: #4CAF50; }
      .cs-msg.err { color: #f44336; }
    `;
    document.head.appendChild(s);
  }

  function ensureRoot() {
    injectStyle();
    root = document.getElementById('cutsceneRoot');
    if (!root) {
      root = document.createElement('div');
      root.id = 'cutsceneRoot';
      document.body.appendChild(root);
    }
    root.innerHTML = '';
    return root;
  }

  function closeCutscene() {
    clearWinTimers();
    tutorialTransitionScheduled = false;
    mainWinScheduled = false;
    renderedPhase = null;
    if (root) root.innerHTML = '';
  }

  function startCutsceneAfterChallenge() {
    clearWinTimers();
    ensureRoot();
    phase = 'cutscene';
    renderedPhase = null;
    tutorialTransitionScheduled = false;
    mainWinScheduled = false;
    tutorialSlots = [null, null];
    mainSlots = [
      [null, null, null],
      [null, null, null],
      [null, null, null]
    ];
    activeSlot = null;
    render(true);
  }

  function posLabel(key) {
    const found = POS_BUTTONS.find(p => p.key === key);
    return found ? found.label : key;
  }

  function render(forceFull = false) {
    if (forceFull || renderedPhase !== phase) {
      renderedPhase = phase;
      if (phase === 'cutscene') return renderCutscene();
      if (phase === 'tutorial') return renderTutorial();
      if (phase === 'main') return renderMain();
      if (phase === 'win') return renderWin();
    } else {
      if (phase === 'tutorial') return updateTutorialDOM();
      if (phase === 'main') return updateMainDOM();
    }
  }

  function renderCutscene() {
    root.innerHTML = `
      <div id="cutsceneNotEnough" class="cutscene">
        <div class="cutscene-bg"></div>
        <div class="instructor-wrap">
          <img id="instructorImg" src="cutscene/instructor-angry.png" alt="教官">
          <div class="speech-bubble">
            <div class="speech-main">「還不夠！！」</div>
            <div class="speech-sub">你以為完成 20 題就夠了嗎？文法基礎只係熱身！</div>
          </div>
        </div>
        <div class="cutscene-footer">
          <p>接下來係真正嘅考驗——詞性陣列。<br>
          你要將正確嘅詞性放入句子結構嘅位置，唔可以靠估，要靠你學過嘅模板！</p>
          <button id="enterPosChallengeBtn" class="cutscene-btn">進入詞性考驗 →</button>
        </div>
      </div>
    `;

    const enterBtn = document.getElementById('enterPosChallengeBtn');
    if (enterBtn) {
      enterBtn.addEventListener('click', () => {
        phase = 'tutorial';
        activeSlot = { type: 'tut', index: 0 };
        render(true);
      });
    }
  }

  function renderTutorial() {
    tutorialTransitionScheduled = false;
    root.innerHTML = `
      <div class="cs-overlay">
        <div class="cs-card">
          <div style="color:#FFC107; font-weight:bold; font-size:1.1em; margin-bottom:8px;">
            教學關：先了解玩法（2 個空格）
          </div>
          <div class="cs-sub">
            提示：模板 A 係 <strong>pron./n. + v.</strong><br>
            點選下面空格，再點詞性按鈕填入。主詞可以用 <strong>pron.</strong> 或 <strong>n.</strong>，動詞用 <strong>v.</strong>。
          </div>
          <div class="cs-pos-row">
            <div class="cs-slot empty active" data-tut="0">___</div>
            <span class="cs-plus">+</span>
            <div class="cs-slot empty" data-tut="1">___</div>
          </div>
          <div class="cs-pos-bank" id="csPosBank"></div>
          <div class="cs-msg" id="csMsg"></div>
          <div>
            <button class="cs-btn cs-btn-grey" id="csClearTutBtn">清空重填</button>
            <button class="cs-btn cs-btn-grey" id="csExitBtn">返回練習畫面</button>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-tut]').forEach(el => {
      el.onclick = () => {
        const idx = parseInt(el.getAttribute('data-tut'), 10);
        activeSlot = { type: 'tut', index: idx };
        updateTutorialDOM();
      };
    });

    document.getElementById('csClearTutBtn').onclick = () => {
      tutorialSlots = [null, null];
      activeSlot = { type: 'tut', index: 0 };
      tutorialTransitionScheduled = false;
      updateTutorialDOM();
    };
    document.getElementById('csExitBtn').onclick = closeCutscene;

    bindPosButtons();
    updateTutorialDOM();
  }

  function updateTutorialDOM() {
    const slots = document.querySelectorAll('[data-tut]');
    slots.forEach(el => {
      const idx = parseInt(el.getAttribute('data-tut'), 10);
      const val = tutorialSlots[idx];
      el.textContent = val ? posLabel(val) : '___';
      el.className = 'cs-slot ' + (val ? 'filled' : 'empty') +
        (activeSlot && activeSlot.type === 'tut' && activeSlot.index === idx ? ' active' : '');
    });

    const msg = document.getElementById('csMsg');
    if (!msg) return;

    if (tutorialSlots[0] && tutorialSlots[1]) {
      const ok0 = ['pron', 'n'].includes(tutorialSlots[0]);
      const ok1 = tutorialSlots[1] === 'v';
      if (ok0 && ok1) {
        msg.textContent = '✅ 正確！主詞放前面，動詞放後面。準備進入正式測試！';
        msg.className = 'cs-msg ok';
        if (!tutorialTransitionScheduled) {
          tutorialTransitionScheduled = true;
          setTimeout(() => {
            tutorialTransitionScheduled = false;
            phase = 'main';
            activeSlot = { type: 'main', row: 0, col: 0 };
            render(true);
          }, 900);
        }
      } else {
        msg.textContent = '❌ 位置唔啱：第 1 格要主詞（pron. 或 n.），第 2 格要動詞（v.）。';
        msg.className = 'cs-msg err';
      }
    } else {
      msg.textContent = '';
      msg.className = 'cs-msg';
    }
  }

  function renderMain() {
    mainWinScheduled = false;
    const rowsHtml = mainSlots.map((row, r) => {
      const cells = row.map((val, c) => {
        const isActive = activeSlot && activeSlot.type === 'main' && activeSlot.row === r && activeSlot.col === c;
        const cls = val ? 'filled' : 'empty';
        return `<div class="cs-slot ${cls} ${isActive ? 'active' : ''}" data-row="${r}" data-col="${c}">
                  ${val ? posLabel(val) : '___'}
                </div>`;
      }).join('<span class="cs-plus">+</span>');
      return `
        <div class="cs-pos-row">
          <span class="cs-row-tag">第 ${r + 1} 行</span>
          ${cells}
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="cs-overlay">
        <div class="cs-card">
          <div style="color:#FF6F00; font-weight:bold; font-size:1.15em; margin-bottom:8px;">
            🔥 地獄詞性陣列（3 行 × 3 格）—— 正式測試
          </div>
          <div class="cs-sub">
            正式測試唔會再提供答案公式。<br>
            請回憶你學過嘅 3 個基本句型模板，將正確詞性放入 3 行空格之中。<br>
            每行代表一個完整句型，3 行嘅結構要唔同。
          </div>
          ${rowsHtml}
          <div class="cs-pos-bank" id="csPosBank"></div>
          <div class="cs-msg" id="csMsg"></div>
          <div>
            <button class="cs-btn cs-btn-grey" id="csClearMainBtn">清空重填</button>
            <button class="cs-btn cs-btn-grey" id="csExitBtn">返回練習畫面</button>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-row][data-col]').forEach(el => {
      el.onclick = () => {
        const r = parseInt(el.getAttribute('data-row'), 10);
        const c = parseInt(el.getAttribute('data-col'), 10);
        activeSlot = { type: 'main', row: r, col: c };
        updateMainDOM();
      };
    });

    document.getElementById('csClearMainBtn').onclick = () => {
      mainSlots = [
        [null, null, null],
        [null, null, null],
        [null, null, null]
      ];
      activeSlot = { type: 'main', row: 0, col: 0 };
      mainWinScheduled = false;
      updateMainDOM();
    };
    document.getElementById('csExitBtn').onclick = closeCutscene;

    bindPosButtons();
    updateMainDOM();
  }

  function updateMainDOM() {
    document.querySelectorAll('[data-row][data-col]').forEach(el => {
      const r = parseInt(el.getAttribute('data-row'), 10);
      const c = parseInt(el.getAttribute('data-col'), 10);
      const val = mainSlots[r][c];
      const isActive = activeSlot && activeSlot.type === 'main' && activeSlot.row === r && activeSlot.col === c;
      el.textContent = val ? posLabel(val) : '___';
      el.className = 'cs-slot ' + (val ? 'filled' : 'empty') + (isActive ? ' active' : '');
    });

    const filled = mainSlots.flat().filter(Boolean).length;
    const msg = document.getElementById('csMsg');
    if (!msg) return;

    if (filled === 9) {
      checkMain();
    } else {
      msg.textContent = '';
      msg.className = 'cs-msg';
      mainWinScheduled = false;
    }
  }

  function checkMain() {
    const msg = document.getElementById('csMsg');
    let valid = true;
    const thirds = [];

    for (let r = 0; r < 3; r++) {
      const [c0, c1, c2] = mainSlots[r];
      const subjOk = ['pron', 'n'].includes(c0);
      const verbOk = c1 === 'v';
      if (!subjOk || !verbOk) valid = false;
      thirds.push(c2);
    }

    const thirdSet = thirds.slice().sort().join(',');
    const expectedThird = ['adj', 'adv', 'n'].sort().join(',');
    if (thirdSet !== expectedThird) valid = false;

    if (valid) {
      msg.textContent = '✅ 完全正確！3 行詞性結構全部排對！';
      msg.className = 'cs-msg ok';
      if (!mainWinScheduled) {
        mainWinScheduled = true;
        setTimeout(() => {
          mainWinScheduled = false;
          phase = 'win';
          render(true);
        }, 900);
      }
    } else {
      msg.textContent = '❌ 仲未啱：請檢查每行嘅詞性順序，同埋 3 行嘅第 3 格有冇重複／漏咗詞性。回憶下學過嘅模板再試！';
      msg.className = 'cs-msg err';
    }
  }

  function bindPosButtons() {
    const bank = document.getElementById('csPosBank');
    if (!bank) return;
    bank.innerHTML = '';
    POS_BUTTONS.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'cs-pos-btn';
      btn.textContent = p.label;
      btn.onclick = () => {
        if (!activeSlot) return;
        if (activeSlot.type === 'tut') {
          tutorialSlots[activeSlot.index] = p.key;
          const nextEmpty = tutorialSlots.findIndex((v, i) => i !== activeSlot.index && !v);
          if (nextEmpty !== -1) activeSlot = { type: 'tut', index: nextEmpty };
          updateTutorialDOM();
        } else if (activeSlot.type === 'main') {
          mainSlots[activeSlot.row][activeSlot.col] = p.key;
          let found = false;
          for (let r = 0; r < 3 && !found; r++) {
            for (let c = 0; c < 3 && !found; c++) {
              if (!mainSlots[r][c]) {
                activeSlot = { type: 'main', row: r, col: c };
                found = true;
              }
            }
          }
          updateMainDOM();
        }
      };
      bank.appendChild(btn);
    });
  }

  // ===== 勝利過場：全屏全身歎氣 → 特寫歎氣 → 彈出「你贏了……」 =====
  function renderWin() {
    clearWinTimers();

    root.innerHTML = `
      <div id="cutsceneYouWin" class="cutscene">
        <div class="cutscene-bg win-bg"></div>
        <div class="instructor-wrap win fullscreen" id="winInstructorWrap">
          <img id="winInstructorImg" src="cutscene/instructor-sigh.png" alt="教官歎氣">
          <div class="speech-bubble win-bubble" id="winBubble" style="display:none;">
            <div class="speech-main win-text">「你贏了……」</div>
            <div class="speech-sub">……唉。你成功通過「詞性陣列」考驗。</div>
          </div>
        </div>
        <div class="cutscene-footer" id="winFooter" style="display:none;">
          <p>記住：主詞（pron./n.）放前面、動詞（v.）放中間、後面接 n./adj./adv.。</p>
          <div class="cutscene-btns">
            <button id="csReplayBtn" class="cutscene-btn green">🔁 再玩一次詞性挑戰</button>
            <button id="csBackCoverBtn" class="cutscene-btn purple">🏠 返回封面</button>
          </div>
        </div>
      </div>
    `;

    const wrapEl = document.getElementById('winInstructorWrap');
    const imgEl = document.getElementById('winInstructorImg');
    const bubbleEl = document.getElementById('winBubble');
    const footerEl = document.getElementById('winFooter');

    // 第 1 階段：全屏幕顯示全身歎氣圖
    // 第 2 階段：移除全屏，換成特寫圖
    winTimers.push(setTimeout(() => {
      wrapEl.classList.remove('fullscreen');
      imgEl.src = 'cutscene/instructor-sigh-face.png';
      imgEl.classList.add('face-mode');
      imgEl.alt = '教官特寫歎氣';
    }, 1800));

    // 第 3 階段：彈出「你贏了……」同按鈕
    winTimers.push(setTimeout(() => {
      bubbleEl.style.display = 'block';
      footerEl.style.display = 'block';
    }, 2700));

    document.getElementById('csReplayBtn').onclick = () => {
      clearWinTimers();
      phase = 'tutorial';
      renderedPhase = null;
      tutorialSlots = [null, null];
      mainSlots = [
        [null, null, null],
        [null, null, null],
        [null, null, null]
      ];
      activeSlot = { type: 'tut', index: 0 };
      tutorialTransitionScheduled = false;
      mainWinScheduled = false;
      render(true);
    };

    document.getElementById('csBackCoverBtn').onclick = () => {
      closeCutscene();
      if (typeof coverSection !== 'undefined') coverSection.style.display = 'flex';
      if (typeof learnSection !== 'undefined') learnSection.style.display = 'none';
      if (typeof practiceSection !== 'undefined') practiceSection.style.display = 'none';
      if (typeof finishSection !== 'undefined') finishSection.style.display = 'none';
    };
  }

  window.startCutsceneAfterChallenge = startCutsceneAfterChallenge;
})();
