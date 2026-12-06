/* ==========================================================================
   Dữ liệu học tập lưu trên trình duyệt
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};

(function () {
  const STORAGE_KEY = 'triethoc_academy_state_v1';

  const DEFAULT_NAME = 'Tân Binh';

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function defaultState() {
    return {
      profile: { displayName: DEFAULT_NAME, goal: '' },
      theme: 'light',
      universityMode: true,
      progress: {
        xp: 0,
        streak: 1,
        lastActiveDate: getTodayKey(),
        lastLessonId: 'L01',
        completedLessons: {},
        masteredFlashcards: {},
        completedDilemmas: {}
      },
      notes: {},
      pendingNotes: {},
      quizHistory: [],
      journal: [],
      agoraPosts: []
    };
  }

  const Store = {
    state: defaultState(),
    subscribers: [],
    accountId: null,

    init() {
      this._loadLocal();
    },

    useAccount(uid) {
      if (uid === this.accountId) return false;
      this.accountId = uid;
      this._loadLocal();
      return true;
    },

    _storageKey() {
      return this.accountId ? STORAGE_KEY + ':' + this.accountId : STORAGE_KEY;
    },

    _loadLocal() {
      const state = defaultState();
      try {
        const saved = JSON.parse(localStorage.getItem(this._storageKey()));
        if (saved) {
          const profile = saved.profile;
          const oldName = profile?.grade && profile.displayName === 'Học sinh Lớp 10';
          const oldGoal = profile?.grade && profile.goal === 'Chinh phục A+ Triết học Đại học & rèn bản lĩnh chính khách';
          state.profile.displayName = oldName ? DEFAULT_NAME : profile?.displayName?.trim() || DEFAULT_NAME;
          state.profile.goal = oldGoal ? '' : profile?.goal || '';
          state.theme = saved.theme === 'dark' ? 'dark' : 'light';
          state.universityMode = saved.universityMode ?? state.universityMode;
          Object.assign(state.progress, saved.progress);
          state.notes = saved.notes || {};
          if (this.accountId) state.pendingNotes = saved.pendingNotes || {};
          state.quizHistory = saved.quizHistory || [];
          state.journal = (saved.journal || []).filter((entry) => entry.id !== 'welcome-entry');
          state.agoraPosts = (saved.agoraPosts || []).filter((post) => post.id !== 'seed-1' && post.id !== 'seed-2');
        }
      } catch (error) {
        console.warn('Không đọc được dữ liệu học tập trên trình duyệt.', error);
      }
      this.state = state;
      this._updateStreak();
      this.applyTheme();
      this._saveLocal();
    },

    _updateStreak() {
      const today = getTodayKey();
      const last = this.state.progress.lastActiveDate;
      if (!last) {
        this.state.progress.streak = 1;
      } else if (last !== today) {
        const diffDays = Math.round((new Date(today) - new Date(last)) / 86400000);
        this.state.progress.streak = diffDays === 1 ? (this.state.progress.streak || 0) + 1 : 1;
      }
      this.state.progress.lastActiveDate = today;
    },

    subscribe(fn) {
      this.subscribers.push(fn);
    },

    notify() {
      this.subscribers.forEach((fn) => {
        try { fn(this.state); } catch (e) { console.error(e); }
      });
    },

    _saveLocal() {
      try {
        localStorage.setItem(this._storageKey(), JSON.stringify(this.state));
        return true;
      } catch {
        return false;
      }
    },

    receiveNotes(notes) {
      for (const [id, text] of Object.entries(this.state.pendingNotes)) {
        if (text) notes[id] = text;
        else delete notes[id];
      }
      this.state.notes = notes;
      this._saveLocal();
    },

    confirmNotes(entries) {
      for (const [id, text] of entries) {
        if (this.state.pendingNotes[id] === text) delete this.state.pendingNotes[id];
      }
      this._saveLocal();
    },

    addXp(amount) {
      this.state.progress.xp = (this.state.progress.xp || 0) + amount;
      this._saveLocal();
      this.notify();
    },

    toggleLessonComplete(lessonId, xpReward) {
      const done = !!this.state.progress.completedLessons[lessonId];
      if (!done) {
        this.state.progress.completedLessons[lessonId] = true;
        this.state.progress.xp = (this.state.progress.xp || 0) + (xpReward || 120);
        window.TrietHoc.Toast('Đã hoàn thành bài học, cộng ' + (xpReward || 120) + ' điểm.');
      } else {
        delete this.state.progress.completedLessons[lessonId];
      }
      this._saveLocal();
      this.notify();
    },

    setLastLesson(lessonId) {
      this.state.progress.lastLessonId = lessonId;
      this._saveLocal();
    },

    saveNote(lessonId, text) {
      if (text) this.state.notes[lessonId] = text;
      else delete this.state.notes[lessonId];
      if (this.accountId) this.state.pendingNotes[lessonId] = text;
      return this._saveLocal();
    },

    toggleFlashcardMastered(cardId) {
      if (this.state.progress.masteredFlashcards[cardId]) {
        delete this.state.progress.masteredFlashcards[cardId];
      } else {
        this.state.progress.masteredFlashcards[cardId] = true;
        this.state.progress.xp = (this.state.progress.xp || 0) + 15;
      }
      this._saveLocal();
      this.notify();
    },

    saveDilemmaChoice(dilemmaId, choiceId) {
      const firstTime = !this.state.progress.completedDilemmas[dilemmaId];
      this.state.progress.completedDilemmas[dilemmaId] = choiceId;
      if (firstTime) {
        this.state.progress.xp = (this.state.progress.xp || 0) + 60;
        window.TrietHoc.Toast('Đã lưu lựa chọn, cộng 60 điểm.');
      }
      this._saveLocal();
      this.notify();
    },

    recordQuizAttempt(score, total, mode) {
      const attempt = { score, total, mode, timestamp: Date.now() };
      this.state.quizHistory.unshift(attempt);
      if (this.state.quizHistory.length > 30) this.state.quizHistory.pop();
      const gained = score * 20;
      this.state.progress.xp = (this.state.progress.xp || 0) + gained;
      this._saveLocal();
      this.notify();
      return gained;
    },

    addJournalEntry(title, tag, content) {
      const entry = {
        id: 'j_' + Date.now(),
        title: title.trim(),
        tag: tag || 'Suy ngẫm triết học',
        content: content.trim(),
        createdAt: Date.now()
      };
      this.state.journal.unshift(entry);
      this.state.progress.xp = (this.state.progress.xp || 0) + 35;
      this._saveLocal();
      this.notify();
    },

    addAgoraPost(topic, thesis, antithesis, synthesis) {
      this.state.agoraPosts.unshift({
        id: 'local_' + Date.now(),
        topic: topic.trim(),
        thesis: thesis.trim(),
        antithesis: antithesis.trim(),
        synthesis: synthesis.trim(),
        createdAt: Date.now()
      });
      this.state.progress.xp = (this.state.progress.xp || 0) + 50;
      this._saveLocal();
      this.notify();
    },

    updateProfile(displayName, goal) {
      this.state.profile.displayName = displayName.trim().slice(0, 60) || DEFAULT_NAME;
      this.state.profile.goal = goal.trim().slice(0, 200);
      const saved = this._saveLocal();
      this.notify();
      return saved;
    },

    toggleTheme() {
      this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme();
      this._saveLocal();
      this.notify();
    },

    applyTheme() {
      document.documentElement.setAttribute('data-theme', this.state.theme === 'dark' ? 'dark' : 'light');
    },

    toggleUniversityMode(val) {
      this.state.universityMode = !!val;
      this._saveLocal();
      this.notify();
    }
  };

  window.TrietHoc.Store = Store;
})();
