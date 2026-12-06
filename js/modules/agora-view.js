window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let subTab = 'agora';
  const store = window.TrietHoc.Store;

  function esc(value) {
    return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatDate(timestamp) {
    return timestamp ? new Date(timestamp).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
  }

  function render(container) {
    const state = store.state;
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Nhật ký và lập luận</h1>
          <p class="section-desc">Viết suy nghĩ, đặt câu hỏi và thử nhìn một vấn đề từ nhiều phía. Nội dung ở đây chỉ lưu trên trình duyệt này, không phải diễn đàn công khai.</p>
        </div>
      </div>
      <div class="segmented-nav" style="max-width:560px;">
        <button class="seg-btn ${subTab === 'agora' ? 'active' : ''}" type="button" data-agtab="agora">Lập luận cá nhân</button>
        <button class="seg-btn ${subTab === 'journal' ? 'active' : ''}" type="button" data-agtab="journal">Nhật ký</button>
      </div>
      ${subTab === 'agora' ? `
        <div class="grid-2">
          <div class="card">
            <h2 style="font-size:1.2rem;margin-top:0;">Viết một lập luận</h2>
            <form id="agoraForm">
              <div class="form-group"><label class="form-label" for="agTopic">Chủ đề</label><input class="form-input" id="agTopic" required maxlength="80" placeholder="Ví dụ: công nghệ và việc làm"></div>
              <div class="form-group"><label class="form-label" for="agThesis">Quan điểm ban đầu</label><textarea class="form-textarea" id="agThesis" required maxlength="2000"></textarea></div>
              <div class="form-group"><label class="form-label" for="agAntithesis">Góc nhìn khác</label><textarea class="form-textarea" id="agAntithesis" maxlength="2000"></textarea></div>
              <div class="form-group"><label class="form-label" for="agSynthesis">Kết luận</label><textarea class="form-textarea" id="agSynthesis" maxlength="2000"></textarea></div>
              <button class="btn btn-primary" type="submit">Lưu lập luận</button>
            </form>
          </div>
          <div>${state.agoraPosts.length ? state.agoraPosts.map((post) => `
            <article class="agora-post">
              <span class="tag tag-crimson">${esc(post.topic)}</span>
              <p style="font-size:0.75rem;color:var(--ink-muted);margin:0.45rem 0;">${formatDate(post.createdAt)}</p>
              <p><strong>Quan điểm ban đầu:</strong> ${esc(post.thesis)}</p>
              ${post.antithesis ? `<p><strong>Góc nhìn khác:</strong> ${esc(post.antithesis)}</p>` : ''}
              ${post.synthesis ? `<p><strong>Kết luận:</strong> ${esc(post.synthesis)}</p>` : ''}
            </article>`).join('') : '<p>Chưa có lập luận nào.</p>'}</div>
        </div>` : `
        <div class="grid-2">
          <div class="card">
            <h2 style="font-size:1.2rem;margin-top:0;">Viết nhật ký</h2>
            <form id="journalForm">
              <div class="form-group"><label class="form-label" for="jTitle">Tiêu đề</label><input class="form-input" id="jTitle" required maxlength="160"></div>
              <div class="form-group"><label class="form-label" for="jTag">Chủ đề</label><select class="form-select" id="jTag"><option>Suy ngẫm</option><option>Thời sự và chính sách</option><option>Bài viết</option><option>Đọc sách</option></select></div>
              <div class="form-group"><label class="form-label" for="jContent">Nội dung</label><textarea class="form-textarea" id="jContent" style="min-height:170px;" required maxlength="10000"></textarea></div>
              <button class="btn btn-primary" type="submit">Lưu nhật ký</button>
            </form>
          </div>
          <div>${state.journal.length ? state.journal.map((entry) => `
            <article class="agora-post">
              <span class="tag tag-gold">${esc(entry.tag)}</span>
              <p style="font-size:0.75rem;color:var(--ink-muted);margin:0.45rem 0;">${formatDate(entry.createdAt)}</p>
              <h3 style="font-size:1.1rem;">${esc(entry.title)}</h3>
              <p style="white-space:pre-line;">${esc(entry.content)}</p>
            </article>`).join('') : '<p>Chưa có trang nhật ký nào.</p>'}</div>
        </div>`}`;

    container.querySelectorAll('[data-agtab]').forEach((button) => button.addEventListener('click', () => {
      subTab = button.dataset.agtab;
      render(container);
    }));
    container.querySelector('#agoraForm')?.addEventListener('submit', (event) => {
      event.preventDefault();
      store.addAgoraPost(container.querySelector('#agTopic').value, container.querySelector('#agThesis').value, container.querySelector('#agAntithesis').value, container.querySelector('#agSynthesis').value);
      window.TrietHoc.Toast('Đã lưu lập luận trên trình duyệt này.');
      render(container);
    });
    container.querySelector('#journalForm')?.addEventListener('submit', (event) => {
      event.preventDefault();
      store.addJournalEntry(container.querySelector('#jTitle').value, container.querySelector('#jTag').value, container.querySelector('#jContent').value);
      window.TrietHoc.Toast('Đã lưu nhật ký trên trình duyệt này.');
      render(container);
    });
  }

  window.TrietHoc.Views.Agora = { render };
})();
