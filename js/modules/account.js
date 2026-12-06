/* Đăng nhập bằng email và lưu riêng ghi chú của từng tài khoản. */
window.TrietHoc = window.TrietHoc || {};

(function () {
  const SDK = 'https://www.gstatic.com/firebasejs/12.10.0';
  const config = {
    apiKey: 'AIzaSyD8JB9YSvq5GNfcSXKJgifT5aKk2WsElYU',
    authDomain: 'chinhtri-triethoc.firebaseapp.com',
    projectId: 'chinhtri-triethoc',
    appId: '1:705705509160:web:947599dd244b391413101d',
    databaseURL: 'https://chinhtri-triethoc-default-rtdb.asia-southeast1.firebasedatabase.app'
  };
  const store = window.TrietHoc.Store;
  let authApi;
  let auth;
  let availability = 'loading';
  let notesSession;
  let onNotesChange;

  function isCurrent(session) {
    return !!session && session === notesSession && session.uid === auth.currentUser?.uid;
  }

  async function flushNotes(session) {
    clearTimeout(session.timer);
    if (!isCurrent(session) || !session.notesRef || session.writing) return;
    const entries = Object.entries(store.state.pendingNotes);
    if (!entries.length) return;

    const { api, notesRef } = session;
    session.writing = true;
    session.writeError = false;
    onNotesChange();
    let saved = false;
    try {
      const updates = {};
      for (const [id, text] of entries) updates[id] = text || null;
      await api.update(notesRef, updates);
      if (!isCurrent(session)) return;
      store.confirmNotes(entries);
      saved = true;
    } catch (error) {
      if (!isCurrent(session)) return;
      session.writeError = true;
      console.warn('Không đồng bộ được ghi chú.', error.code);
    } finally {
      session.writing = false;
      if (isCurrent(session)) {
        onNotesChange();
        if (saved && Object.keys(store.state.pendingNotes).length) scheduleNotes();
      }
    }
  }

  function scheduleNotes() {
    const session = notesSession;
    if (!isCurrent(session)) return;
    clearTimeout(session.timer);
    session.timer = setTimeout(() => flushNotes(session), 450);
  }

  async function watchNotes(app, session) {
    try {
      const api = await import(`${SDK}/firebase-database.js`);
      if (!isCurrent(session)) return;
      const db = api.getDatabase(app);
      const notesRef = api.ref(db, 'learners/' + session.uid + '/notes');
      Object.assign(session, { api, db, notesRef });
      session.stop = api.onValue(notesRef, (snapshot) => {
        if (!isCurrent(session)) return;
        session.readError = false;
        session.loaded = true;
        store.receiveNotes(snapshot.val() || {});
        onNotesChange();
      }, (error) => {
        if (!isCurrent(session)) return;
        session.readError = true;
        onNotesChange();
        console.warn('Không đọc được ghi chú trong tài khoản.', error.code);
      });
      session.stopConnection = api.onValue(api.ref(db, '.info/connected'), (snapshot) => {
        if (!isCurrent(session)) return;
        session.connected = snapshot.val() === true;
        if (session.connected) flushNotes(session);
        onNotesChange();
      });
      flushNotes(session);
    } catch (error) {
      if (!isCurrent(session)) return;
      session.readError = true;
      onNotesChange();
      console.warn('Không mở được dịch vụ ghi chú.', error.code);
    }
  }

  async function init(updateSession, updateNotes) {
    onNotesChange = updateNotes;
    if (location.protocol === 'file:') {
      availability = 'file';
      updateSession(false);
      return;
    }
    try {
      const [{ initializeApp }, api] = await Promise.all([
        import(`${SDK}/firebase-app.js`),
        import(`${SDK}/firebase-auth.js`)
      ]);
      const app = initializeApp(config);
      authApi = api;
      auth = api.getAuth(app);
      api.onAuthStateChanged(auth, (user) => {
        const uid = user?.uid || null;
        availability = 'ready';
        if (notesSession) {
          clearTimeout(notesSession.timer);
          notesSession.stop?.();
          notesSession.stopConnection?.();
        }
        notesSession = uid ? { uid, connected: false } : null;
        updateSession(store.useAccount(uid));
        if (notesSession) watchNotes(app, notesSession);
      });
    } catch (error) {
      availability = 'unavailable';
      updateSession(false);
      console.warn('Không mở được dịch vụ đăng nhập.', error.code);
    }
  }

  function noteStatus(id) {
    if (!notesSession) return 'Tự lưu trên trình duyệt này.';
    if (notesSession.readError || notesSession.writeError) return 'Chưa đồng bộ được với tài khoản.';
    if (Object.hasOwn(store.state.pendingNotes, id)) return 'Đang đồng bộ ghi chú.';
    return notesSession.connected && notesSession.loaded ? 'Đã đồng bộ với tài khoản.' : 'Đang kết nối để đồng bộ.';
  }

  window.TrietHoc.Account = {
    init,
    get availability() { return availability; },
    get user() { return auth?.currentUser || null; },
    signIn(email, password) { return authApi.signInWithEmailAndPassword(auth, email, password); },
    register(email, password) { return authApi.createUserWithEmailAndPassword(auth, email, password); },
    resetPassword(email) { return authApi.sendPasswordResetEmail(auth, email); },
    signOut() { return authApi.signOut(auth); },
    scheduleNotes,
    noteStatus
  };
})();
