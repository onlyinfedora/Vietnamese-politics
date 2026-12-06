/* Chuyên mục về Đảng, pháp luật và phát triển kinh tế - xã hội. */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let activeOrgId = 'congress';
  let activeChapterId = 'c1';
  let activeLawRank = 1;
  let activeBreakthroughId = 'inst';

  function ic(name, size) {
    return window.TrietHoc.Icons ? window.TrietHoc.Icons.svg(name, size || 16) : '';
  }

  function source(url, label) {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  }

  function topicHeader(title, summary) {
    return `
      <section class="topic-hero" style="padding:clamp(1.15rem,4vw,2.35rem);">
        <div class="topic-hero-content">
          <h1 style="color:#FFFDF8;font-size:clamp(1.65rem,2.8vw,2.25rem);margin:0 0 0.55rem;">${title}</h1>
          <p style="color:rgba(255,253,248,0.88);margin:0;font-size:0.93rem;">${summary}</p>
        </div>
      </section>`;
  }

  function bindChoices(container, attribute, select, render) {
    container.querySelectorAll(`button[${attribute}]`).forEach((button) => {
      button.addEventListener('click', () => {
        const value = button.getAttribute(attribute);
        select(value);
        render(container);
        container.querySelector(`button[${attribute}="${value}"]`).focus({ preventScroll: true });
      });
    });
  }

  function renderParty(container) {
    const data = window.TrietHoc.Data.VN_PORTAL;
    const sources = data.sources;
    const org = data.partyOrg.find((o) => o.id === activeOrgId) || data.partyOrg[0];

    container.innerHTML = `
      ${topicHeader('Đảng Cộng sản Việt Nam và hệ thống chính trị', 'Tìm hiểu tổ chức của Đảng, vai trò được quy định trong Hiến pháp và các dấu mốc từ năm 1930 đến Đại hội XIV.')}

      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.38rem;">Một số cơ quan và tổ chức của Đảng</h2>
          </div>
          <span class="tag tag-gold">Chọn một mục để xem vai trò</span>
        </div>

        <div class="lab-grid" style="align-items:start;">
          <div style="display:flex;flex-direction:column;gap:0.55rem;">
            ${data.partyOrg.map((item) => `
              <button class="spiral-step-btn ${org.id === item.id ? 'active' : ''}" data-org-id="${item.id}" aria-pressed="${org.id === item.id}" style="margin:0;border-left:4px solid ${org.id === item.id ? 'var(--crimson-700)' : 'var(--gold-600)'};">
                <div style="font-size:0.78rem;color:var(--ink-secondary);">${item.level}</div>
                <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;margin-top:0.2rem;color:var(--ink-primary);">${item.name}</div>
              </button>
            `).join('')}
          </div>

          <div class="card" style="background:var(--bg-canvas);border-top:4px solid var(--crimson-700);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
              <span class="tag tag-crimson">${org.level}</span>
              ${org.cycle ? `<span class="tag tag-gold">${org.cycle}</span>` : ''}
            </div>
            <h3 style="margin:0.2rem 0 0.7rem;font-size:1.42rem;">${org.name}</h3>
            <p style="font-size:0.93rem;line-height:1.75;margin-bottom:0.6rem;">${org.role}</p>
            <p style="font-size:0.88rem;margin-bottom:0.8rem;">${org.note}</p>
            <p style="font-size:0.88rem;margin-bottom:1rem;">
              ${source(sources.charter, 'Điều lệ Đảng')}
              ${org.id === 'congress' ? ` và ${source(sources.congressXIV, 'Nghị quyết Đại hội XIV')}` : ''}
              ${org.id === 'inspection' ? ` và ${source(sources.antiCorruption, 'nhiệm vụ của Ban Chỉ đạo theo Quy định 205-QĐ/TW')}` : ''}
              ${org.id === 'grassroots' ? `; xem cách thi hành hiện hành tại ${source(sources.charterRules, 'Quy định 208-QĐ/TW')} và ${source(sources.charterGuide, 'Hướng dẫn 02-HD/TW')}` : ''}.
            </p>

            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" data-goto-law="true">${ic('scale', 14)} Xem Hiến pháp và pháp luật</button>
              <button class="btn btn-secondary btn-sm" data-goto-llct="true">${ic('layers', 14)} Học lý luận chính trị</button>
            </div>
          </div>
        </div>
      </div>

      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;">Nguyên tắc tổ chức và hoạt động</h2>
          </div>
        </div>
        <p>Những nội dung dưới đây được tóm tắt từ ${source(sources.charter, 'Điều lệ Đảng')} và ${source(sources.constitution, 'Điều 4 Hiến pháp')}.</p>
        <div class="grid-3">
          ${data.partyPrinciples.map((pr) => `
            <div class="card" style="background:var(--bg-canvas);border-top:3px solid var(--gold-600);">
              <h3 style="margin:0 0 0.45rem;font-size:1.12rem;">${pr.name}</h3>
              <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);line-height:1.65;">${pr.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="lab-stage">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;">Một số dấu mốc lịch sử</h2>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          ${data.partyMilestones.map((m) => `
            <div class="card" style="background:var(--bg-canvas);padding:1rem 1.2rem;">
              <span style="font-weight:800;color:var(--crimson-700);">${m.year}</span>
              <h3 style="font-size:1rem;margin:0.25rem 0;">${m.title}</h3>
              <p style="font-size:0.88rem;margin:0;">${m.detail} ${source(m.source, m.sourceLabel)}.</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindChoices(container, 'data-org-id', (id) => { activeOrgId = id; }, renderParty);
    container.querySelector('[data-goto-law]')?.addEventListener('click', () => window.TrietHoc.Router.go('vn-law'));
    container.querySelector('[data-goto-llct]')?.addEventListener('click', () => {
      window.TrietHoc.Views.Labs.setModule('llct');
      window.TrietHoc.Router.go('labs');
    });
  }

  function renderLaw(container) {
    const data = window.TrietHoc.Data.VN_PORTAL;
    const sources = data.sources;
    const ch = data.constitutionChapters.find((c) => c.id === activeChapterId) || data.constitutionChapters[0];
    const selectedLaw = data.lawHierarchy.find((l) => l.rank === activeLawRank) || data.lawHierarchy[0];

    container.innerHTML = `
      ${topicHeader('Hiến pháp và pháp luật Việt Nam', 'Đọc Hiến pháp năm 2013, đã được sửa đổi, bổ sung năm 2025, rồi tìm hiểu các loại văn bản quy phạm pháp luật và cách Quốc hội làm luật.')}

      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.38rem;">Một số chương của Hiến pháp</h2>
          </div>
          <button class="btn btn-secondary btn-sm" data-open-l10="true">${ic('book', 14)} Đọc bài về nhà nước pháp quyền</button>
        </div>
        <p>Đối chiếu ${source(sources.constitution, 'Hiến pháp năm 2013')} với ${source(sources.constitutionAmendment, 'Nghị quyết 203/2025/QH15 ngày 16/6/2025')}, sửa đổi Điều 9, Điều 10, khoản 1 Điều 84, Điều 110 và Điều 111.</p>

        <div class="codex-strip">
          ${data.constitutionChapters.map((c) => `
            <button class="codex-book-btn ${ch.id === c.id ? 'active' : ''}" data-ch-id="${c.id}" aria-pressed="${ch.id === c.id}">
              <div class="codex-roman">${c.code}</div>
              <div style="font-weight:700;font-size:0.85rem;margin-top:0.2rem;color:var(--ink-primary);line-height:1.35;">${c.title}</div>
            </button>
          `).join('')}
        </div>

        <div class="card" style="background:var(--bg-canvas);border-left:4px solid var(--crimson-700);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.45rem;">
            <span class="tag tag-crimson">${ch.code}</span>
            <span class="tag tag-gold">${ch.highlight}</span>
          </div>
          <h3 style="margin:0.2rem 0 0.55rem;font-size:1.32rem;">${ch.title}</h3>
          <p style="font-size:0.92rem;margin-bottom:0.9rem;">${ch.content}</p>
          <div style="display:flex;flex-direction:column;gap:0.55rem;">
            ${ch.articles.map((a) => `
              <div style="padding:0.75rem 1rem;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);font-size:0.88rem;line-height:1.65;">${a}</div>
            `).join('')}
          </div>
          ${ch.id === 'c5' ? `<p style="margin:0.8rem 0 0;">Đọc Điều 1, Điều 5 và Điều 6 của ${source(sources.localGovernment, 'Luật Tổ chức chính quyền địa phương số 72/2025/QH15')}. Đặc khu thuộc cấp nào? Hội đồng nhân dân và Ủy ban nhân dân khác nhau ra sao?</p>` : ''}
        </div>
      </div>

      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;">Tháp văn bản quy phạm pháp luật</h2>
          </div>
          <span class="tag tag-gold">Chọn một nhóm văn bản</span>
        </div>
        <p>Tháp gom một số loại văn bản thường gặp để dễ tra cứu. Các nhóm không phải là các bậc hiệu lực chính thức; những văn bản cùng nhóm không nhất thiết có cùng hiệu lực. Xem Điều 4 của ${source(sources.legislativeLaw, 'Luật 64/2025/QH15')} và phần sửa đổi trong ${source(sources.legislativeAmendment, 'Luật 87/2025/QH15')}.</p>

        <div class="lab-grid">
          <div style="display:flex;flex-direction:column;align-items:center;gap:0.5rem;">
            ${data.lawHierarchy.map((lv) => `
              <button data-law-rank="${lv.rank}" aria-pressed="${selectedLaw.rank === lv.rank}" style="width:max(${lv.width}%, min(12rem, 100%));padding:0.65rem 0.5rem;border-radius:10px;border:2px solid ${selectedLaw.rank === lv.rank ? '#E5B952' : 'transparent'};background:${lv.color};color:#FFFDF8;cursor:pointer;text-align:center;font-weight:700;font-size:0.85rem;overflow-wrap:anywhere;">${lv.name}
              </button>
            `).join('')}
          </div>

          <div class="card" style="background:var(--bg-canvas);border-top:4px solid ${selectedLaw.color};">
            <h3 style="margin:0 0 0.45rem;font-size:1.25rem;">${selectedLaw.name}</h3>
            <p style="font-size:0.9rem;margin-bottom:0.6rem;"><strong>Chủ thể ban hành:</strong> ${selectedLaw.issuer}.</p>
            <p style="font-size:0.9rem;margin:0;">${selectedLaw.desc}</p>
          </div>
        </div>
      </div>

      <div class="lab-stage">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;">Quốc hội làm luật như thế nào?</h2>
          </div>
        </div>
        <p>Đây là sơ lược các công việc thường gặp, không phải trình tự đầy đủ cho mọi dự án. Xem ${source(sources.legislativeLaw, 'Luật Ban hành văn bản quy phạm pháp luật số 64/2025/QH15')} và ${source(sources.legislativeAmendment, 'Luật sửa đổi số 87/2025/QH15')}.</p>
        <p>Quốc hội thông qua ${source(sources.nextLegislativeLaw, 'Luật Văn bản quy phạm pháp luật mới')} ngày 20/11/2026. Luật mới có hiệu lực từ ngày 1/3/2027 và có quy định chuyển tiếp.</p>
        <div class="grid-3">
          ${data.lawmakingSteps.map((s) => `
            <div class="card" style="background:var(--bg-canvas);border-left:3px solid var(--crimson-700);">
              <div style="font-size:0.8rem;font-weight:700;color:var(--crimson-700);margin-bottom:0.3rem;">Bước ${s.step}</div>
              <h3 style="margin:0 0 0.4rem;font-size:1.08rem;">${s.title}</h3>
              <p style="margin:0;font-size:0.85rem;color:var(--ink-secondary);line-height:1.62;">${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindChoices(container, 'data-ch-id', (id) => { activeChapterId = id; }, renderLaw);
    bindChoices(container, 'data-law-rank', (rank) => { activeLawRank = Number(rank); }, renderLaw);
    container.querySelector('[data-open-l10]')?.addEventListener('click', () => window.TrietHoc.Router.go('lesson', { lessonId: 'L10' }));
  }

  const formatGDP = new Intl.NumberFormat('vi-VN', { useGrouping: 'always' });

  function renderEconomy(container) {
    const data = window.TrietHoc.Data.VN_PORTAL;
    const bt = data.econBreakthroughs.find((b) => b.id === activeBreakthroughId) || data.econBreakthroughs[0];
    const sources = data.sources;
    const maxGDP = data.vision2045.reduce((max, point) => Math.max(max, point.gdp), 0);

    container.innerHTML = `
      ${topicHeader('Phát triển kinh tế - xã hội Việt Nam', 'Tìm hiểu ba đột phá chiến lược, mục tiêu đến năm 2030 và 2045, và cách Quy hoạch tổng thể quốc gia phân vùng phát triển.')}

      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.38rem;">Ba đột phá chiến lược của Đại hội XIV</h2>
          </div>
          <span class="tag tag-gold">Chọn một đột phá để đọc</span>
        </div>
        <p>Nội dung dưới đây tóm tắt mục II.5 của ${source(sources.congressXIV, 'Nghị quyết Đại hội XIV')}.</p>

        <div class="vn-system-grid">
          ${data.econBreakthroughs.map((item) => `
            <button class="vn-pillar-btn ${bt.id === item.id ? 'active' : ''}" data-bt-id="${item.id}" aria-pressed="${bt.id === item.id}">
              <div style="font-size:0.8rem;color:var(--ink-secondary);">${item.roman}</div>
              <div style="font-family:var(--font-display);font-weight:700;font-size:1.1rem;margin:0.25rem 0;">${item.title}</div>
            </button>
          `).join('')}
        </div>

        <div class="card" style="background:var(--bg-canvas);border-left:4px solid var(--crimson-700);">
          <h3 style="margin:0 0 0.45rem;font-size:1.2rem;">${bt.title}</h3>
          <p style="font-size:0.92rem;line-height:1.78;margin:0.5rem 0 0.9rem;">${bt.details}</p>
          <div class="callout callout-uni" style="margin:0;padding:0.85rem 1rem;">
            <div class="callout-label">Câu hỏi tự học</div>
            <p style="margin:0;font-size:0.86rem;">${bt.prompt}</p>
          </div>
        </div>
      </div>

      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;">Tổng sản phẩm trong nước bình quân đầu người</h2>
          </div>
          <span class="tag tag-crimson">Đô la Mỹ mỗi người, theo giá hiện hành</span>
        </div>

        <ul aria-label="So sánh số liệu và mục tiêu theo năm" style="list-style:none;display:grid;gap:0.75rem;padding:0;margin:0 0 1rem;">
          ${data.vision2045.map((point) => `
            <li>
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.25rem 1rem;font-size:0.9rem;">
                <span><strong>${point.year}</strong>: ${point.label}</span>
                <strong>${point.target ? 'Khoảng ' : ''}${formatGDP.format(point.gdp)}</strong>
              </div>
              <div aria-hidden="true" style="background:var(--bg-canvas);height:0.85rem;border-radius:5px;overflow:hidden;">
                <div style="width:${point.gdp / maxGDP * 100}%;height:100%;background:${point.target ? '#9A6A16' : '#9A1616'};"></div>
              </div>
            </li>`).join('')}
        </ul>
        <p>Số liệu 2024 và 2025 lấy từ ${source(sources.statistics, 'báo cáo năm 2025 của Cục Thống kê')}. Chỉ tiêu năm 2030 trong ${source(sources.congressXIV, 'Nghị quyết Đại hội XIV')} là mục tiêu, không phải số liệu đã đạt hay dự báo.</p>
        <p style="margin-bottom:0;">Năm 2030, Việt Nam phấn đấu trở thành nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao. Tầm nhìn đến năm 2045 là trở thành nước phát triển, thu nhập cao. Nghị quyết không nêu con số tổng sản phẩm trong nước bình quân đầu người cho năm 2045.</p>
      </div>

      <div class="lab-stage">
        <div class="vn-editorial-head" style="margin-top:0;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;">Sáu vùng kinh tế - xã hội</h2>
          </div>
        </div>
        <p>Theo ${source(sources.nationalPlan, 'Nghị quyết 252/2025/QH15 về điều chỉnh Quy hoạch tổng thể quốc gia')}, Bắc Trung Bộ là một vùng riêng; Duyên hải Nam Trung Bộ và Tây Nguyên hợp thành một vùng. Vùng quy hoạch không phải là một cấp hành chính.</p>
        <div class="grid-3">
          ${data.econRegions.map((reg) => `
            <div class="card" style="background:var(--bg-canvas);border-top:3px solid var(--crimson-700);">
              <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">${reg.name}</h3>
              <p style="margin:0;font-size:0.84rem;color:var(--ink-secondary);line-height:1.62;">${reg.focus}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindChoices(container, 'data-bt-id', (id) => { activeBreakthroughId = id; }, renderEconomy);
  }

  window.TrietHoc.Views.VnPortal = {
    renderParty,
    renderLaw,
    renderEconomy
  };
})();
