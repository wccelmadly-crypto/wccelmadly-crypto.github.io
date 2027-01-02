(function () {
  const KING_UNLOCK_KEY = 'kingModeUnlocked';
  let isKingModeActive = false;

  const menuBtnEl = document.getElementById('menuBtn');
  const menuDropdownEl = document.getElementById('menuDropdown');
  const menuBackToCoverBtnEl = document.getElementById('menuBackToCoverBtn');

  const startBtnEl = document.getElementById('startBtn');
  const skipChallengeBtnEl = document.getElementById('skipChallengeBtn');
  const learnBackBtnEl = document.getElementById('learnBackBtn');
  const nextKnowledgeBtnEl = document.getElementById('nextKnowledgeBtn');
  const goPracticeBtnEl = document.getElementById('goPracticeBtn');
  const prevBtnEl = document.getElementById('prevBtn');
  const nextBtnEl = document.getElementById('nextBtn');
  const clearBtnEl = document.getElementById('clearBtn');
  const submitBtnEl = document.getElementById('submitBtn');
  const showInfoBtnEl = document.getElementById('showInfoBtn');
  const challengeBtnFinalEl = document.getElementById('challengeBtnFinal');
  const retryBtnEl = document.getElementById('retryBtn');
  const backToKnowledgeBtnEl = document.getElementById('backToKnowledgeBtn');

  const kingSkipBtnEl = document.getElementById('kingSkipBtn');
  const kingSkipLearnBtnEl = document.getElementById('kingSkipLearnBtn');

  function initKingModeMenu() {
    if (localStorage.getItem(KING_UNLOCK_KEY) !== 'true') return;
    if (document.getElementById('menuKingModeBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'menuKingModeBtn';
    btn.textContent = isKingModeActive ? '👑 王者歸來（已開啟）' : '👑 王者歸來';
    btn.style.background = isKingModeActive ? '#f39c12' : '#8e44ad';
    btn.style.color = isKingModeActive ? '#111' : '#fff';
    btn.addEventListener('click', toggleKingMode);

    menuDropdownEl.appendChild(btn);
  }

  function updateKingSkipButtons() {
    const show = isKingModeActive;
    if (kingSkipBtnEl) kingSkipBtnEl.style.display = show ? 'inline-block' : 'none';
    if (kingSkipLearnBtnEl) kingSkipLearnBtnEl.style.display = show ? 'inline-block' : 'none';
  }

  function toggleKingMode() {
    isKingModeActive = !isKingModeActive;
    const btn = document.getElementById('menuKingModeBtn');
    if (btn) {
      btn.textContent = isKingModeActive ? '👑 王者歸來（已開啟）' : '👑 王者歸來';
      btn.style.background = isKingModeActive ? '#f39c12' : '#8e44ad';
      btn.style.color = isKingModeActive ? '#111' : '#fff';
    }
    updateKingSkipButtons();
    menuDropdownEl.classList.remove('open');
  }

  function handleKingSkip() {
    if (!isKingModeActive) return;
    menuDropdownEl.classList.remove('open');
    learnSection.style.display = 'none';
    practiceSection.style.display = 'none';
    finishSection.style.display = 'none';
    coverSection.style.display = 'none';
    if (typeof startCutsceneAfterChallenge === 'function') {
      startCutsceneAfterChallenge();
    }
  }

  if (kingSkipBtnEl) kingSkipBtnEl.addEventListener('click', handleKingSkip);
  if (kingSkipLearnBtnEl) kingSkipLearnBtnEl.addEventListener('click', handleKingSkip);

  initKingModeMenu();
  updateKingSkipButtons();

  menuBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    initKingModeMenu();
    menuDropdownEl.classList.toggle('open');
  });

  menuBackToCoverBtnEl.addEventListener('click', () => {
    menuDropdownEl.classList.remove('open');
    learnSection.style.display = 'none';
    practiceSection.style.display = 'none';
    finishSection.style.display = 'none';
    coverSection.style.display = 'flex';
    isChallengeMode = false;
  });

  document.addEventListener('click', (e) => {
    const menuContainer = document.getElementById('hamburgerMenu');
    if (menuContainer && !menuContainer.contains(e.target)) {
      menuDropdownEl.classList.remove('open');
    }
  });

  startBtnEl.addEventListener('click', () => {
    coverSection.style.display = 'none';
    learnSection.style.display = 'block';
    currentStudyIndex = 0;
    loadKnowledge();
    updateKingSkipButtons();
  });

  learnBackBtnEl.addEventListener('click', () => {
    const k = studyPoints[currentStudyIndex];
    if (k && k.contentPage2 && currentPage === 2) {
      currentPage = 1;
      renderKnowledgePage();
    } else if (currentStudyIndex > 0) {
      currentStudyIndex--;
      loadKnowledge();
    } else {
      learnSection.style.display = 'none';
      coverSection.style.display = 'flex';
    }
  });

  nextKnowledgeBtnEl.addEventListener('click', () => {
    if (currentStudyIndex < studyPoints.length - 1) {
      currentStudyIndex++;
      loadKnowledge();
    } else {
      learnSection.style.display = 'none';
      finishSection.style.display = 'block';
    }
  });

  goPracticeBtnEl.addEventListener('click', () => {
    let k = studyPoints[currentStudyIndex];
    let practices = questionBank.filter(q => q.studyId === k.id && !q.challengeOnly);

    if (practices.length === 0) {
      const nextIdx = findNextStudyWithPractice(currentStudyIndex + 1);
      if (nextIdx === -1) {
        learnSection.style.display = 'none';
        finishSection.style.display = 'block';
        return;
      }
      currentStudyIndex = nextIdx;
      k = studyPoints[currentStudyIndex];
      practices = questionBank.filter(q => q.studyId === k.id && !q.challengeOnly);
    }

    currentPracticeList = practices;
    currentPracticeIndex = 0;
    isChallengeMode = false;
    learnSection.style.display = 'none';
    practiceSection.style.display = 'block';
    showInfoBtn.style.display = 'block';
    loadPractice();
    updateKingSkipButtons();
  });

  clearBtnEl.addEventListener('click', () => {
    drawBackground();
    document.getElementById('feedback').textContent = '';
    document.getElementById('explanation').style.display = 'none';
    points = [];
  });

  prevBtnEl.addEventListener('click', () => {
    if (isChallengeMode) {
      if (challengeIndex > 0) {
        challengeIndex--;
        loadPractice();
      } else {
        practiceSection.style.display = 'none';
        finishSection.style.display = 'block';
        nextBtnEl.style.display = 'none';
      }
    } else {
      if (currentPracticeIndex > 0) {
        currentPracticeIndex--;
        loadPractice();
      } else {
        practiceSection.style.display = 'none';
        learnSection.style.display = 'block';
        loadKnowledge();
      }
    }
  });

  backToKnowledgeBtnEl.addEventListener('click', () => {
    practiceSection.style.display = 'none';
    learnSection.style.display = 'block';
    loadKnowledge();
  });

  showInfoBtnEl.addEventListener('click', () => {
    const k = studyPoints[currentStudyIndex];
    const text = (k.title + "\n\n" + k.content + (k.contentPage2 ? "\n\n" + k.contentPage2 : ""))
      .replace(/<[^>]+>/g, '')
      .replace(/\n{3,}/g, '\n\n');
    alert(text);
  });

  submitBtnEl.addEventListener('click', () => {
    const rawUser = aiInput.value.trim();
    let q;
    if (isChallengeMode) {
      q = challengeList[challengeIndex];
    } else {
      q = currentPracticeList[currentPracticeIndex];
    }
    const fb = document.getElementById('feedback');
    const explanation = document.getElementById('explanation');

    const scrollToFeedback = () => {
      setTimeout(() => {
        fb.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    };

    const scrollToBottom = () => {
      setTimeout(() => {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: 'smooth'
        });
      }, 150);
    };

    if (rawUser.length === 0) {
      fb.textContent = '⚠️ 請先在上方輸入答案！';
      fb.className = 'warning-text';
      scrollToFeedback();
      return;
    }

    if (q.type !== 'correction' && points.length < 10) {
      fb.textContent = '⚠️ 請先沿著模板寫字！';
      fb.className = 'warning-text';
      scrollToFeedback();
      return;
    }

    const userAnswer = normalizeSentence(rawUser);
    const correctAnswer = normalizeSentence(q.answer);
    const isCorrect = userAnswer === correctAnswer;

    if (isCorrect) {
      fb.textContent = '✅ 完全正確！';
      fb.className = 'correct-text';
    } else {
      fb.textContent = '❌ 答案有誤，請看下方解析。';
      fb.className = 'wrong-text';
    }

    document.getElementById('expAnswer').textContent = q.answer;
    const cnEntry = DICT[q.answer.toLowerCase()];
    const cn = cnEntry ? cnEntry[1] : '';
    document.getElementById('expAnswerCn').textContent = cn ? `（${cn}）` : '';

    let reasonHtml = q.reason || '';
    if (!isCorrect && q.studyId === 'reflexive') {
      reasonHtml += `<br><br>💡 小提醒：1 個人／物（單數）後面加 -self（例如 he → him 加 self ＝ himself）；超過 1 個人／物（複數）後面加 -selves（例如 they → them 加 selves ＝ themselves）。`;
    }
    if (!isCorrect && q.studyId === 'beVerb1') {
      reasonHtml += `<br><br>💡 小提醒：you 永遠配 are（即使只有一個人）；兩個人或以上永遠配 are（例如 Tom and Jay are students.、Tom and I 也配 are）；be / is / am / are 本身就是動詞，句子裡已有動作動詞就不要再加 is / am / are。`;
    }
    if (!isCorrect && q.studyId === 'beVerb2') {
      reasonHtml += `<br><br>💡 小提醒：Be + adj./noun（要……／做個……）同 Don't be + adj./noun（不要……）都要直接用原形 be，唔可以變成 is / am / are。`;
    }
    document.getElementById('expReason').innerHTML = reasonHtml;

    document.getElementById('expMeaning').textContent = q.sentenceCn || '';
    explanation.style.display = 'block';
    nextBtnEl.style.display = 'block';

    scrollToBottom();
  });

  nextBtnEl.addEventListener('click', () => {
    if (isChallengeMode) {
      if (challengeIndex < challengeList.length - 1) {
        challengeIndex++;
        loadPractice();
      } else {
        document.getElementById('practiceHeader').textContent = '🔥 挑戰完成！';
        document.getElementById('feedback').textContent = '🎉 你完成咗 20 題挑戰！';
        document.getElementById('feedback').className = 'correct-text';
        nextBtnEl.style.display = 'none';

        localStorage.setItem(KING_UNLOCK_KEY, 'true');
        initKingModeMenu();

        if (typeof startCutsceneAfterChallenge === 'function') {
          startCutsceneAfterChallenge();
        }
      }
    } else {
      if (currentPracticeIndex < currentPracticeList.length - 1) {
        currentPracticeIndex++;
        loadPractice();
      } else {
        const nextIdx = findNextStudyWithPractice(currentStudyIndex + 1);
        if (nextIdx !== -1) {
          currentStudyIndex = nextIdx;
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

  challengeBtnFinalEl.addEventListener('click', startChallenge);

  skipChallengeBtnEl.addEventListener('click', () => {
    coverSection.style.display = 'none';
    learnSection.style.display = 'none';
    finishSection.style.display = 'none';
    startChallenge();
  });

  retryBtnEl.addEventListener('click', () => {
    finishSection.style.display = 'none';
    learnSection.style.display = 'block';
    currentStudyIndex = 0;
    loadKnowledge();
  });
})();
