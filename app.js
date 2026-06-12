// STATE MANAGEMENT
let state = {
  currentView: 'dashboard', // dashboard, quiz, results
  currentSetId: null,      // 1-15, 'mock', 'mistakes'
  currentMode: 'practice',  // practice, test
  currentQuestions: [],     // questions array for active session
  currentQuestionIndex: 0,  // active question index (0-based)
  userAnswers: {},          // { questionId: selectedIndex }
  sessionStartedAt: null,   // timestamp
  timeElapsed: 0,           // in seconds
  timerInterval: null,
  markedQuestions: new Set(), // bookmarked question IDs
  reviewFilter: 'all'       // all, wrong, marked
};

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  loadBookmarks();
  renderDashboard();
  setupEventListeners();
}

// STORAGE HELPERS
function getLocalStorage(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error("Error reading localStorage", e);
    return defaultValue;
  }
}

function setLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Error writing localStorage", e);
  }
}

// MISTAKES & BOOKMARKS
function getMistakes() {
  return getLocalStorage('quiz_mistakes', []);
}

function saveMistakes(mistakes) {
  setLocalStorage('quiz_mistakes', mistakes);
  document.getElementById('global-mistake-count').textContent = mistakes.length;
}

function addMistake(qId) {
  const mistakes = getMistakes();
  if (!mistakes.includes(qId)) {
    mistakes.push(qId);
    saveMistakes(mistakes);
  }
}

function removeMistake(qId) {
  let mistakes = getMistakes();
  mistakes = mistakes.filter(id => id !== qId);
  saveMistakes(mistakes);
}

function loadBookmarks() {
  const bookmarks = getLocalStorage('quiz_bookmarks', []);
  state.markedQuestions = new Set(bookmarks);
}

function saveBookmarks() {
  setLocalStorage('quiz_bookmarks', Array.from(state.markedQuestions));
}

// GET PROGRESS & STATS
function getSetProgress(setId) {
  const progressMap = getLocalStorage('quiz_progress', {});
  return progressMap[setId] || { completed: false, bestScore: null, answers: {}, timeSpent: 0 };
}

function saveSetProgress(setId, answers, completed = false, score = null, timeSpent = 0) {
  const progressMap = getLocalStorage('quiz_progress', {});
  const existing = progressMap[setId] || { completed: false, bestScore: null, answers: {}, timeSpent: 0 };
  
  progressMap[setId] = {
    answers: { ...existing.answers, ...answers },
    completed: completed || existing.completed,
    bestScore: score !== null ? Math.max(score, existing.bestScore || 0) : existing.bestScore,
    timeSpent: timeSpent || existing.timeSpent
  };
  
  setLocalStorage('quiz_progress', progressMap);
}

function getMockStats() {
  return getLocalStorage('quiz_mock_stats', { count: 0, totalScore: 0 });
}

function saveMockStat(score) {
  const stats = getMockStats();
  stats.count += 1;
  stats.totalScore += score;
  setLocalStorage('quiz_mock_stats', stats);
}

// VIEW SWITCHING
function switchView(viewName) {
  state.currentView = viewName;
  
  document.getElementById('dashboard-view').style.display = viewName === 'dashboard' ? 'block' : 'none';
  document.getElementById('quiz-view').style.display = viewName === 'quiz' ? 'block' : 'none';
  document.getElementById('results-view').style.display = viewName === 'results' ? 'block' : 'none';
  
  if (viewName === 'dashboard') {
    renderDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// DASHBOARD RENDERER
function renderDashboard() {
  const setsContainer = document.getElementById('sets-container');
  setsContainer.innerHTML = '';
  
  const totalQuestions = QUESTIONS.length;
  const setSize = 50;
  const numSets = Math.ceil(totalQuestions / setSize);
  
  let totalAnsweredCount = 0;
  const progressMap = getLocalStorage('quiz_progress', {});
  
  // Calculate answered count across all sets
  for (let sId = 1; sId <= numSets; sId++) {
    const prog = progressMap[sId];
    if (prog && prog.answers) {
      totalAnsweredCount += Object.keys(prog.answers).length;
    }
  }
  
  // Update Global Stats
  const globalProgressPercent = ((totalAnsweredCount / totalQuestions) * 100).toFixed(1);
  document.getElementById('stat-progress-val').textContent = `${globalProgressPercent}%`;
  document.getElementById('stat-progress-desc').textContent = `已完成 ${totalAnsweredCount} / ${totalQuestions} 題`;
  
  const mockStats = getMockStats();
  if (mockStats.count > 0) {
    const avgScore = Math.round(mockStats.totalScore / mockStats.count);
    document.getElementById('stat-avg-score-val').textContent = `${avgScore} 分`;
    document.getElementById('stat-avg-score-desc').textContent = `已完成 ${mockStats.count} 次模擬考`;
  } else {
    document.getElementById('stat-avg-score-val').textContent = `-- 分`;
    document.getElementById('stat-avg-score-desc').textContent = `尚無模擬考紀錄`;
  }
  
  const mistakes = getMistakes();
  document.getElementById('stat-mistakes-val').textContent = `${mistakes.length} 題`;
  document.getElementById('global-mistake-count').textContent = mistakes.length;
  
  // Render Set Cards
  for (let i = 1; i <= numSets; i++) {
    const startNum = (i - 1) * setSize + 1;
    const endNum = Math.min(i * setSize, totalQuestions);
    const thisSetSize = endNum - startNum + 1;
    
    const setProgress = getSetProgress(i);
    const answeredCount = Object.keys(setProgress.answers || {}).length;
    const isCompleted = setProgress.completed;
    
    // Status Badge
    let badgeClass = 'badge-unstarted';
    let badgeText = '未開始';
    if (isCompleted) {
      badgeClass = 'badge-completed';
      badgeText = '已完成';
    } else if (answeredCount > 0) {
      badgeClass = 'badge-inprogress';
      badgeText = '練習中';
    }
    
    // Progress Bar
    const progressPercent = ((answeredCount / thisSetSize) * 100).toFixed(0);
    
    // Best Score Text
    let scoreHTML = '';
    if (setProgress.bestScore !== null) {
      const isPassed = setProgress.bestScore >= 60;
      scoreHTML = `
        <div class="set-score-info">
          <span class="score-lbl">最高得分</span>
          <span class="score-val" style="color: ${isPassed ? 'var(--success)' : 'var(--danger)'}">
            ${setProgress.bestScore} 分 (${isPassed ? '及格' : '未及格'})
          </span>
        </div>
      `;
    } else {
      scoreHTML = `
        <div class="set-score-info">
          <span class="score-lbl">最高得分</span>
          <span class="score-val">--</span>
        </div>
      `;
    }
    
    const card = document.createElement('div');
    card.className = 'glass-card set-card pop-in';
    card.innerHTML = `
      <div>
        <div class="set-meta">
          <div>
            <h3 class="set-title">第 ${i} 組</h3>
            <span class="set-subtitle">題號 ${startNum} - ${endNum} (共 ${thisSetSize} 題)</span>
          </div>
          <span class="set-badge ${badgeClass}">${badgeText}</span>
        </div>
        
        <div class="set-progress-box">
          <div class="progress-info">
            <span>進度</span>
            <span>${progressPercent}% (${answeredCount}/${thisSetSize})</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${progressPercent}%"></div>
          </div>
        </div>
        
        ${scoreHTML}
      </div>
      
      <div class="set-actions">
        <button class="btn btn-secondary btn-practice" data-set="${i}">練習模式</button>
        <button class="btn btn-primary btn-test" data-set="${i}">測驗模式</button>
      </div>
    `;
    
    setsContainer.appendChild(card);
  }
  
  // Attach listeners to newly created buttons
  document.querySelectorAll('.btn-practice').forEach(btn => {
    btn.addEventListener('click', (e) => {
      startQuiz(e.target.dataset.set, 'practice');
    });
  });
  
  document.querySelectorAll('.btn-test').forEach(btn => {
    btn.addEventListener('click', (e) => {
      startQuiz(e.target.dataset.set, 'test');
    });
  });
}

// START QUIZ SESSION
function startQuiz(setId, mode) {
  state.currentSetId = setId;
  state.currentMode = mode;
  state.userAnswers = {};
  state.currentQuestionIndex = 0;
  state.timeElapsed = 0;
  
  // Load questions based on type
  if (setId === 'mock') {
    // Shuffled 50 questions
    const shuffled = [...QUESTIONS].sort(() => 0.5 - Math.random());
    state.currentQuestions = shuffled.slice(0, 50);
    document.getElementById('quiz-set-title').textContent = '隨機模擬考';
    document.getElementById('quiz-mode-badge').textContent = '模擬考模式';
    document.getElementById('quiz-mode-badge').className = 'set-badge badge-inprogress';
  } else if (setId === 'mistakes') {
    const mistakeIds = getMistakes();
    if (mistakeIds.length === 0) {
      alert("錯題本目前是空的，多做些練習吧！");
      return;
    }
    state.currentQuestions = QUESTIONS.filter(q => mistakeIds.includes(q.id));
    document.getElementById('quiz-set-title').textContent = '錯題複習';
    document.getElementById('quiz-mode-badge').textContent = '加強練習';
    document.getElementById('quiz-mode-badge').className = 'set-badge badge-inprogress';
  } else {
    // Standard set 1 to 15
    const setNum = parseInt(setId);
    const startIdx = (setNum - 1) * 50;
    const endIdx = Math.min(startIdx + 50, QUESTIONS.length);
    state.currentQuestions = QUESTIONS.slice(startIdx, endIdx);
    
    document.getElementById('quiz-set-title').textContent = `第 ${setNum} 組 (練習)`;
    
    if (mode === 'practice') {
      document.getElementById('quiz-mode-badge').textContent = '練習模式';
      document.getElementById('quiz-mode-badge').className = 'set-badge badge-inprogress';
      
      // Pre-load saved progress for practice mode, so they can resume
      const prog = getSetProgress(setId);
      if (prog && prog.answers) {
        // If they already completed it, ask if they want to resume or clear
        const keys = Object.keys(prog.answers);
        if (keys.length > 0) {
          const resume = confirm(`偵測到此組別已有作答進度 (${keys.length}/${state.currentQuestions.length})，是否繼續作答？\n[按確定繼續，按取消清除紀錄並重考]`);
          if (resume) {
            state.userAnswers = { ...prog.answers };
            // Find first unanswered question index
            const unansweredIdx = state.currentQuestions.findIndex(q => !state.userAnswers[q.id]);
            state.currentQuestionIndex = unansweredIdx !== -1 ? unansweredIdx : 0;
          } else {
            // Reset this set progress answers
            saveSetProgress(setId, {}, false, null, 0);
            const cleanProg = progressMap => {
              if (progressMap[setId]) {
                progressMap[setId].answers = {};
                progressMap[setId].completed = false;
              }
              return progressMap;
            };
            const map = getLocalStorage('quiz_progress', {});
            if (map[setId]) {
              map[setId].answers = {};
              map[setId].completed = false;
              setLocalStorage('quiz_progress', map);
            }
          }
        }
      }
    } else {
      document.getElementById('quiz-mode-badge').textContent = '測驗模式';
      document.getElementById('quiz-mode-badge').className = 'set-badge badge-completed';
      document.getElementById('quiz-set-title').textContent = `第 ${setNum} 組 (測驗)`;
    }
  }
  
  // UI setup
  document.getElementById('question-drawer').style.display = 'none';
  document.getElementById('btn-toggle-drawer').textContent = '題號面板';
  
  renderQuestion();
  renderDrawerGrid();
  
  // Timer setup
  state.sessionStartedAt = Date.now();
  document.getElementById('quiz-timer').textContent = '00:00';
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.timeElapsed++;
    const mins = String(Math.floor(state.timeElapsed / 60)).padStart(2, '0');
    const secs = String(state.timeElapsed % 60).padStart(2, '0');
    document.getElementById('quiz-timer').textContent = `${mins}:${secs}`;
  }, 1000);
  
  switchView('quiz');
}

// RENDER ACTIVE QUESTION
function renderQuestion() {
  const question = state.currentQuestions[state.currentQuestionIndex];
  if (!question) return;
  
  document.getElementById('question-progress-text').textContent = `題號 ${state.currentQuestionIndex + 1} / ${state.currentQuestions.length} (題目ID: ${question.id})`;
  
  // Check Bookmark state
  const bookmarkBtn = document.getElementById('btn-toggle-bookmark');
  if (state.markedQuestions.has(question.id)) {
    bookmarkBtn.classList.add('active');
  } else {
    bookmarkBtn.classList.remove('active');
  }
  
  document.getElementById('quiz-question-text').textContent = question.question;
  
  const optionsContainer = document.getElementById('quiz-options-container');
  optionsContainer.innerHTML = '';
  
  const savedAnswer = state.userAnswers[question.id];
  const isAnswered = savedAnswer !== undefined;
  
  question.options.forEach((optText, index) => {
    const optNum = index + 1;
    const button = document.createElement('button');
    button.className = 'option-btn';
    
    button.innerHTML = `
      <span class="option-index">${optNum}</span>
      <span>${optText}</span>
    `;
    
    // Practice mode classes immediately show answer if answered
    if (state.currentMode === 'practice') {
      if (isAnswered) {
        button.classList.add('disabled');
        if (optNum === question.answer) {
          button.classList.add('selected-correct');
        } else if (optNum === savedAnswer) {
          button.classList.add('selected-incorrect');
        }
      }
    } else {
      // Test Mode highlights selected
      if (isAnswered && optNum === savedAnswer) {
        button.classList.add('selected-test');
      }
    }
    
    // Add Click Handler
    button.addEventListener('click', () => {
      if (state.currentMode === 'practice' && isAnswered) return; // Practice mode single answer only
      selectOption(question.id, optNum);
    });
    
    optionsContainer.appendChild(button);
  });
  
  // Navigation buttons state
  document.getElementById('btn-prev-q').disabled = state.currentQuestionIndex === 0;
  
  const isLastQ = state.currentQuestionIndex === state.currentQuestions.length - 1;
  const nextBtn = document.getElementById('btn-next-q');
  const submitBtn = document.getElementById('btn-submit-quiz');
  
  if (state.currentMode === 'test') {
    // Show Submit Exam button on last question, otherwise show Next
    if (isLastQ) {
      nextBtn.style.display = 'none';
      submitBtn.style.display = 'inline-flex';
    } else {
      nextBtn.style.display = 'inline-flex';
      submitBtn.style.display = 'none';
    }
  } else {
    // Practice mode always has next or finish
    nextBtn.style.display = 'inline-flex';
    submitBtn.style.display = 'none';
    
    if (isLastQ) {
      nextBtn.innerHTML = `
        完成練習
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      `;
    } else {
      nextBtn.innerHTML = `
        下一題
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      `;
    }
  }
  
  // Auto-scroll question drawer grid update
  updateDrawerGridHighlight();
}

// SELECT AN OPTION
function selectOption(qId, selectedNum) {
  const question = state.currentQuestions[state.currentQuestionIndex];
  const isCorrect = selectedNum === question.answer;
  
  state.userAnswers[qId] = selectedNum;
  
  // Save progress for standard sets in practice mode
  if (state.currentMode === 'practice' && typeof state.currentSetId === 'string' && state.currentSetId !== 'mock' && state.currentSetId !== 'mistakes') {
    saveSetProgress(state.currentSetId, state.userAnswers, false, null, state.timeElapsed);
  }
  
  if (state.currentMode === 'practice') {
    // Update mistakes list immediately in practice mode
    if (!isCorrect) {
      addMistake(qId);
      // Shake animation on wrong answer
      const card = document.getElementById('current-question-card');
      card.classList.add('shake');
      setTimeout(() => card.classList.remove('shake'), 400);
    } else {
      // If it was wrong before and correct now, we can remove it, or keep it.
      // Usually, keep in mistake book until they review it from the mistake section,
      // but let's remove it if answered correctly to encourage them, or keep it.
      // Let's remove from mistake book if they get it right to show progress!
      removeMistake(qId);
    }
    
    // Re-render question immediately to show color results
    renderQuestion();
    renderDrawerGrid(); // Update drawer styles
    
    // Auto advance after short delay in practice mode if correct
    if (isCorrect && state.currentQuestionIndex < state.currentQuestions.length - 1) {
      setTimeout(() => {
        if (state.currentView === 'quiz') {
          navigateQuestion(1);
        }
      }, 800);
    }
  } else {
    // Test Mode: just save selection and highlight choice
    renderQuestion();
    renderDrawerGrid();
  }
}

// NAVIGATE QUESTION
function navigateQuestion(direction) {
  const isLastQ = state.currentQuestionIndex === state.currentQuestions.length - 1;
  
  if (direction === 1 && isLastQ) {
    // Finished practice or test submit
    submitQuiz();
    return;
  }
  
  const targetIdx = state.currentQuestionIndex + direction;
  if (targetIdx >= 0 && targetIdx < state.currentQuestions.length) {
    state.currentQuestionIndex = targetIdx;
    renderQuestion();
  }
}

// SUBMIT QUIZ & CALC RESULTS
function submitQuiz() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  
  // Verify if there are unanswered questions in test mode
  const answeredCount = Object.keys(state.userAnswers).length;
  const totalCount = state.currentQuestions.length;
  
  if (state.currentMode === 'test' && answeredCount < totalCount) {
    const confirmSubmit = confirm(`您還有 ${totalCount - answeredCount} 題尚未作答，確定要提交測驗嗎？`);
    if (!confirmSubmit) {
      // Re-trigger timer
      state.timerInterval = setInterval(() => {
        state.timeElapsed++;
        const mins = String(Math.floor(state.timeElapsed / 60)).padStart(2, '0');
        const secs = String(state.timeElapsed % 60).padStart(2, '0');
        document.getElementById('quiz-timer').textContent = `${mins}:${secs}`;
      }, 1000);
      return;
    }
  }
  
  // Calculate Score
  let correctCount = 0;
  state.currentQuestions.forEach(q => {
    const userAns = state.userAnswers[q.id];
    const isCorrect = userAns === q.answer;
    if (isCorrect) {
      correctCount++;
    } else {
      // In test mode, add mistakes on submit
      if (state.currentMode === 'test') {
        addMistake(q.id);
      }
    }
  });
  
  const score = Math.round((correctCount / totalCount) * 100);
  const isPassed = score >= 60;
  
  // Save results to LocalStorage
  if (state.currentSetId === 'mock') {
    saveMockStat(score);
  } else if (state.currentSetId !== 'mistakes') {
    // Standard set 1-15
    saveSetProgress(state.currentSetId, state.userAnswers, true, score, state.timeElapsed);
  }
  
  // Populate Results UI
  document.getElementById('result-score-val').textContent = score;
  const scoreRing = document.getElementById('score-ring');
  
  // Circumference is 440. Set the dashoffset
  const offset = 440 - (score / 100) * 440;
  scoreRing.style.strokeDashoffset = offset;
  
  // Adjust progress ring color based on pass/fail
  if (isPassed) {
    scoreRing.style.stroke = 'var(--success)';
    document.getElementById('result-verdict').className = 'result-verdict verdict-pass';
    document.getElementById('result-verdict').textContent = '恭喜及格！';
  } else {
    scoreRing.style.stroke = 'var(--danger)';
    document.getElementById('result-verdict').className = 'result-verdict verdict-fail';
    document.getElementById('result-verdict').textContent = '未達及格分數';
  }
  
  // Time formatting
  const mins = String(Math.floor(state.timeElapsed / 60)).padStart(2, '0');
  const secs = String(state.timeElapsed % 60).padStart(2, '0');
  document.getElementById('result-time-val').textContent = `${mins}:${secs}`;
  
  document.getElementById('result-correct-val').textContent = `${correctCount} 題`;
  document.getElementById('result-wrong-val').textContent = `${totalCount - correctCount} 題`;
  
  const setNameText = state.currentSetId === 'mock' ? '隨機模擬考' : `第 ${state.currentSetId} 組`;
  document.getElementById('result-desc').textContent = `您已完成 ${setNameText}，答對率為 ${((correctCount/totalCount)*100).toFixed(0)}%`;
  
  // Populate Review List
  state.reviewFilter = 'all';
  document.getElementById('filter-all').className = 'filter-btn active';
  document.getElementById('filter-wrong').className = 'filter-btn';
  document.getElementById('filter-marked').className = 'filter-btn';
  
  renderReviewList();
  switchView('results');
}

// RENDER DETAILED REVIEW LIST
function renderReviewList() {
  const reviewListContainer = document.getElementById('results-review-list');
  reviewListContainer.innerHTML = '';
  
  let filteredQuestions = state.currentQuestions;
  
  if (state.reviewFilter === 'wrong') {
    filteredQuestions = state.currentQuestions.filter(q => state.userAnswers[q.id] !== q.answer);
  } else if (state.reviewFilter === 'marked') {
    filteredQuestions = state.currentQuestions.filter(q => state.markedQuestions.has(q.id));
  }
  
  if (filteredQuestions.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'glass-card review-card text-center';
    emptyMsg.style.padding = '40px';
    emptyMsg.style.color = 'var(--text-secondary)';
    emptyMsg.textContent = '此篩選條件下沒有題目。';
    reviewListContainer.appendChild(emptyMsg);
    return;
  }
  
  filteredQuestions.forEach((q, index) => {
    const userAns = state.userAnswers[q.id];
    const isCorrect = userAns === q.answer;
    
    const card = document.createElement('div');
    card.className = 'glass-card review-card pop-in';
    
    // Question Meta
    const isMarked = state.markedQuestions.has(q.id);
    const markedStar = isMarked ? '<span style="color:var(--warning)">★ 標記</span>' : '';
    
    card.innerHTML = `
      <div class="review-q-meta">
        <span class="review-q-num">題目 ID: ${q.id}</span>
        <div style="display:flex; gap:10px;">
          ${markedStar}
          <span class="review-verdict-tag ${isCorrect ? 'review-verdict-correct' : 'review-verdict-incorrect'}">
            ${isCorrect ? '答對' : userAns === undefined ? '未作答' : '答錯'}
          </span>
        </div>
      </div>
      <div class="review-q-text">${q.question}</div>
      <div class="review-options">
        ${q.options.map((optText, optIdx) => {
          const optNum = optIdx + 1;
          let optClass = '';
          
          if (optNum === q.answer) {
            optClass = 'correct';
          } else if (optNum === userAns) {
            optClass = 'incorrect-selected';
          }
          
          return `
            <div class="review-opt-item ${optClass}">
              <span class="option-index">${optNum}</span>
              <span>${optText}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
    
    reviewListContainer.appendChild(card);
  });
}

// QUESTION DRAWER PANEL
function renderDrawerGrid() {
  const grid = document.getElementById('drawer-buttons-grid');
  grid.innerHTML = '';
  
  state.currentQuestions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'drawer-num-btn';
    btn.textContent = idx + 1;
    
    const userAns = state.userAnswers[q.id];
    const isAnswered = userAns !== undefined;
    const isMarked = state.markedQuestions.has(q.id);
    
    // Highlight states
    if (isAnswered) {
      if (state.currentMode === 'practice') {
        if (userAns === q.answer) {
          btn.classList.add('correct');
        } else {
          btn.classList.add('incorrect');
        }
      } else {
        btn.classList.add('answered');
      }
    }
    
    if (isMarked) {
      btn.classList.add('marked');
    }
    
    if (idx === state.currentQuestionIndex) {
      btn.classList.add('current');
    }
    
    btn.addEventListener('click', () => {
      state.currentQuestionIndex = idx;
      renderQuestion();
    });
    
    grid.appendChild(btn);
  });
}

function updateDrawerGridHighlight() {
  const btns = document.querySelectorAll('.drawer-num-btn');
  btns.forEach((btn, idx) => {
    if (idx === state.currentQuestionIndex) {
      btn.classList.add('current');
    } else {
      btn.classList.remove('current');
    }
  });
}

// SETUP EVENT LISTENERS
function setupEventListeners() {
  // Navigation
  document.getElementById('btn-prev-q').addEventListener('click', () => navigateQuestion(-1));
  document.getElementById('btn-next-q').addEventListener('click', () => navigateQuestion(1));
  
  document.getElementById('btn-quit-quiz').addEventListener('click', () => {
    const confirmQuit = confirm("確定要離開此次練習/測驗嗎？您的當前進度會被儲存。");
    if (confirmQuit) {
      if (state.timerInterval) clearInterval(state.timerInterval);
      switchView('dashboard');
    }
  });
  
  // Submit exam button inside quiz
  document.getElementById('btn-submit-quiz').addEventListener('click', submitQuiz);
  
  // Drawer Panel toggle
  document.getElementById('btn-toggle-drawer').addEventListener('click', (e) => {
    const drawer = document.getElementById('question-drawer');
    if (drawer.style.display === 'none') {
      drawer.style.display = 'block';
      e.target.textContent = '隱藏面板';
    } else {
      drawer.style.display = 'none';
      e.target.textContent = '題號面板';
    }
  });
  
  // Bookmark button
  document.getElementById('btn-toggle-bookmark').addEventListener('click', () => {
    const currentQ = state.currentQuestions[state.currentQuestionIndex];
    if (state.markedQuestions.has(currentQ.id)) {
      state.markedQuestions.delete(currentQ.id);
      document.getElementById('btn-toggle-bookmark').classList.remove('active');
    } else {
      state.markedQuestions.add(currentQ.id);
      document.getElementById('btn-toggle-bookmark').classList.add('active');
    }
    saveBookmarks();
    renderDrawerGrid();
  });
  
  // Results view actions
  document.getElementById('btn-result-home').addEventListener('click', () => {
    switchView('dashboard');
  });
  
  document.getElementById('btn-result-retry').addEventListener('click', () => {
    // Restart active quiz
    startQuiz(state.currentSetId, state.currentMode);
  });
  
  // Results filter actions
  document.getElementById('filter-all').addEventListener('click', (e) => {
    setReviewFilter('all', e.target);
  });
  document.getElementById('filter-wrong').addEventListener('click', (e) => {
    setReviewFilter('wrong', e.target);
  });
  document.getElementById('filter-marked').addEventListener('click', (e) => {
    setReviewFilter('marked', e.target);
  });
  
  // Header Actions
  document.getElementById('btn-show-mistakes').addEventListener('click', () => {
    startQuiz('mistakes', 'practice');
  });
  
  document.getElementById('btn-start-mock').addEventListener('click', () => {
    startQuiz('mock', 'test');
  });
  
  // Reset LocalStorage Modals
  const resetConfirmModal = document.getElementById('modal-reset-confirm');
  document.getElementById('btn-reset-data').addEventListener('click', () => {
    resetConfirmModal.style.display = 'flex';
  });
  
  document.getElementById('btn-cancel-reset').addEventListener('click', () => {
    resetConfirmModal.style.display = 'none';
  });
  
  document.getElementById('btn-confirm-reset').addEventListener('click', () => {
    localStorage.clear();
    resetConfirmModal.style.display = 'none';
    state.markedQuestions.clear();
    saveBookmarks();
    renderDashboard();
    alert("所有進度已重設完成。");
  });
}

function setReviewFilter(filter, activeBtn) {
  state.reviewFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  activeBtn.classList.add('active');
  renderReviewList();
}
