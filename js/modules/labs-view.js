/* ==========================================================================
   Module: Chuyên đề tương tác
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let activeTab = 'aristotle'; // 'aristotle' | 'geomap' | 'vietnam' | 'ideology' | 'llct'
  let selectedRegime = 'polity';
  let selectedBookIdx = 2; // Book III default
  let selectedPowerId = 'vietnam';
  let selectedPillarId = 'state';
  let selectedIdeologyId = 'aristotle-id';
  let selectedLlctLevel = 'university';
  let selectedLlctCase = 'corruption';

  function ic(name, size) {
    return window.TrietHoc.Icons ? window.TrietHoc.Icons.svg(name, size || 16) : '';
  }

  /* ========================================================================
     TAB 1: ARISTOTLE — MA TRẬN 6 THỂ CHẾ + CODEX 8 Quyển CHÍNH TRỊ LUẬN
     ======================================================================== */
  function renderAristotleTab(obs) {
    const r = obs.aristotleRegimes[selectedRegime] || obs.aristotleRegimes.polity;
    const book = obs.aristotleBooks[selectedBookIdx] || obs.aristotleBooks[0];
    const rows = [
      { label: 'Một người', good: 'kingship', bad: 'tyranny' },
      { label: 'Nhóm ít người', good: 'aristocracy', bad: 'oligarchy' },
      { label: 'Số đông công dân', good: 'polity', bad: 'ochlocracy' }
    ];

    return `
      <!-- Part A: 6-Regime Interactive Matrix -->
      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:1.25rem;padding-bottom:1rem;border-bottom:1px solid var(--border-subtle);">
          <div class="aristotle-heading">
            <img class="aristotle-avatar" src="assets/images/tu-lieu/aristotle-portrait.webp" width="62" height="62" decoding="async" alt="Tượng Aristotle tại Bảo tàng Quốc gia La Mã">
            <div>
              <span class="tag tag-gold">Chính trị luận, quyển III và IV</span>
              <h2 style="margin:0.25rem 0 0.1rem;font-size:1.38rem;">Sáu chính thể theo Aristotle</h2>
              <p style="margin:0;font-size:0.85rem;color:var(--ink-secondary);">So sánh theo số người cầm quyền và lợi ích mà họ phục vụ.</p>
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" data-open-l13="true">${ic('book', 14)} Đọc bài về Aristotle</button>
        </div>

        <div class="lab-grid aristotle-grid">
          <div>
            <div class="aristotle-regime-scroll" role="region" tabindex="0" aria-label="Bảng so sánh sáu chính thể, có thể cuộn ngang">
              <div class="aristotle-regime-table">
            <div style="display:grid;grid-template-columns:116px 1fr 1fr;gap:0.55rem;margin-bottom:0.55rem;font-size:0.72rem;font-weight:700;">
              <div style="color:var(--ink-muted);padding:0.45rem;">Ai cầm quyền?</div>
              <div style="color:var(--emerald-600);background:var(--emerald-soft);padding:0.45rem 0.6rem;border-radius:8px;text-align:center;">Vì lợi ích chung</div>
              <div style="color:var(--crimson-700);background:var(--crimson-soft);padding:0.45rem 0.6rem;border-radius:8px;text-align:center;">Vì lợi ích riêng</div>
            </div>

            ${rows.map((row) => {
              const g = obs.aristotleRegimes[row.good];
              const b = obs.aristotleRegimes[row.bad];
              return `
                <div style="display:grid;grid-template-columns:116px 1fr 1fr;gap:0.55rem;margin-bottom:0.55rem;align-items:stretch;">
                  <div style="background:var(--bg-canvas);border:1px solid var(--border-subtle);border-radius:10px;padding:0.65rem;font-size:0.78rem;font-weight:700;display:flex;align-items:center;">${row.label}</div>
                  <button class="spiral-step-btn ${selectedRegime === g.id ? 'active' : ''}" data-regime="${g.id}" style="margin:0;padding:0.85rem;border-left:4px solid var(--emerald-600);">
                    <div style="font-weight:700;font-size:0.9rem;color:var(--ink-primary);">${g.name}</div>
                    <div style="font-size:0.73rem;color:var(--ink-muted);margin-top:0.2rem;font-style:italic;">${g.greek}</div>
                  </button>
                  <button class="spiral-step-btn ${selectedRegime === b.id ? 'active' : ''}" data-regime="${b.id}" style="margin:0;padding:0.85rem;border-left:4px solid var(--crimson-700);">
                    <div style="font-weight:700;font-size:0.9rem;color:var(--ink-primary);">${b.name}</div>
                    <div style="font-size:0.73rem;color:var(--ink-muted);margin-top:0.2rem;font-style:italic;">${b.greek}</div>
                  </button>
                </div>
              `;
            }).join('')}
              </div>
            </div>

            <div class="callout callout-quote" style="margin-top:0.9rem;padding:0.95rem 1.15rem;font-size:0.96rem;">
              Trong <em>Chính trị luận</em>, Aristotle bàn về vai trò của pháp luật (quyển III) và của tầng lớp trung lưu đối với sự ổn định của chính thể (quyển IV).
            </div>
          </div>

          <div class="card" style="background:var(--bg-canvas);border-color:${r.kind === 'good' ? 'var(--emerald-600)' : 'var(--crimson-border)'};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
              <span class="tag ${r.kind === 'good' ? 'tag-emerald' : 'tag-crimson'}">${r.kind === 'good' ? 'Vì lợi ích chung' : 'Vì lợi ích riêng'}</span>
              <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);">${r.group}</span>
            </div>
            <h3 style="margin:0 0 0.2rem;font-size:1.38rem;">${r.name}</h3>
            <div style="font-size:0.8rem;font-style:italic;color:var(--gold-700);margin-bottom:0.75rem;">Thuật ngữ gốc: ${r.greek}</div>

            <p style="font-size:0.78rem;color:var(--ink-muted);">Điểm minh họa, không phải số liệu lịch sử.</p>
            <div class="metric-grid-3">
              <div class="metric-box">
                <div class="metric-box-label">Pháp quyền</div>
                <div class="metric-box-val" style="color:var(--sapphire-600);">${r.metrics.ruleOfLaw}%</div>
                <div class="meter-track"><div class="meter-fill" style="width:${r.metrics.ruleOfLaw}%;background:var(--sapphire-600);"></div></div>
              </div>
              <div class="metric-box">
                <div class="metric-box-label">Lợi ích chung</div>
                <div class="metric-box-val" style="color:var(--emerald-600);">${r.metrics.commonGood}%</div>
                <div class="meter-track"><div class="meter-fill" style="width:${r.metrics.commonGood}%;background:var(--emerald-600);"></div></div>
              </div>
              <div class="metric-box">
                <div class="metric-box-label">Độ bền vững</div>
                <div class="metric-box-val" style="color:var(--gold-700);">${r.metrics.stability}%</div>
                <div class="meter-track"><div class="meter-fill" style="width:${r.metrics.stability}%;background:var(--gold-600);"></div></div>
              </div>
            </div>

            <p style="font-size:0.88rem;margin-bottom:0.55rem;"><strong>Bản chất:</strong> ${r.essence}</p>
            <p style="font-size:0.86rem;margin-bottom:0.55rem;"><strong>Dẫn chứng cụ thể:</strong> ${r.caseStudy}</p>
            <p style="font-size:0.86rem;margin-bottom:0.55rem;"><strong>Ưu điểm và rủi ro:</strong> ${r.strength} ${r.risk}</p>
            <div class="callout callout-statesman" style="margin:0.8rem 0 0;padding:0.85rem 1rem;">
              <div class="callout-label">Liên hệ và suy ngẫm</div>
              <p style="margin:0;font-size:0.84rem;">${r.vnConnection}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Part B: Complete 8-Book Codex of Aristotle's Politics -->
      <div class="lab-stage">
        <h2 style="margin:0.15rem 0 0.35rem;font-size:1.35rem;">Tóm lược tám quyển Chính trị luận</h2>
        <p style="font-size:0.86rem;color:var(--ink-secondary);margin-bottom:1rem;">Chọn một quyển để đọc tóm tắt và gợi ý suy ngẫm.</p>

        <div class="codex-strip">
          ${obs.aristotleBooks.map((b, i) => `
            <button class="codex-book-btn ${selectedBookIdx === i ? 'active' : ''}" data-book-idx="${i}">
              <div class="codex-roman">${b.roman}</div>
              <div style="font-weight:700;font-size:0.84rem;color:var(--ink-primary);margin-top:0.2rem;line-height:1.35;">${b.short}</div>
            </button>
          `).join('')}
        </div>

        <div class="card" style="background:var(--bg-canvas);border-left:4px solid var(--crimson-700);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.35rem;">
            <span class="tag tag-crimson">${book.roman} — Chính trị luận</span>
            <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-muted);">Aristotle (384–322 trước Công nguyên)</span>
          </div>
          <h3 style="margin:0.2rem 0 0.55rem;font-size:1.3rem;">${book.title}</h3>
          <p style="font-size:0.92rem;line-height:1.75;margin-bottom:0.85rem;">${book.core}</p>
          <div style="padding:0.75rem 1rem;border-radius:10px;background:var(--gold-soft);border:1px solid var(--gold-border);font-size:0.87rem;font-weight:600;color:var(--gold-700);">
            Gợi ý suy ngẫm: ${book.takeaway}
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     TAB 2: BẢN ĐỒ ĐỊA CHÍNH TRỊ THẾ GIỚI và VIỆT NAM (INTERACTIVE SVG MAP)
     ======================================================================== */
  function renderGeoMapTab(obs) {
    const p = obs.geopolitics.find((x) => x.id === selectedPowerId) || obs.geopolitics[0];
    const vn = obs.geopolitics.find((x) => x.id === 'vietnam');

    return `
      <div class="lab-stage">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.15rem;">
          <div>
            <h2 style="margin:0.25rem 0 0.2rem;font-size:1.38rem;">Bản đồ thế giới và quan hệ với Việt Nam</h2>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">Chọn một điểm trên bản đồ để đọc về thể chế, kinh tế và quan hệ đối ngoại. Các thang điểm chỉ để minh họa, không phải số liệu thống kê.</p>
          </div>
          <button class="btn btn-secondary btn-sm" data-open-l14="true">${ic('globe', 14)} Đọc Chương 5.2 (Ngoại giao Cây tre)</button>
        </div>

        <div class="lab-grid" style="grid-template-columns:1.12fr 0.88fr;align-items:start;">
          <div>
            <div class="geo-map-frame">
              <svg viewBox="0 0 920 420" width="100%" role="img" aria-label="Bản đồ Địa chính trị Thế giới và Việt Nam">
                <defs>
                  <pattern id="gridPat" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--border-subtle)" stroke-width="0.7"/>
                  </pattern>
                </defs>
                <rect width="920" height="420" fill="url(#gridPat)" rx="12"/>

                <!-- Stylized Editorial Continents Silhouettes -->
                <g fill="var(--bg-surface-alt)" stroke="var(--border-strong)" stroke-width="1.1">
                  <!-- North America -->
                  <path d="M 65 82 L 240 62 L 295 110 L 258 188 L 210 218 L 165 215 L 122 178 L 80 142 Z"/>
                  <!-- South America -->
                  <path d="M 225 232 L 292 246 L 320 302 L 278 382 L 245 378 L 222 308 Z"/>
                  <!-- Europe và Nordic -->
                  <path d="M 422 108 L 485 74 L 542 78 L 548 148 L 495 174 L 435 166 L 418 138 Z"/>
                  <!-- Africa -->
                  <path d="M 425 186 L 520 184 L 566 238 L 542 342 L 482 368 L 444 298 L 412 240 Z"/>
                  <!-- Russia và Northern Asia -->
                  <path d="M 548 72 L 775 76 L 835 126 L 762 152 L 552 148 Z"/>
                  <!-- East, South và Southeast Asia -->
                  <path d="M 552 148 L 785 150 L 818 205 L 770 258 L 725 268 L 690 226 L 648 258 L 610 214 L 566 196 Z"/>
                  <!-- Australia / Oceania -->
                  <path d="M 742 306 L 845 304 L 866 364 L 788 378 L 738 348 Z"/>
                </g>

                <!-- Diplomatic Arcs from Vietnam to all Strategic Partners -->
                ${obs.geopolitics.filter((g) => g.id !== 'vietnam').map((g) => {
                  const active = g.id === p.id || p.id === 'vietnam';
                  const midX = (vn.x + g.x) / 2;
                  const midY = Math.min(vn.y, g.y) - 42;
                  return `<path d="M ${vn.x} ${vn.y} Q ${midX} ${midY} ${g.x} ${g.y}" fill="none" stroke="${g.id === p.id ? '#9B1C1C' : '#B4842E'}" stroke-width="${g.id === p.id ? 2.4 : 1.2}" stroke-dasharray="${g.id === p.id ? '' : '4 4'}" opacity="${active ? 0.85 : 0.25}"/>`;
                }).join('')}

                <!-- Clickable Geopolitical Power Nodes -->
                ${obs.geopolitics.map((g) => {
                  const isAct = g.id === p.id;
                  return `
                    <g class="geo-region-node ${isAct ? 'active' : ''}" data-power="${g.id}">
                      <circle class="geo-pulse" cx="${g.x}" cy="${g.y}" r="${isAct ? 24 : 16}" fill="${g.color}" opacity="${isAct ? 0.25 : 0.12}"/>
                      <circle class="geo-dot" cx="${g.x}" cy="${g.y}" r="${isAct ? 12 : 9}" fill="${g.color}" stroke="#FFFDF8" stroke-width="2"/>
                      <text x="${g.x}" y="${g.y + 3.5}" text-anchor="middle" fill="#FFFDF8" font-size="8.5" font-weight="700" font-family="var(--font-mono)">${g.code}</text>
                      <rect x="${g.x - 48}" y="${g.y + 15}" width="96" height="18" rx="5" fill="var(--bg-surface)" stroke="${isAct ? g.color : 'var(--border-subtle)'}"/>
                      <text x="${g.x}" y="${g.y + 27}" text-anchor="middle" fill="var(--ink-primary)" font-size="9.5" font-weight="${isAct ? 700 : 600}">${g.name.split(' (')[0]}</text>
                    </g>
                  `;
                }).join('')}
              </svg>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.85rem;">
              ${obs.geopolitics.map((g) => `
                <button class="tab-btn ${selectedPowerId === g.id ? 'active' : ''}" data-power="${g.id}" style="padding:0.4rem 0.78rem;font-size:0.78rem;">${g.code} • ${g.name.split(' (')[0]}</button>
              `).join('')}
            </div>
          </div>

          <!-- Selected Power Dossier -->
          <div class="card" style="background:var(--bg-canvas);border-top:4px solid ${p.color};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
              <span class="tag" style="background:${p.color};color:#FFFDF8;font-family:var(--font-mono);">${p.code} • HỒ SƠ ĐỊA CHÍNH TRỊ</span>
              <span style="font-size:0.76rem;color:var(--ink-muted);">So sánh Thể chế</span>
            </div>
            <h3 style="margin:0 0 0.6rem;font-size:1.42rem;">${p.name}</h3>
            <p style="font-size:0.88rem;margin-bottom:0.85rem;color:var(--ink-secondary);">${p.summary}</p>

            <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:10px;padding:0.85rem;margin-bottom:0.85rem;font-size:0.84rem;display:flex;flex-direction:column;gap:0.45rem;">
              <div><strong>Thể chế chính trị:</strong> ${p.system}</div>
              <div><strong>Mô hình kinh tế:</strong> ${p.economy}</div>
              <div><strong>Chiến lược đối ngoại:</strong> ${p.diplomacy}</div>
            </div>

            <!-- 4 Visual Bar Metrics -->
            <div class="grid-2" style="gap:0.65rem;margin-bottom:0.85rem;">
              <div class="meter-row" style="margin:0;">
                <div class="meter-head" style="font-size:0.75rem;"><span>Vai trò điều tiết Nhà nước</span><strong>${p.metrics.stateRole}%</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${p.metrics.stateRole}%;background:#9B1C1C;"></div></div>
              </div>
              <div class="meter-row" style="margin:0;">
                <div class="meter-head" style="font-size:0.75rem;"><span>Độ mở Kinh tế thị trường</span><strong>${p.metrics.marketOpen}%</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${p.metrics.marketOpen}%;background:#B4842E;"></div></div>
              </div>
              <div class="meter-row" style="margin:0;">
                <div class="meter-head" style="font-size:0.75rem;"><span>Mức độ Phúc lợi công</span><strong>${p.metrics.welfare}%</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${p.metrics.welfare}%;background:#1F6E4A;"></div></div>
              </div>
              <div class="meter-row" style="margin:0;">
                <div class="meter-head" style="font-size:0.75rem;"><span>Trọng lượng Địa chính trị</span><strong>${p.metrics.geoWeight}%</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${p.metrics.geoWeight}%;background:#1E4E79;"></div></div>
              </div>
            </div>

            <div class="callout callout-story" style="margin:0;padding:0.85rem 1rem;">
              <div class="callout-label">Liên hệ với Việt Nam</div>
              <p style="margin:0;font-size:0.85rem;">${p.lesson}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     TAB 3: HỆ THỐNG CHÍNH TRỊ VIỆT NAM VÀ CÁC MỐC ĐỔI MỚI
     ======================================================================== */
  function renderVietnamTab(obs) {
    const pil = obs.vietnamPillars.find((x) => x.id === selectedPillarId) || obs.vietnamPillars[1];
    const dm = obs.doiMoiTimeline;

    return `
      <!-- Part A: Constitutional 3-Pillar Interactive Diagram -->
      <div class="lab-stage" style="margin-bottom:1.5rem;">
        <h2 style="margin:0.15rem 0 0.35rem;font-size:1.38rem;">Hệ thống chính trị Việt Nam</h2>
        <p style="font-size:0.86rem;color:var(--ink-secondary);margin-bottom:1rem;">Chọn một mục để tìm hiểu vai trò của các tổ chức theo Hiến pháp năm 2013, đã được sửa đổi, bổ sung năm 2025.</p>

        <div class="vn-system-grid">
          ${obs.vietnamPillars.map((item) => `
            <button class="vn-pillar-btn ${selectedPillarId === item.id ? 'active' : ''}" data-pillar="${item.id}">
              <div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:700;color:${selectedPillarId === item.id ? 'var(--crimson-700)' : 'var(--gold-700)'};">${item.roman}</div>
              <div style="font-family:var(--font-display);font-weight:700;font-size:1.12rem;margin:0.25rem 0;">${item.title}</div>
              <div style="font-size:0.78rem;color:var(--ink-muted);">${item.roleTag}</div>
            </button>
          `).join('')}
        </div>

        <div class="card" style="background:var(--bg-canvas);border-left:4px solid var(--crimson-700);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">
            <span class="tag tag-crimson">${pil.roman} • ${pil.title}</span>
            <span class="tag tag-gold">${pil.roleTag}</span>
          </div>
          <p style="font-size:0.91rem;line-height:1.75;margin:0.55rem 0 0.85rem;">${pil.mechanism}</p>
          <div style="padding:0.75rem 1rem;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);font-size:0.86rem;">
            <strong>Trách nhiệm theo Hiến pháp:</strong> ${pil.check}
          </div>
        </div>
      </div>

      <div class="lab-stage">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.1rem;">
          <div>
            <h2 style="margin:0.25rem 0 0.2rem;font-size:1.35rem;">Các mốc của công cuộc Đổi mới</h2>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">Từ Đại hội VI năm 1986 đến tổng kết 40 năm Đổi mới tại Đại hội XIV.</p>
          </div>
          <button class="btn btn-secondary btn-sm" data-open-l15="true">${ic('book', 14)} Đọc bài về Đổi mới</button>
        </div>

        <ol style="padding-left:1.3rem;">
          ${dm.map((pt) => `<li style="margin-bottom:0.45rem;"><strong>${pt.year}:</strong> ${pt.milestone}</li>`).join('')}
        </ol>
        <p style="font-size:0.86rem;">Đọc thêm: <a href="https://baochinhphu.vn/toan-van-nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiv-cua-dang-102260206211344712.htm">Nghị quyết Đại hội XIV</a>.</p>
      </div>
    `;
  }

  /* ========================================================================
     TAB 4: SO SÁNH 6 DÒNG TƯ TƯỞNG CHÍNH TRỊ – TRIẾT HỌC ĐÔNG và TÂY
     ======================================================================== */
  function renderIdeologyTab(obs) {
    const id = obs.ideologies.find((x) => x.id === selectedIdeologyId) || obs.ideologies[0];

    return `
      <div class="lab-stage">
        <h2 style="margin:0.15rem 0 0.35rem;font-size:1.38rem;">So sánh sáu dòng tư tưởng</h2>
        <p style="font-size:0.86rem;color:var(--ink-secondary);margin-bottom:1.1rem;">Chọn một dòng tư tưởng để xem quan niệm về quyền lực, nhà nước và đời sống kinh tế.</p>

        <div class="ideology-pills">
          ${obs.ideologies.map((item) => `
            <button class="ideology-card-btn ${selectedIdeologyId === item.id ? 'active' : ''}" data-ideology="${item.id}">
              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:${selectedIdeologyId === item.id ? 'var(--crimson-700)' : 'var(--gold-700)'};">${item.tag}</div>
              <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;margin:0.2rem 0;">${item.name}</div>
              <div style="font-size:0.75rem;color:var(--ink-muted);">${item.era}</div>
            </button>
          `).join('')}
        </div>

        <div class="card" style="background:var(--bg-canvas);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
            <h3 style="margin:0;font-size:1.4rem;color:var(--crimson-700);">${id.name}</h3>
            <span class="tag tag-gold">${id.era}</span>
          </div>

          <div class="compare-table-wrap" style="margin:0 0 1rem;background:var(--bg-surface);">
            <table class="compare-table">
              <tbody>
                <tr><th style="width:230px;">Nguồn gốc quyền lực</th><td>${id.sourceOfPower}</td></tr>
                <tr><th>Vai trò của nhà nước</th><td>${id.stateRole}</td></tr>
                <tr><th>Quan điểm về kinh tế và bất bình đẳng</th><td>${id.wealthView}</td></tr>
                <tr><th>Đóng góp</th><td>${id.strength}</td></tr>
                <tr><th>Giới hạn và bối cảnh</th><td>${id.note}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  /* Hướng dẫn học và tình huống minh họa */
  function renderLlctTab(obs) {
    const lv = obs.llctLevels[selectedLlctLevel];
    const topics = [
      { k: 'selfStudy', label: 'Tự học' },
      { k: 'university', label: 'Bậc đại học' },
      { k: 'local', label: 'Quản lý ở địa phương' },
      { k: 'national', label: 'Chiến lược quốc gia' }
    ];

    return `
      <div class="lab-stage">
        <h2 style="margin:0.15rem 0 0.35rem;font-size:1.38rem;">Học lý luận chính trị ở Việt Nam</h2>
        <p>Ở bậc đại học, <a href="https://nxbctqg.org.vn/xuat-ban-bo-giao-trinh-ly-luan-chinh-tri-danh-cho-bac-dai-hoc.html">Nhà xuất bản Chính trị quốc gia Sự thật phối hợp với Bộ Giáo dục và Đào tạo xuất bản bộ giáo trình</a> cho hệ chuyên và không chuyên, gồm năm môn được liệt kê trong mục Bậc đại học bên dưới.</p>
        <p>Đào tạo cán bộ là một hệ thống riêng. <a href="https://hcma.vn/gioi-thieu-quy-dinh-so-350qdtw-cua-ban-bi-thu-ve-doi-tuong-tieu-chuan-va-phan-cap-dao-tao-ly-luan-chinh-tri-19863.htm">Quy định số 350-QĐ/TW ngày 29/8/2025 của Ban Bí thư</a> thay Quy định số 57-QĐ/TW, chỉ quy định đào tạo trung cấp và cao cấp cho người thuộc đối tượng và đủ tiêu chuẩn; không còn quy định về sơ cấp.</p>
        <p style="font-size:0.86rem;color:var(--ink-secondary);margin-bottom:1.15rem;">Các góc nhìn và tình huống dưới đây chỉ để tham khảo, không phải giáo trình, điều kiện tuyển sinh hay các bước phải học theo thứ tự.</p>

        <div class="grid-4" style="margin-bottom:1.25rem;">
          ${topics.map((topic) => `
            <button class="codex-book-btn ${selectedLlctLevel === topic.k ? 'active' : ''}" data-llct="${topic.k}" style="text-align:center;">
              ${topic.label}
            </button>
          `).join('')}
        </div>

        <div class="lab-grid" style="align-items:start;">
          <div class="card" style="background:var(--bg-canvas);">
            <span class="tag tag-crimson">${lv.badge}</span>
            <h3 style="margin:0.45rem 0 0.4rem;font-size:1.32rem;">${lv.title}</h3>
            <p style="font-size:0.86rem;color:var(--ink-secondary);">${lv.who}</p>
            <div style="font-size:0.85rem;font-weight:700;color:var(--ink-muted);margin:0.75rem 0 0.4rem;">${selectedLlctLevel === 'university' ? 'Năm môn trong bộ giáo trình' : 'Chủ đề gợi ý'}</div>
            <ul style="padding-left:1.2rem;margin:0 0 0.85rem;font-size:0.87rem;">
              ${lv.subjects.map((sub) => `<li style="margin-bottom:0.32rem;">${sub}</li>`).join('')}
            </ul>
            <div class="callout callout-story" style="margin:0;padding:0.85rem 1rem;">
              <div class="callout-label">Cách tiếp cận</div>
              <p style="margin:0;font-size:0.86rem;">${lv.mindset}</p>
            </div>
          </div>

          <div class="card" style="background:var(--bg-surface);">
            <div class="section-kicker">Tình huống minh họa</div>
            <div style="display:flex;gap:0.4rem;margin:0.55rem 0 1rem;flex-wrap:wrap;">
              <button class="tab-btn ${selectedLlctCase === 'corruption' ? 'active' : ''}" data-llct-case="corruption">Phòng, chống tham nhũng</button>
              <button class="tab-btn ${selectedLlctCase === 'education' ? 'active' : ''}" data-llct-case="education">Giáo dục và nhân lực trí tuệ nhân tạo</button>
              <button class="tab-btn ${selectedLlctCase === 'mekong' ? 'active' : ''}" data-llct-case="mekong">Khí hậu ở Đồng bằng sông Cửu Long</button>
            </div>
            <div class="callout callout-statesman" style="margin:0 0 0.9rem;">
              <div class="callout-label">${lv.title}</div>
              <p style="margin:0;font-size:0.91rem;line-height:1.72;">${lv.cases[selectedLlctCase]}</p>
            </div>
            <p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">Giữ nguyên một tình huống và đổi góc nhìn để so sánh các câu hỏi và phương án.</p>
          </div>
        </div>
      </div>
    `;
  }

  function render(container) {
    const obs = window.TrietHoc.Data.OBSERVATORY;

    container.innerHTML = `
      <section class="lyceum-masthead">
        <img class="lyceum-masthead-bg" src="assets/images/atlas-geopolitics.jpg" alt="">
        <div class="lyceum-masthead-scrim"></div>
        <div>
          <h1 style="color:#FFFDF8;font-size:clamp(1.6rem,2.8vw,2.2rem);margin:0 0 0.45rem;">Chuyên đề tương tác</h1>
          <p style="color:rgba(247,243,235,0.84);margin:0;max-width:650px;font-size:0.92rem;">Tìm hiểu các chính thể của Aristotle, địa chính trị thế giới, hệ thống chính trị Việt Nam, các dòng tư tưởng và tài liệu lý luận chính trị.</p>
        </div>
      </section>

      <div class="segmented-nav" role="tablist">
        <button class="seg-btn ${activeTab === 'aristotle' ? 'active' : ''}" data-ltab="aristotle">${ic('temple', 15)} Chính trị luận của Aristotle</button>
        <button class="seg-btn ${activeTab === 'geomap' ? 'active' : ''}" data-ltab="geomap">${ic('globe', 15)} Bản đồ thế giới</button>
        <button class="seg-btn ${activeTab === 'vietnam' ? 'active' : ''}" data-ltab="vietnam">${ic('chart', 15)} Việt Nam và Đổi mới</button>
        <button class="seg-btn ${activeTab === 'ideology' ? 'active' : ''}" data-ltab="ideology">${ic('scale', 15)} Các dòng tư tưởng</button>
        <button class="seg-btn ${activeTab === 'llct' ? 'active' : ''}" data-ltab="llct">${ic('layers', 15)} Hướng dẫn học</button>
      </div>

      <div id="lyceumBody">
        ${activeTab === 'aristotle' ? renderAristotleTab(obs) : ''}
        ${activeTab === 'geomap' ? renderGeoMapTab(obs) : ''}
        ${activeTab === 'vietnam' ? renderVietnamTab(obs) : ''}
        ${activeTab === 'ideology' ? renderIdeologyTab(obs) : ''}
        ${activeTab === 'llct' ? renderLlctTab(obs) : ''}
      </div>
    `;

    // Segmented nav clicks
    container.querySelectorAll('[data-ltab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-ltab');
        render(container);
      });
    });

    // Tab 1 bindings
    container.querySelectorAll('[data-regime]').forEach((b) => {
      b.addEventListener('click', () => { selectedRegime = b.getAttribute('data-regime'); render(container); });
    });
    container.querySelectorAll('[data-book-idx]').forEach((b) => {
      b.addEventListener('click', () => { selectedBookIdx = Number(b.getAttribute('data-book-idx')); render(container); });
    });
    container.querySelector('[data-open-l13]')?.addEventListener('click', () => window.TrietHoc.Router.go('lesson', { lessonId: 'L13' }));

    // Tab 2 bindings
    container.querySelectorAll('[data-power]').forEach((el) => {
      el.addEventListener('click', () => { selectedPowerId = el.getAttribute('data-power'); render(container); });
    });
    container.querySelector('[data-open-l14]')?.addEventListener('click', () => window.TrietHoc.Router.go('lesson', { lessonId: 'L14' }));

    // Tab 3 bindings
    container.querySelectorAll('[data-pillar]').forEach((b) => {
      b.addEventListener('click', () => { selectedPillarId = b.getAttribute('data-pillar'); render(container); });
    });
    container.querySelector('[data-open-l15]')?.addEventListener('click', () => window.TrietHoc.Router.go('lesson', { lessonId: 'L15' }));

    // Tab 4 bindings
    container.querySelectorAll('[data-ideology]').forEach((b) => {
      b.addEventListener('click', () => { selectedIdeologyId = b.getAttribute('data-ideology'); render(container); });
    });

    // Tab 5 bindings
    container.querySelectorAll('[data-llct]').forEach((b) => {
      b.addEventListener('click', () => { selectedLlctLevel = b.getAttribute('data-llct'); render(container); });
    });
    container.querySelectorAll('[data-llct-case]').forEach((b) => {
      b.addEventListener('click', () => { selectedLlctCase = b.getAttribute('data-llct-case'); render(container); });
    });
  }

  window.TrietHoc.Views.Labs = {
    render,
    setModule(m) { activeTab = m || 'aristotle'; }
  };
})();
