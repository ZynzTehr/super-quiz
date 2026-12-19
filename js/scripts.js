(($, anime, bootstrap, data) => {
  'use strict';

  /* =========================================================
     CONFIG
  ========================================================= */
  const CONFIG = Object.freeze({
    QUIZ_LENGTH: 10,
    GOAL_PERCENT: 80,
    GRID_ROWS: 4,
    GRID_COLS: 11,
    WEEK_MS: 7 * 24 * 60 * 60 * 1000,
    DEFAULT_USER: 'Player',
    INTRO_SECOND_TITLE_MS: 5000,
    INTRO_BUTTON_REVEAL_MS: 14000,
    HOME_NOTICE_DURATION_MS: 3500,
    SESSION_USER_KEY: 'superQuiz_userName',
  });

  /* =========================================================
     UTILITIES
  ========================================================= */
  const Utils = {
    shuffle(items) {
      const arr = items.slice();
      for (let i = arr.length - 1; i > 0; i--) {
        let rand;
        if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
          rand = window.crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
        } else {
          rand = Math.random();
        }
        const j = Math.floor(rand * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    },

    getTimeLimit(questionIndex) {
      if (questionIndex < 3) return 20;
      if (questionIndex < 6) return 15;
      return 10;
    },

    // Converts legacy <br> tags in built-in prompts into newlines for safe .text() rendering
    normalizeText(value) {
      return String(value ?? '').replace(/<br\s*\/?>/gi, '\n').trim();
    },

    filterWeekly(history) {
      const cutoff = Date.now() - CONFIG.WEEK_MS;
      return history.filter((entry) => entry.date >= cutoff);
    },

    toPercent(score, total) {
      if (!total) return 0;
      return Math.round((score / total) * 100);
    },

    computeTrend(history) {
      if (history.length < 2) {
        return '➖ First attempt';
      }
      const first = this.toPercent(history[0].score, history[0].total);
      const last = this.toPercent(history[history.length - 1].score, history[history.length - 1].total);

      if (last > first) return '📈 Improving';
      if (last < first) return '📉 Declining';
      return '➖ Stable';
    },

    getScoreComparison(history) {
      const last = history[history.length - 1];
      const prev = history.length > 1 ? history[history.length - 2] : null;
      const percent = this.toPercent(last.score, last.total);

      if (!prev) {
        return { status: 'first', percent, prevPercent: null, alertClass: 'alert-info' };
      }

      const prevPercent = this.toPercent(prev.score, prev.total);
      if (percent > prevPercent) {
        return { status: 'improved', percent, prevPercent, alertClass: 'alert-success' };
      }
      if (percent < prevPercent) {
        return { status: 'dropped', percent, prevPercent, alertClass: 'alert-danger' };
      }
      return { status: 'same', percent, prevPercent, alertClass: 'alert-warning' };
    },
  };

  /* =========================================================
     STORAGE SERVICE
  ========================================================= */
  const Storage = {
    readJson(store, key, fallback) {
      try {
        const raw = store.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },

    writeJson(store, key, value) {
      try {
        store.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },

    userQuestionsKey(subjectId) {
      return `userQuestions_${subjectId}`;
    },

    scoreKey(subjectId, userName) {
      return `scores_${subjectId}_${userName}`;
    },

    getUserQuestions(subjectId) {
      const stored = this.readJson(localStorage, this.userQuestionsKey(subjectId), []);
      if (!Array.isArray(stored)) return [];

      return stored.filter(
        (item) =>
          item &&
          typeof item.question === 'string' &&
          Array.isArray(item.answers) &&
          item.answers.length > 0 &&
          typeof item.correctAnswer === 'string' &&
          item.answers.includes(item.correctAnswer)
      );
    },

    saveUserQuestion(subjectId, questionObj) {
      const stored = this.getUserQuestions(subjectId);
      stored.push(questionObj);
      return this.writeJson(localStorage, this.userQuestionsKey(subjectId), stored);
    },

    getScoreHistory(subjectId, userName) {
      const stored = this.readJson(localStorage, this.scoreKey(subjectId, userName), []);
      if (!Array.isArray(stored)) return [];
      return stored.filter(
        (item) => item && typeof item.score === 'number' && typeof item.total === 'number' && item.total > 0
      );
    },

    recordScore(subjectId, userName, score, total) {
      const history = this.getScoreHistory(subjectId, userName);
      history.push({ score, total, date: Date.now() });
      this.writeJson(localStorage, this.scoreKey(subjectId, userName), history);
      return history;
    },

    getSavedUserName() {
      try {
        return sessionStorage.getItem(CONFIG.SESSION_USER_KEY) || '';
      } catch {
        return '';
      }
    },

    saveUserName(name) {
      try {
        if (name) {
          sessionStorage.setItem(CONFIG.SESSION_USER_KEY, name);
        } else {
          sessionStorage.removeItem(CONFIG.SESSION_USER_KEY);
        }
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    },
  };

  /* =========================================================
     QUIZ ENGINE (PURE STATE & RULES)
  ========================================================= */
  const QuizEngine = (() => {
    const state = {
      activeSubject: null,
      userName: CONFIG.DEFAULT_USER,
      questions: [],
      currentIndex: 0,
      score: 0,
      answered: false,
    };

    return {
      start(subjectId, userName) {
        const baseQuestions = data ? data.getQuestions(subjectId) : [];
        const userQuestions = Storage.getUserQuestions(subjectId);
        const combined = Utils.shuffle([...baseQuestions, ...userQuestions]);

        if (!combined.length) return false;

        state.activeSubject = subjectId;
        state.userName = userName || CONFIG.DEFAULT_USER;
        state.questions = combined.slice(0, CONFIG.QUIZ_LENGTH);
        state.currentIndex = 0;
        state.score = 0;
        state.answered = false;
        return true;
      },

      getState() {
        return {
          activeSubject: state.activeSubject,
          userName: state.userName,
          currentIndex: state.currentIndex,
          total: state.questions.length,
          score: state.score,
          answered: state.answered,
        };
      },

      currentQuestion() {
        return state.questions[state.currentIndex] || null;
      },

      isLastQuestion() {
        return state.currentIndex >= state.questions.length - 1;
      },

      submitAnswer(selectedAnswer) {
        if (state.answered) return null;

        const q = this.currentQuestion();
        if (!q) return null;

        state.answered = true;
        const isCorrect = selectedAnswer === q.correctAnswer;
        if (isCorrect) {
          state.score += 1;
        }

        return {
          isCorrect,
          correctAnswer: q.correctAnswer,
          score: state.score,
          isLast: this.isLastQuestion(),
        };
      },

      handleTimeout() {
        if (state.answered) return null;

        const q = this.currentQuestion();
        if (!q) return null;

        state.answered = true;
        return {
          correctAnswer: q.correctAnswer,
          isLast: this.isLastQuestion(),
        };
      },

      advance() {
        state.currentIndex += 1;
        state.answered = false;
        return state.currentIndex < state.questions.length;
      },

      reset() {
        state.activeSubject = null;
        state.questions = [];
        state.currentIndex = 0;
        state.score = 0;
        state.answered = false;
      },
    };
  })();

  /* =========================================================
     COUNTDOWN TIMER CONTROLLER
  ========================================================= */
  const Timer = (() => {
    let intervalId = null;
    let timeLeft = 0;

    return {
      start(seconds, onTick, onExpire) {
        this.stop();
        timeLeft = seconds;
        onTick(timeLeft);

        intervalId = window.setInterval(() => {
          timeLeft -= 1;
          onTick(Math.max(timeLeft, 0));

          if (timeLeft <= 0) {
            this.stop();
            onExpire();
          }
        }, 1000);
      },

      stop() {
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
      },
    };
  })();

  /* =========================================================
     INTRO ANIMATION CONTROLLER (JQUERY + ANIME.JS V4)
  ========================================================= */
  const IntroController = (() => {
    let active = false;
    let timers = [];
    let animations = [];

    function trackTimeout(fn, delayMs) {
      const handle = window.setTimeout(() => {
        if (!active) return;
        fn();
      }, delayMs);
      timers.push(handle);
    }

    function trackAnimation(animInstance) {
      if (animInstance) {
        animations.push(animInstance);
      }
      return animInstance;
    }

    function buildGrid($container) {
      const $rows = [];
      for (let r = 0; r < CONFIG.GRID_ROWS; r++) {
        const $row = $('<div>', { class: 'small justified row' });
        for (let c = 0; c < CONFIG.GRID_COLS; c++) {
          $row.append($('<div>', { class: 'square' }));
        }
        $rows.push($row);
      }
      $container.empty().append($rows);
    }

    return {
      start($view) {
        this.stop();
        active = true;

        const $grid = $view.find('#introGrid');
        const $firstTitle = $view.find('#firstTitle');
        const $secondTitle = $view.find('#secondTitle');
        const $jumpInBtn = $view.find('#jumpInBtn');

        buildGrid($grid);

        if (!anime || typeof anime.animate !== 'function') {
          $jumpInBtn.removeClass('hide').show();
          return;
        }

        const squares = $grid.find('.square').get();
        const totalSquares = CONFIG.GRID_ROWS * CONFIG.GRID_COLS;

        const animateGrid = () => {
          if (!active || !squares.length) return;
          const anim = anime.animate(squares, {
            scale: [{ to: [0, 1.25] }, { to: 0 }],
            boxShadow: [
              { to: '0 0 1rem 0 currentColor' },
              { to: '0 0 0rem 0 currentColor' },
            ],
            delay: anime.stagger(100, {
              grid: [CONFIG.GRID_COLS, CONFIG.GRID_ROWS],
              from: anime.utils.random(0, totalSquares - 1),
            }),
            onComplete: () => {
              if (active) animateGrid();
            },
          });
          trackAnimation(anim);
        };

        animateGrid();

        const width = $(window).width();
        const isMobile = width < 576;
        const isTablet = width >= 576 && width < 992;
        const titleSize = isMobile ? '2.2rem' : isTablet ? '3.5rem' : '5.5rem';
        const subtitleSize = isMobile ? '1.25rem' : isTablet ? '1.8rem' : '3rem';

        const firstTitleEl = $firstTitle[0];
        if (firstTitleEl && typeof anime.splitText === 'function') {
          const { words } = anime.splitText(firstTitleEl, {
            words: { wrap: 'clip' },
          });

          trackAnimation(
            anime.animate(words, {
              y: [{ to: ['100%', '0%'] }, { to: '-100%', delay: 2600, ease: 'in(3)' }],
              duration: 750,
              ease: 'out(3)',
              delay: anime.stagger(400),
              loop: false,
              fontSize: titleSize,
            })
          );
        }

        trackTimeout(() => {
          $firstTitle.addClass('hidden');
          $secondTitle.removeClass('hide');

          const secondTitleEl = $secondTitle[0];
          if (secondTitleEl && typeof anime.splitText === 'function') {
            const { chars } = anime.splitText(secondTitleEl, {
              chars: { wrap: 'clip' },
            });

            trackAnimation(
              anime.animate(chars, {
                y: [{ to: ['100%', '0%'] }, { to: '-100%', delay: 4200, ease: 'in(3)' }],
                duration: 750,
                ease: 'out(3)',
                delay: anime.stagger(120),
                loop: false,
                fontSize: subtitleSize,
                color: 'darkred',
              })
            );
          }
        }, CONFIG.INTRO_SECOND_TITLE_MS);

        trackTimeout(() => {
          $jumpInBtn.hide().removeClass('hide').slideDown('slow');
        }, CONFIG.INTRO_BUTTON_REVEAL_MS);
      },

      stop() {
        active = false;

        timers.forEach((handle) => window.clearTimeout(handle));
        timers = [];

        animations.forEach((anim) => {
          if (anim && typeof anim.cancel === 'function') {
            anim.cancel();
          } else if (anim && typeof anim.pause === 'function') {
            anim.pause();
          }
        });
        animations = [];
      },
    };
  })();

  /* =========================================================
     JQUERY SPA VIEW & EVENT CONTROLLER
  ========================================================= */
  const App = (() => {
    const $dom = {};
    let lastScoreHistory = [];
    let homeNoticeTimer = null;

    function cachePersistentDom() {
      $dom.$app = $('#app');
      $dom.$footer = $('#footer');
      $dom.$subjectModal = $('#subjectModal');
      $dom.$scoreModal = $('#scoreModal');
      $dom.$quizEndMessage = $('#quizEndMessage');
      $dom.$trendIndicator = $('#trendIndicator');
      $dom.$chartView = $('#chartView');
      $dom.$progressChart = $('#progressChart');
      $dom.$chartSummary = $('#chartSummary');
    }

    function getModal($modalEl) {
      return bootstrap.Modal.getOrCreateInstance($modalEl[0]);
    }

    function populateSubjectSelect($select, selectedValue = '') {
      const subjects = data ? data.subjects : [];
      const $options = subjects.map((subject) =>
        $('<option>', {
          value: subject.id,
          text: subject.label,
        })
      );

      $select.find('option:not([value=""])').remove();
      $select.append($options);

      if (selectedValue && data && data.getSubject(selectedValue)) {
        $select.val(selectedValue);
      }
    }

    function clearHomeNoticeTimer() {
      if (homeNoticeTimer !== null) {
        window.clearTimeout(homeNoticeTimer);
        homeNoticeTimer = null;
      }
    }

    /* ----- View Hydrators ----- */
    const views = {
      intro($view) {
        IntroController.start($view);
      },

      home($view, options = {}) {
        const $nameInput = $view.find('#name');
        const $category = $view.find('#category');
        const $notice = $view.find('#homeNotice');

        populateSubjectSelect($category, options.selectedSubject);

        const savedName = Storage.getSavedUserName();
        if (savedName) {
          $nameInput.val(savedName);
        }

        if (options.notice) {
          $notice.stop(true, true).text(options.notice).removeClass('hide').hide().fadeIn(250);
          homeNoticeTimer = window.setTimeout(() => {
            $notice.fadeOut(400, () => $notice.addClass('hide').text(''));
            homeNoticeTimer = null;
          }, CONFIG.HOME_NOTICE_DURATION_MS);
        }
      },

      'add-question'($view, options = {}) {
        const $category = $view.find('#addQtnCategory');
        populateSubjectSelect($category, options.selectedSubject);
        $category.trigger('focus');
      },

      quiz() {
        renderQuestion();
      },
    };

    /* ----- SPA Router / View Switcher ----- */
    function navigate(viewName, options = {}) {
      Timer.stop();
      IntroController.stop();
      clearHomeNoticeTimer();

      const templateEl = $(`#tpl-${viewName}`)[0];
      if (!templateEl) return;

      const $fragment = $(templateEl.content.cloneNode(true));
      $dom.$app.empty().append($fragment).attr('data-current-view', viewName);

      // Show sticky footer on every screen except the dramatic intro
      $dom.$footer.toggleClass('hide', viewName === 'intro');

      if (typeof views[viewName] === 'function') {
        views[viewName]($dom.$app, options);
      }

      $(document).trigger('superquiz:viewchange', [{ view: viewName }]);
    }

    /* ----- Quiz Screen Rendering ----- */
    function updateTimerDisplay(secondsLeft) {
      const $timer = $dom.$app.find('#scoreTimer');
      $timer
        .text(`Time: ${secondsLeft}s`)
        .toggleClass('is-warning', secondsLeft <= 5 && secondsLeft > 3)
        .toggleClass('is-danger', secondsLeft <= 3);
    }

    function showQuizFeedback(text, statusClass) {
      $dom.$app
        .find('#message')
        .stop(true, true)
        .removeClass('correct wrong timeout')
        .addClass(statusClass)
        .text(text)
        .hide()
        .fadeIn(200);
    }

    function lockAnswerButtons($selectedBtn, correctAnswer, isCorrect) {
      const $buttons = $dom.$app.find('#answers .answer-btn');
      $buttons.prop('disabled', true);

      $buttons.each(function () {
        const $btn = $(this);
        if ($btn.data('answer') === correctAnswer) {
          $btn.addClass('is-correct');
        }
      });

      if ($selectedBtn && !isCorrect) {
        $selectedBtn.addClass('is-wrong');
      }

      $dom.$app.find('#nextBtn').prop('disabled', false);
    }

    function renderQuestion() {
      const state = QuizEngine.getState();
      const q = QuizEngine.currentQuestion();
      if (!q) {
        finishQuiz();
        return;
      }

      $dom.$app.find('#qtnCntr').text(`Question ${state.currentIndex + 1} of ${state.total}`);
      $dom.$app.find('#score').text(state.score);
      $dom.$app.find('#qtnScreen').text(Utils.normalizeText(q.question));

      $dom.$app
        .find('#message')
        .stop(true, true)
        .removeClass('correct wrong timeout')
        .text('')
        .hide();

      const $answers = $dom.$app.find('#answers');
      const $answerButtons = Utils.shuffle(q.answers).map((answerText) =>
        $('<button>', {
          type: 'button',
          class: 'answer-btn m-2',
          text: `~ ${Utils.normalizeText(answerText)} ~`,
        }).data('answer', answerText)
      );

      $answers.empty().append($answerButtons);

      $dom.$app
        .find('#nextBtn')
        .prop('disabled', true)
        .text(QuizEngine.isLastQuestion() ? 'finish' : 'next');

      Timer.start(Utils.getTimeLimit(state.currentIndex), updateTimerDisplay, handleTimeout);
    }

    function handleAnswerClick($btn) {
      const result = QuizEngine.submitAnswer($btn.data('answer'));
      if (!result) return;

      Timer.stop();
      $dom.$app.find('#score').text(result.score);
      lockAnswerButtons($btn, result.correctAnswer, result.isCorrect);

      if (result.isCorrect) {
        showQuizFeedback('Correct! 🎉', 'correct');
      } else {
        showQuizFeedback(
          `Incorrect 😢 Correct answer: ${Utils.normalizeText(result.correctAnswer)}`,
          'wrong'
        );
      }
    }

    function handleTimeout() {
      const result = QuizEngine.handleTimeout();
      if (!result) return;

      lockAnswerButtons(null, result.correctAnswer, false);
      showQuizFeedback(
        `⏱️ Time's up! Correct answer: ${Utils.normalizeText(result.correctAnswer)}`,
        'timeout'
      );
    }

    function finishQuiz() {
      Timer.stop();
      const { activeSubject, userName, score, total } = QuizEngine.getState();
      const history = Storage.recordScore(activeSubject, userName, score, total);
      const subjectInfo = data ? data.getSubject(activeSubject) : null;
      const subjectLabel = subjectInfo ? subjectInfo.label : activeSubject;

      QuizEngine.reset();
      navigate('home', { selectedSubject: activeSubject });
      renderScoreModal(history, userName, subjectLabel);
    }

    /* ----- Score Modal & Progress Chart ----- */
    function renderScoreMessage(comparison, userName, subjectLabel) {
      const $msg = $dom.$quizEndMessage;
      $msg
        .stop(true, true)
        .removeClass('d-none alert-info alert-success alert-danger alert-warning')
        .addClass(comparison.alertClass)
        .empty();

      if (comparison.status === 'first') {
        $msg.append(
          document.createTextNode(`🎯 ${userName}, your ${subjectLabel} score was: `),
          $('<strong>', { class: 'text-info', text: `${comparison.percent}%` })
        );
      } else if (comparison.status === 'improved') {
        $msg.append(
          document.createTextNode(`🚀 Great improvement, ${userName}! (${subjectLabel})`),
          $('<br>'),
          document.createTextNode(`${comparison.prevPercent}% → `),
          $('<strong>', { class: 'text-success', text: `${comparison.percent}%` })
        );
      } else if (comparison.status === 'dropped') {
        $msg.append(
          document.createTextNode(`😢 Score dropped, ${userName} (${subjectLabel})`),
          $('<br>'),
          document.createTextNode(`${comparison.prevPercent}% → `),
          $('<strong>', { class: 'text-danger', text: `${comparison.percent}%` })
        );
      } else {
        $msg.append(
          document.createTextNode(`⚠️ Score stayed the same, ${userName} (${subjectLabel})`),
          $('<br>'),
          $('<strong>', { class: 'text-warning', text: `${comparison.prevPercent}%` }),
          document.createTextNode(' → '),
          $('<strong>', { class: 'text-warning', text: `${comparison.percent}%` })
        );
      }
    }

    function renderChart(history) {
      $dom.$progressChart.empty();
      $dom.$trendIndicator.text(Utils.computeTrend(history));

      if (!history.length) {
        $dom.$progressChart.append(
          $('<div>', {
            class: 'progress-chart-empty',
            text: 'No attempts recorded in this timeframe yet.',
          })
        );
        $dom.$chartSummary.text('0 attempts');
        return;
      }

      const $goalLine = $('<div>', { class: 'goal-line' }).css(
        'top',
        `${100 - CONFIG.GOAL_PERCENT}%`
      );
      $dom.$progressChart.append($goalLine);

      const $bars = history.map((entry, idx) => {
        const percent = Utils.toPercent(entry.score, entry.total);
        const color = percent >= CONFIG.GOAL_PERCENT ? '#198754' : percent >= 50 ? '#ffc107' : '#dc3545';

        return $('<div>', {
          class: 'progress-bar',
          title: `Attempt ${idx + 1}: ${entry.score}/${entry.total} (${percent}%)`,
        }).css({
          height: `${percent}%`,
          background: color,
        });
      });

      $dom.$progressChart.append($bars);
      $dom.$chartSummary.text(`${history.length} attempt${history.length === 1 ? '' : 's'}`);
    }

    function renderScoreModal(history, userName, subjectLabel) {
      lastScoreHistory = history;
      const comparison = Utils.getScoreComparison(history);

      renderScoreMessage(comparison, userName, subjectLabel);
      $dom.$chartView.val('lifetime');
      renderChart(history);

      getModal($dom.$scoreModal).show();
    }

    /* ----- Add Question Form Handlers ----- */
    function showAddQuestionError(message) {
      $dom.$app
        .find('#addQtnFeedback')
        .stop(true, true)
        .text(message)
        .removeClass('hide')
        .hide()
        .fadeIn(200);
    }

    function syncCorrectAnswerLabels($view) {
      const $select = $view.find('#correctAnswer');
      $view.find('.answer-choice-input').each(function () {
        const $input = $(this);
        const idx = $input.data('choice-index');
        const val = $.trim($input.val());
        const label = val ? `Answer #${idx + 1}: ${val}` : `Possible Answer #${idx + 1}`;
        $select.find(`option[value="${idx}"]`).text(label);
      });
    }

    function handleAddQuestionSubmit($form) {
      const subjectId = $form.find('#addQtnCategory').val();
      if (!subjectId) {
        getModal($dom.$subjectModal).show();
        return;
      }

      const questionText = $.trim($form.find('#newQ').val());
      const answers = [
        $.trim($form.find('#posibleAnsOne').val()),
        $.trim($form.find('#posibleAnsTwo').val()),
        $.trim($form.find('#posibleAnsThree').val()),
        $.trim($form.find('#posibleAnsFour').val()),
      ];
      const correctIdxRaw = $form.find('#correctAnswer').val();

      if (!questionText || answers.some((ans) => !ans) || correctIdxRaw === '') {
        showAddQuestionError('Please fill out the question, all four answers, and select the correct answer.');
        return;
      }

      const uniqueAnswers = new Set(answers.map((ans) => ans.toLowerCase()));
      if (uniqueAnswers.size < answers.length) {
        showAddQuestionError('Please make sure all four answer choices are distinct.');
        return;
      }

      const correctIndex = Number(correctIdxRaw);
      const correctAnswer = answers[correctIndex];
      if (!correctAnswer) {
        showAddQuestionError('Please select a valid correct answer.');
        return;
      }

      const QuestionCtor = data ? data.Question : null;
      const newQuestion = QuestionCtor
        ? new QuestionCtor(questionText, answers, correctAnswer)
        : { question: questionText, answers, correctAnswer };

      const saved = Storage.saveUserQuestion(subjectId, newQuestion);
      if (!saved) {
        showAddQuestionError('Unable to save question to browser storage.');
        return;
      }

      const subjectInfo = data ? data.getSubject(subjectId) : null;
      const subjectLabel = subjectInfo ? subjectInfo.label : subjectId;

      $form[0].reset();
      navigate('home', {
        selectedSubject: subjectId,
        notice: `Question added to ${subjectLabel}!`,
      });
    }

    /* ----- Delegated Event Binding (Bound Once) ----- */
    function bindEvents() {
      $dom.$app.on('click.superquiz', '#jumpInBtn', () => {
        navigate('home');
      });

      $dom.$app.on('submit.superquiz', '#startQuizForm', (event) => {
        event.preventDefault();
        const $form = $(event.currentTarget);
        const subjectId = $form.find('#category').val();
        const enteredName = $.trim($form.find('#name').val());

        if (!subjectId) {
          getModal($dom.$subjectModal).show();
          return;
        }

        if (enteredName) {
          Storage.saveUserName(enteredName);
        }

        const userName = enteredName || Storage.getSavedUserName() || CONFIG.DEFAULT_USER;
        if (QuizEngine.start(subjectId, userName)) {
          navigate('quiz');
        }
      });

      $dom.$app.on('click.superquiz', '#addQnA', () => {
        const enteredName = $.trim($dom.$app.find('#name').val());
        const selectedSubject = $dom.$app.find('#category').val();
        if (enteredName) {
          Storage.saveUserName(enteredName);
        }
        navigate('add-question', { selectedSubject });
      });

      $dom.$app.on('click.superquiz', '#cancelAddQtn', () => {
        const selectedSubject = $dom.$app.find('#addQtnCategory').val();
        navigate('home', { selectedSubject });
      });

      $dom.$app.on('input.superquiz', '.answer-choice-input', () => {
        syncCorrectAnswerLabels($dom.$app);
      });

      $dom.$app.on('submit.superquiz', '#addQtnForm', (event) => {
        event.preventDefault();
        handleAddQuestionSubmit($(event.currentTarget));
      });

      $dom.$app.on('click.superquiz', '#answers .answer-btn', (event) => {
        handleAnswerClick($(event.currentTarget));
      });

      $dom.$app.on('click.superquiz', '#nextBtn', () => {
        Timer.stop();
        if (QuizEngine.advance()) {
          renderQuestion();
        } else {
          finishQuiz();
        }
      });

      $dom.$app.on('click.superquiz', '#restart', () => {
        Timer.stop();
        const { activeSubject } = QuizEngine.getState();
        QuizEngine.reset();
        navigate('home', { selectedSubject: activeSubject });
      });

      $dom.$scoreModal.on('change.superquiz', '#chartView', (event) => {
        const view = $(event.currentTarget).val();
        const filtered = view === 'weekly' ? Utils.filterWeekly(lastScoreHistory) : lastScoreHistory;
        renderChart(filtered);
      });

      // Avoid Bootstrap 5.2 aria-hidden focus warning when dismissing a modal via a focused button
      $dom.$subjectModal.add($dom.$scoreModal).on('hide.bs.modal.superquiz', (event) => {
        const active = document.activeElement;
        if (active && event.currentTarget.contains(active) && typeof active.blur === 'function') {
          active.blur();
        }
      });
    }

    return {
      init() {
        cachePersistentDom();
        bindEvents();
        navigate('intro');
      },
    };
  })();

  $(() => {
    App.init();
  });
})(jQuery, window.anime, window.bootstrap, window.SuperQuizData);
