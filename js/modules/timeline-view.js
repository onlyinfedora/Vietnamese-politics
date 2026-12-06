/* ==========================================================================
   Module: Đại Lộ Tư Tưởng và Thinker Dossiers (Historical Timeline)
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let activePeriod = 'all';

  function openThinkerModal(thinker) {
    const modal = document.getElementById('genericModal');
    const body = document.getElementById('genericModalBody');
    if (!modal || !body) return;

    body.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="tag tag-gold">${thinker.era} • ${thinker.region}</span>
          <h2 style="margin:0.4rem 0 0.2rem;font-size:1.65rem;">${thinker.name}</h2>
          <div style="font-size:0.86rem;color:var(--crimson-700);font-weight:600;">${thinker.role}</div>
        </div>
        <button class="icon-btn" id="closeGenericModal" aria-label="Đóng">✕</button>
      </div>

      <div class="thinker-detail-layout" style="display:grid;grid-template-columns:190px 1fr;gap:1.25rem;align-items:start;margin-bottom:1.25rem;">
        <figure style="margin:0;">
          <img src="${thinker.image}" alt="${thinker.imageAlt || 'Minh họa ' + thinker.name}" style="width:100%;border-radius:14px;border:1px solid var(--border-subtle);object-fit:cover;aspect-ratio:1/1;">
          ${thinker.imageAlt ? '' : '<figcaption style="font-size:0.7rem;color:var(--ink-muted);">Ảnh minh họa</figcaption>'}
        </figure>
        <div>
          <div class="callout callout-quote" style="margin:0 0 0.9rem;padding:0.95rem 1.1rem;font-size:1rem;">
            “${thinker.quote}”
            <div style="font-family:var(--font-sans);font-style:normal;font-size:0.78rem;color:var(--ink-muted);margin-top:0.35rem;">— ${thinker.quoteAuthor}</div>
          </div>
          <p style="font-size:0.9rem;margin:0;">${thinker.bio}</p>
        </div>
      </div>

      <h4 style="margin:0 0 0.5rem;color:var(--crimson-700);">Đóng góp</h4>
      <ul style="padding-left:1.25rem;margin-bottom:1rem;font-size:0.9rem;">
        ${thinker.contributions.map((c) => `<li style="margin-bottom:0.4rem;">${c}</li>`).join('')}
      </ul>

      <div style="margin-bottom:1rem;">
        <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);margin-bottom:0.4rem;">Tác phẩm tiêu biểu</div>
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
          ${thinker.works.map((w) => `<span class="tag tag-gold">${w}</span>`).join('')}
        </div>
      </div>

      <div class="callout callout-statesman" style="margin:0;">
        <div class="callout-label">Gợi ý đọc</div>
        <p style="margin:0;font-size:0.89rem;">${thinker.lessonForGrade10}</p>
      </div>
    `;

    modal.classList.add('open');
    body.querySelector('#closeGenericModal').addEventListener('click', () => modal.classList.remove('open'));
  }

  function render(container) {
    const thinkers = window.TrietHoc.Data.THINKERS;
    const periods = ['all', 'Cổ đại', 'Khai sáng', 'Cổ điển Đức', 'Mác - Lênin', 'Việt Nam'];
    const filtered = activePeriod === 'all' ? thinkers : thinkers.filter((t) => t.period === activePeriod);

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Các nhà tư tưởng</h1>
          <p class="section-desc">Chọn một nhân vật để đọc tiểu sử, tìm hiểu đóng góp và xem các tác phẩm tiêu biểu.</p>
        </div>
      </div>

      <div class="tabs">
        ${periods.map((p) => `
          <button class="tab-btn ${activePeriod === p ? 'active' : ''}" data-period="${p}">${p === 'all' ? 'Tất cả' : p}</button>
        `).join('')}
      </div>

      <div class="grid-3">
        ${filtered.map((t) => `
          <article class="card card-interactive thinker-card" data-thinker-id="${t.id}">
            <div class="thinker-portrait-wrap">
              <img src="${t.image}" alt="${t.imageAlt || 'Minh họa ' + t.name}" loading="lazy">
              <span class="thinker-era-pill">${t.era}</span>
            </div>
            <div class="thinker-card-body">
              <span class="tag tag-crimson" style="width:fit-content;margin-bottom:0.45rem;">${t.period}</span>
              <h3 style="margin:0 0 0.35rem;font-size:1.22rem;">${t.name}</h3>
              <p style="font-size:0.84rem;color:var(--ink-secondary);margin-bottom:0.85rem;flex:1;">${t.role}</p>
              <div style="font-family:var(--font-display);font-style:italic;font-size:0.86rem;color:var(--ink-muted);padding-top:0.65rem;border-top:1px solid var(--border-subtle);">
                “${t.quote.slice(0, 78)}${t.quote.length > 78 ? '...' : ''}”
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-period]').forEach((b) => {
      b.addEventListener('click', () => {
        activePeriod = b.getAttribute('data-period');
        render(container);
      });
    });

    container.querySelectorAll('[data-thinker-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const t = thinkers.find((x) => x.id === card.getAttribute('data-thinker-id'));
        if (t) openThinkerModal(t);
      });
    });
  }

  window.TrietHoc.Views.Timeline = { render, openThinkerModal };
})();
