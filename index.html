<!DOCTYPE html>
<html lang="zh-HK">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
  <title>英文學習闖關 - 新手村訓練營</title>
  <style>
    body { font-family: -apple-system, sans-serif; padding: 20px; max-width: 600px; margin: auto; background: #1e1e1e; color: white; }

    #coverSection { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 80vh; text-align: center; }
    #coverSection h1 { font-size: 2em; color: #4CAF50; margin-bottom: 10px; }
    #coverSection .subtitle { font-size: 1.1em; color: #aaa; margin-bottom: 30px; }
    #coverSection .intro { background: #2c3e50; padding: 20px; border-radius: 12px; border-left: 5px solid #3498db; text-align: left; line-height: 1.7; margin-bottom: 30px; width: 100%; box-sizing: border-box; }
    #coverSection .intro p { margin: 6px 0; color: #ecf0f1; }
    #startBtn { width: 100%; padding: 16px; font-size: 1.3em; font-weight: bold; background: #4CAF50; color: white; border: none; border-radius: 10px; cursor: pointer; transition: 0.2s; }
    #startBtn:active { transform: scale(0.97); }

    #learnSection { display: none; }
    .progress-text { text-align: center; color: #aaa; margin-bottom: 15px; font-size: 0.95em; }
    .knowledge-card { background: #2c3e50; padding: 20px; border-radius: 12px; border-left: 5px solid #3498db; margin-bottom: 20px; max-height: 60vh; overflow-y: auto; }
    .knowledge-card h2 { margin: 0 0 10px 0; color: #3498db; font-size: 1.3em; }
    .knowledge-card h3 { color: #64B5F6; font-size: 1.1em; margin: 15px 0 8px 0; }
    .knowledge-card p { line-height: 1.7; color: #ecf0f1; margin: 8px 0; }
    .knowledge-card table { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 0.9em; }
    .knowledge-card th, .knowledge-card td { border: 1px solid #555; padding: 6px 8px; text-align: left; color: #ecf0f1; }
    .knowledge-card th { background: #34495e; color: #3498db; }
    .knowledge-card .example { color: #FFC107; font-weight: bold; }
    .page-nav { display: flex; gap: 10px; justify-content: center; margin-top: 10px; }

    #practiceSection { display: none; }
    .practice-header { text-align: center; color: #FFC107; font-weight: bold; margin-bottom: 15px; }
    .question { font-size: 1.4em; margin-bottom: 15px; text-align: center; min-height: 40px; line-height: 1.6; }
    .question .wrong-sentence { color: #f44336; text-decoration: line-through; }
    .blank { color: #4CAF50; font-weight: bold; }
    .word { color: #64B5F6; border-bottom: 2px dashed #64B5F6; cursor: pointer; transition: 0.2s; padding: 0 2px; }
    .word:hover { background: rgba(100, 181, 246, 0.2); }
    #dictTooltip { display: none; text-align: center; font-size: 1em; color: #FFC107; background: #333; padding: 8px; border-radius: 6px; margin-top: -10px; margin-bottom: 15px; }

    /* 選項詞性卡片 */
    .options { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 15px; }
    .option-card { background: #2c3e50; border: 1px solid #3498db; border-radius: 10px; padding: 8px 12px; min-width: 90px; text-align: center; }
    .option-pos { font-size: 0.75em; color: #FFC107; font-weight: bold; margin-bottom: 4px; }
    .option-word { font-size: 1.2em; font-weight: bold; color: #fff; }

    .pos-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-bottom: 15px; }
    .pos-tag { background: #34495e; color: #ecf0f1; padding: 4px 8px; border-radius: 6px; font-size: 0.85em; }
    .pos-tag .pos-abbr { color: #3498db; font-weight: bold; margin-left: 4px; }
    .pos-tag .cn-mean { color: #aaa; margin-left: 4px; font-size: 0.9em; }

    .simulate-box { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 10px; background: #333; padding: 10px; border-radius: 8px; flex-wrap: wrap; }
    .simulate-box input { padding: 8px; font-size: 1.1em; border-radius: 4px; border: 1px solid #555; background: #222; color: #4CAF50; width: 100%; max-width: 300px; text-align: center; text-transform: lowercase;}
    #inputPosHint { display: none; text-align: center; font-size: 1em; color: #FFC107; margin-bottom: 10px; }
    .zone-labels { display: flex; width: 100%; margin-bottom: 5px; text-align: center; font-size: 1.1em; color: #666; font-weight: bold; overflow: hidden; }
    .zone-labels div { flex: 1; }
    canvas { border: 2px dashed #666; border-radius: 12px; touch-action: none; width: 100%; height: 200px; background: #fff; cursor: crosshair; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .buttons { margin-top: 15px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    button.action-btn { padding: 12px 24px; font-size: 1.1em; border-radius: 8px; border: none; cursor: pointer; font-weight: bold; transition: 0.2s;}
    button.action-btn:active { transform: scale(0.95); }
    #submitBtn { background: #4CAF50; color: white; }
    #clearBtn { background: #555; color: white; }
    #nextBtn { background: #2196F3; color: white; display: none; }
    #feedback { margin-top: 20px; font-size: 1.2em; font-weight: bold; text-align: center; min-height: 30px; line-height: 1.4; }
    .correct-text { color: #4CAF50; }
    .wrong-text { color: #f44336; }
    .warning-text { color: #FFC107; }
    #explanation { display: none; margin-top: 15px; padding: 20px; background: #2a2a2a; border-radius: 12px; border-left: 6px solid #4CAF50; text-align: left; box-shadow: 0 4px 10px rgba(0,0,0,0.3); }
    #explanation h3 { margin-top: 0; color: #4CAF50; font-size: 1.2em; }
    #explanation p { line-height: 1.6; color: #ccc; margin-bottom: 10px; font-size: 1em;}
    #explanation strong { color: #fff; }
    .highlight { color: #FFC107; font-weight: bold; }

    #showInfoBtn { display: none; width: 100%; background: #555; color: white; padding: 10px; font-size: 1em; border: none; border-radius: 8px; cursor: pointer; margin-bottom: 15px; }

    #finishSection { display: none; text-align: center; padding: 40px 20px; }
    #finishSection h2 { color: #4CAF50; font-size: 1.8em; margin-bottom: 15px; }
    #finishSection p { color: #ccc; line-height: 1.6; margin-bottom: 30px; }
    #finishSection .finish-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
    #finishSection button { padding: 14px 28px; font-size: 1.1em; font-weight: bold; border: none; border-radius: 10px; cursor: pointer; transition: 0.2s; }
    #finishSection button:active { transform: scale(0.97); }
    #challengeBtnFinal { background: #e91e63; color: white; }
    #retryBtn { background: #FF9800; color: white; }
  </style>
</head>
<body>

  <div id="coverSection">
    <h1>🏫 新手村訓練營</h1>
    <div class="subtitle">英文語法闖關 · 手寫填空 + 改錯</div>
    <div class="intro">
      <p>📚 先學語法，再寫答案</p>
      <p>✍️ 用筆手寫填空，加深記憶</p>
      <p>🔧 改錯題：直接輸入正確答案</p>
      <p>🏆 完成每一關，解鎖 20 題挑戰</p>
    </div>
    <button id="startBtn">開始訓練 ➔</button>
  </div>

  <div id="learnSection">
    <div class="progress-text" id="learnProgress"></div>
    <div class="knowledge-card" id="knowledgeCard"></div>
    <div class="page-nav" id="pageNav"></div>
    <div class="buttons">
      <button class="action-btn" id="goPracticeBtn" style="background:#3498db; color:white;">做練習 ➔</button>
    </div>
  </div>

  <div id="practiceSection">
    <button id="showInfoBtn">💡 查看文法提示</button>
    <div class="practice-header" id="practiceHeader"></div>
    <div class="question" id="questionText"></div>
    <div id="dictTooltip"></div>

    <!-- 選項詞性卡片 -->
    <div class="options" id="optionsContainer"></div>

    <div class="pos-tags" id="posTags"></div>

    <div class="simulate-box">
      <span>輸入答案生成模板：</span>
      <input type="text" id="aiInput" placeholder="請輸入" autocomplete="off">
    </div>
    <div id="inputPosHint"></div>
    <div class="zone-labels" id="zoneLabels"></div>
    <canvas id="pad"></canvas>
    <div class="buttons">
      <button class="action-btn" id="clearBtn">清除重寫</button>
      <button class="action-btn" id="submitBtn">提交答案</button>
      <button class="action-btn" id="nextBtn">下一題 ➔</button>
    </div>
    <div id="feedback"></div>
    <div id="explanation">
      <h3>💡 語法解析</h3>
      <p><strong>正確答案：</strong> <span class="highlight" id="expAnswer"></span> <span id="expAnswerCn" style="color:#aaa; font-size:0.9em;"></span></p>
      <p><strong>為什麼？</strong><br><span id="expReason"></span></p>
    </div>
  </div>

  <div id="finishSection">
    <h2>🎉 恭喜你完成所有練習！</h2>
    <p>你已經學完所有知識點同練習題。<br>而家可以挑戰 20 題綜合挑戰，或者返去重練。</p>
    <div class="finish-buttons">
      <button id="challengeBtnFinal">🔥 挑戰 20 題</button>
      <button id="retryBtn">🔁 回去重練</button>
    </div>
  </div>

  <script src="questions.js"></script>

  <script>
    const canvas = document.getElementById('pad');
    const ctx = canvas.getContext('2d');
    const aiInput = document.getElementById('aiInput');
    const nextBtn = document.getElementById('nextBtn');
    const zoneLabels = document.getElementById('zoneLabels');
    const dictTooltip = document.getElementById('dictTooltip');
    const questionText = document.getElementById('questionText');
    const posTags = document.getElementById('posTags');
    const optionsContainer = document.getElementById('optionsContainer');
    const inputPosHint = document.getElementById('inputPosHint');
    const showInfoBtn = document.getElementById('showInfoBtn');

    const coverSection = document.getElementById('coverSection');
    const learnSection = document.getElementById('learnSection');
    const practiceSection = document.getElementById('practiceSection');
    const finishSection = document.getElementById('finishSection');

    const startBtn = document.getElementById('startBtn');
    const goPracticeBtn = document.getElementById('goPracticeBtn');
    const challengeBtnFinal = document.getElementById('challengeBtnFinal');
    const retryBtn = document.getElementById('retryBtn');

    let currentKnowledgeIndex = 0;
    let currentPracticeIndex = 0;
    let currentPracticeList = [];
    let isChallengeMode = false;
    let challengeList = [];
    let challengeIndex = 0;
    let currentPage = 1;

    const MAX_COLUMNS = 6;
    let activeColumns = 0;
    let drawing = false;
    let lastX = 0, lastY = 0;
    let points = [];

    const posDictionary = {
      "i": "pron. 代名詞", "you": "pron. 代名詞", "he": "pron. 代名詞", "she": "pron. 代名詞",
      "it": "pron. 代名詞", "we": "pron. 代名詞", "they": "pron. 代名詞",
      "me": "pron. 代名詞", "him": "pron. 代名詞", "her": "pron. 代名詞", "us": "pron. 代名詞", "them": "pron. 代名詞",
      "my": "adj. 所有格形容詞", "your": "adj. 所有格形容詞", "his": "adj. 所有格形容詞", "its": "adj. 所有格形容詞",
      "our": "adj. 所有格形容詞", "their": "adj. 所有格形容詞",
      "am": "v. 動詞", "is": "v. 動詞", "are": "v. 動詞", "was": "v. 動詞", "were": "v. 動詞",
      "drink": "v. 動詞", "drinks": "v. 動詞", "walk": "v. 動詞", "walks": "v. 動詞",
      "read": "v. 動詞", "reads": "v. 動詞", "like": "v. 動詞", "likes": "v. 動詞",
      "live": "v. 動詞", "lives": "v. 動詞", "play": "v. 動詞", "plays": "v. 動詞",
      "look": "v. 動詞", "looks": "v. 動詞", "see": "v. 動詞", "sees": "v. 動詞",
      "eat": "v. 動詞", "eats": "v. 動詞", "run": "v. 動詞", "runs": "v. 動詞",
      "cat": "n. 名詞", "cats": "n. 名詞", "dog": "n. 名詞", "dogs": "n. 名詞",
      "book": "n. 名詞", "books": "n. 名詞", "water": "n. 名詞", "tea": "n. 名詞",
      "girl": "n. 名詞", "boy": "n. 名詞", "school": "n. 名詞", "food": "n. 名詞",
      "car": "n. 名詞", "bag": "n. 名詞", "room": "n. 名詞", "apple": "n. 名詞",
      "tom": "n. 名詞", "amy": "n. 名詞", "john": "n. 名詞", "hong": "n. 名詞", "kong": "n. 名詞",
      "football": "n. 名詞",
      "cute": "adj. 形容詞", "nice": "adj. 形容詞", "happy": "adj. 形容詞", "hot": "adj. 形容詞", "good": "adj. 形容詞",
      "slowly": "adv. 副詞", "quickly": "adv. 副詞", "very": "adv. 副詞",
      "a": "art. 冠詞", "an": "art. 冠詞", "the": "art. 冠詞",
      "in": "prep. 介詞", "on": "prep. 介詞", "at": "prep. 介詞", "to": "prep. 介詞",
      "and": "conj. 連接詞", "but": "conj. 連接詞", "or": "conj. 連接詞",
      "here": "adv. 副詞", "every": "adj. 形容詞", "day": "n. 名詞"
    };

    const cnDictionary = {
      "i": "我", "you": "你", "he": "他", "she": "她", "it": "它", "we": "我們", "they": "他們",
      "me": "我（受詞）", "him": "他（受詞）", "her": "她（受詞）", "us": "我們（受詞）", "them": "他們（受詞）",
      "my": "我的", "your": "你的", "his": "他的", "its": "它的", "our": "我們的", "their": "他們的",
      "am": "是", "is": "是", "are": "是", "was": "曾是", "were": "曾是",
      "drink": "喝", "drinks": "喝", "walk": "走路", "walks": "走路",
      "read": "閱讀", "reads": "閱讀", "like": "喜歡", "likes": "喜歡",
      "live": "居住", "lives": "居住", "play": "玩", "plays": "玩",
      "look": "看", "looks": "看", "see": "看見", "sees": "看見",
      "eat": "吃", "eats": "吃", "run": "跑", "runs": "跑",
      "cat": "貓", "cats": "貓", "dog": "狗", "dogs": "狗",
      "book": "書", "books": "書", "water": "水", "tea": "茶",
      "girl": "女孩", "boy": "男孩", "school": "學校", "food": "食物",
      "car": "車", "bag": "袋", "room": "房間", "apple": "蘋果",
      "tom": "Tom（人名）", "amy": "Amy（人名）", "john": "John（人名）", "hong": "香港", "kong": "香港",
      "football": "足球",
      "cute": "可愛", "nice": "好", "happy": "開心", "hot": "熱", "good": "好",
      "slowly": "慢慢地", "quickly": "快速地", "very": "非常",
      "a": "一個", "an": "一個", "the": "這個",
      "in": "在……裡面", "on": "在……上面", "at": "在", "to": "到",
      "and": "和", "but": "但是", "or": "或者",
      "here": "這裡", "every": "每個", "day": "天"
    };

    startBtn.addEventListener('click', () => {
      coverSection.style.display = 'none';
      learnSection.style.display = 'block';
      currentKnowledgeIndex = 0;
      loadKnowledge();
    });

    function loadKnowledge() {
      document.getElementById('learnProgress').textContent =
        `知識點 ${currentKnowledgeIndex + 1} / ${knowledgePoints.length}`;
      currentPage = 1;
      renderKnowledgePage();
    }

    function renderKnowledgePage() {
      const k = knowledgePoints[currentKnowledgeIndex];
      const card = document.getElementById('knowledgeCard');
      const nav = document.getElementById('pageNav');

      if (currentPage === 1) {
        card.innerHTML = `<h2>${k.title}</h2>${k.content}`;
      } else {
        card.innerHTML = `<h2>${k.title}（續）</h2>${k.contentPage2}`;
      }

      nav.innerHTML = '';
      if (k.contentPage2) {
        if (currentPage === 1) {
          const btn = document.createElement('button');
          btn.textContent = '下一頁 ➔';
          btn.className = 'action-btn';
          btn.style.background = '#9b59b6';
          btn.onclick = () => { currentPage = 2; renderKnowledgePage(); };
          nav.appendChild(btn);
        } else {
          const btn = document.createElement('button');
          btn.textContent = '⬅ 上一頁';
          btn.className = 'action-btn';
          btn.style.background = '#555';
          btn.onclick = () => { currentPage = 1; renderKnowledgePage(); };
          nav.appendChild(btn);
        }
      }
    }

    goPracticeBtn.addEventListener('click', () => {
      const k = knowledgePoints[currentKnowledgeIndex];
      if (k.practices.length === 0) {
        if (currentKnowledgeIndex < knowledgePoints.length - 1) {
          currentKnowledgeIndex++;
          loadKnowledge();
        } else {
          learnSection.style.display = 'none';
          finishSection.style.display = 'block';
        }
        return;
      }
      currentPracticeList = k.practices;
      currentPracticeIndex = 0;
      isChallengeMode = false;
      learnSection.style.display = 'none';
      practiceSection.style.display = 'block';
      showInfoBtn.style.display = 'block';
      resizeCanvas();
      loadPractice();
    });

    function loadPractice() {
      let q;
      if (isChallengeMode) {
        q = challengeList[challengeIndex];
        document.getElementById('practiceHeader').textContent =
          `🔥 挑戰模式：第 ${challengeIndex + 1} / ${challengeList.length} 題`;
      } else {
        q = currentPracticeList[currentPracticeIndex];
        document.getElementById('practiceHeader').textContent =
          `練習（${q.type === 'correction' ? '改錯' : '填空'}）：第 ${currentPracticeIndex + 1} / ${currentPracticeList.length} 題`;
      }

      questionText.innerHTML = q.question;
      dictTooltip.style.display = 'none';
      inputPosHint.style.display = 'none';
      aiInput.value = '';
      activeColumns = 0;
      document.getElementById('feedback').textContent = '';
      document.getElementById('explanation').style.display = 'none';
      nextBtn.style.display = 'none';
      points = [];

      renderOptions(q);
      renderPosTags(q);

      if (q.type === 'correction') {
        canvas.style.display = 'none';
        document.getElementById('clearBtn').style.display = 'none';
        zoneLabels.style.display = 'none';
      } else {
        canvas.style.display = 'block';
        document.getElementById('clearBtn').style.display = 'inline-block';
        zoneLabels.style.display = 'flex';
      }

      updateLabels();
      drawBackground();
    }

    function renderOptions(q) {
      optionsContainer.innerHTML = '';
      if (!q.options || q.options.length === 0) {
        optionsContainer.style.display = 'none';
        return;
      }
      optionsContainer.style.display = 'flex';
      q.options.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'option-card';
        div.innerHTML = `<div class="option-pos">${opt.pos}</div><div class="option-word">${opt.word}</div>`;
        optionsContainer.appendChild(div);
      });
    }

    function renderPosTags(q) {
      posTags.innerHTML = '';
      if (!q.words || q.words.length === 0) return;
      q.words.forEach(w => {
        const tag = document.createElement('span');
        tag.className = 'pos-tag';
        if (w.word === '___') {
          tag.innerHTML = `___`;
        } else {
          const cn = w.cn ? `（${w.cn}）` : '';
          tag.innerHTML = `${w.word}<span class="pos-abbr">${w.pos}</span><span class="cn-mean">${cn}</span>`;
        }
        posTags.appendChild(tag);
      });
    }

    function updateLabels() {
      zoneLabels.innerHTML = '';
      for (let i = 1; i <= activeColumns; i++) {
        const div = document.createElement('div');
        div.textContent = i;
        zoneLabels.appendChild(div);
      }
      for (let i = activeColumns; i < MAX_COLUMNS; i++) {
        const div = document.createElement('div');
        div.textContent = '';
        zoneLabels.appendChild(div);
      }
    }

    function drawBackground() {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width / MAX_COLUMNS;
      const h = rect.height;
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.strokeStyle = '#eee';
      ctx.setLineDash([8, 8]);
      ctx.lineWidth = 2;

      for (let i = 1; i <= activeColumns; i++) {
        ctx.beginPath();
        ctx.moveTo(w * i, 0);
        ctx.lineTo(w * i, h);
        ctx.stroke();
      }
      if (activeColumns > 0) {
        ctx.fillStyle = 'rgba(200, 200, 200, 0.1)';
        ctx.fillRect(w * activeColumns, 0, rect.width - w * activeColumns, h);
      }
      const templateText = aiInput.value.trim().toLowerCase();
      if (templateText.length > 0) {
        const fontSize = Math.min(80, w * 0.7);
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        for (let i = 0; i < templateText.length; i++) {
          ctx.strokeText(templateText[i], (i + 0.5) * w, h * 0.5);
        }
      }
      ctx.setLineDash([]);
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      drawBackground();
    }
    window.addEventListener('resize', resizeCanvas);

    aiInput.addEventListener('input', () => {
      const val = aiInput.value.trim().toLowerCase();
      activeColumns = Math.min(val.length, MAX_COLUMNS);
      updateLabels();
      drawBackground();

      if (val.length > 0) {
        const pos = posDictionary[val];
        if (pos) {
          inputPosHint.textContent = `🔤 ${val} 的詞性：${pos}`;
          inputPosHint.style.display = 'block';
        } else {
          inputPosHint.textContent = `🔤 ${val}（詞性未知）`;
          inputPosHint.style.display = 'block';
        }
      } else {
        inputPosHint.style.display = 'none';
      }
    });

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (activeColumns === 0) return;
      drawing = true;
      const pos = getPos(e);
      lastX = pos.x; lastY = pos.y;
      points.push({x: pos.x, y: pos.y});
      ctx.strokeStyle = '#222';
      ctx.fillStyle = '#222';
      ctx.beginPath();
      ctx.arc(lastX, lastY, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      points.push({x: pos.x, y: pos.y});
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      const midX = (lastX + pos.x) / 2;
      const midY = (lastY + pos.y) / 2;
      ctx.quadraticCurveTo(lastX, lastY, midX, midY);
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastX = pos.x; lastY = pos.y;
    });

    canvas.addEventListener('pointerup', () => { drawing = false; });
    canvas.addEventListener('pointerleave', () => { drawing = false; });

    document.getElementById('clearBtn').addEventListener('click', () => {
      drawBackground();
      document.getElementById('feedback').textContent = '';
      document.getElementById('explanation').style.display = 'none';
      points = [];
    });

    showInfoBtn.addEventListener('click', () => {
      const k = knowledgePoints[currentKnowledgeIndex];
      const text = (k.title + "\n\n" + k.content + (k.contentPage2 ? "\n\n" + k.contentPage2 : ""))
        .replace(/<[^>]+>/g, '')
        .replace(/\n{3,}/g, '\n\n');
      alert(text);
    });

    document.getElementById('submitBtn').addEventListener('click', () => {
      const userAnswer = aiInput.value.trim().toLowerCase();
      let q;
      if (isChallengeMode) {
        q = challengeList[challengeIndex];
      } else {
        q = currentPracticeList[currentPracticeIndex];
      }
      const fb = document.getElementById('feedback');
      const explanation = document.getElementById('explanation');

      if (aiInput.value.trim().length === 0) {
        fb.textContent = '⚠️ 請先在上方輸入答案！';
        fb.className = 'warning-text';
        return;
      }

      if (q.type !== 'correction' && points.length < 10) {
        fb.textContent = '⚠️ 請先沿著模板寫字！';
        fb.className = 'warning-text';
        return;
      }

      if (userAnswer === q.answer.toLowerCase()) {
        fb.textContent = '✅ 完全正確！';
        fb.className = 'correct-text';
      } else {
        fb.textContent = '❌ 答案有誤，請看下方解析。';
        fb.className = 'wrong-text';
      }

      document.getElementById('expAnswer').textContent = q.answer;
      const cn = cnDictionary[q.answer.toLowerCase()] || '';
      document.getElementById('expAnswerCn').textContent = cn ? `（${cn}）` : '';
      document.getElementById('expReason').innerHTML = q.reason;
      explanation.style.display = 'block';
      nextBtn.style.display = 'block';
    });

    nextBtn.addEventListener('click', () => {
      if (isChallengeMode) {
        if (challengeIndex < challengeList.length - 1) {
          challengeIndex++;
          loadPractice();
        } else {
          document.getElementById('practiceHeader').textContent = '🔥 挑戰完成！';
          document.getElementById('feedback').textContent = '🎉 你完成咗 20 題挑戰！';
          document.getElementById('feedback').className = 'correct-text';
          nextBtn.style.display = 'none';
        }
      } else {
        if (currentPracticeIndex < currentPracticeList.length - 1) {
          currentPracticeIndex++;
          loadPractice();
        } else {
          if (currentKnowledgeIndex < knowledgePoints.length - 1) {
            currentKnowledgeIndex++;
            practiceSection.style.display = 'none';
            learnSection.style.display = 'block';
            loadKnowledge();
          } else {
            practiceSection.style.display = 'none';
            finishSection.style.display = 'block';
          }
        }
      }
    });

    challengeBtnFinal.addEventListener('click', () => {
      let pool = [];
      knowledgePoints.forEach(k => {
        k.practices.forEach(p => pool.push(p));
      });

      challengeList = [];
      if (pool.length >= 20) {
        challengeList = pool.sort(() => Math.random() - 0.5).slice(0, 20);
      } else {
        while (challengeList.length < 20) {
          if (pool.length === 0) break;
          challengeList.push(pool[Math.floor(Math.random() * pool.length)]);
        }
      }

      challengeIndex = 0;
      isChallengeMode = true;
      finishSection.style.display = 'none';
      practiceSection.style.display = 'block';
      showInfoBtn.style.display = 'block';
      resizeCanvas();
      loadPractice();
    });

    retryBtn.addEventListener('click', () => {
      finishSection.style.display = 'none';
      learnSection.style.display = 'block';
      currentKnowledgeIndex = 0;
      loadKnowledge();
    });

    questionText.addEventListener('click', (e) => {
      if (e.target.classList.contains('word')) {
        const cnMeaning = e.target.getAttribute('data-cn');
        const englishWord = e.target.textContent;
        dictTooltip.textContent = `📖 ${englishWord} 的中文是：${cnMeaning}`;
        dictTooltip.style.display = 'block';
        setTimeout(() => { dictTooltip.style.display = 'none'; }, 3000);
      }
    });
  </script>
</body>
</html>
