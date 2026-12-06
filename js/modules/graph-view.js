/* ==========================================================================
   Module: Interactive Knowledge Graph / Dialectical Mind Map (SVG Pan/Zoom)
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let selectedId = 'vat-chat';
  let activeCat = 'all';
  let zoom = 1;
  let panX = 0;
  let panY = 0;

  function render(container) {
    const kg = window.TrietHoc.Data.KNOWLEDGE_GRAPH;
    const selectedNode = kg.nodes.find((n) => n.id === selectedId) || kg.nodes[0];

    const connectedEdges = kg.edges.filter((e) => e.from === selectedNode.id || e.to === selectedNode.id);
    const neighborIds = new Set([selectedNode.id]);
    connectedEdges.forEach((e) => { neighborIds.add(e.from); neighborIds.add(e.to); });

    const nodeMap = {};
    kg.nodes.forEach((n) => { nodeMap[n.id] = n; });

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Bản đồ khái niệm</h1>
          <p class="section-desc">Chọn một khái niệm để xem các mối liên hệ, đọc ví dụ hoặc mở bài học tương ứng.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${activeCat === 'all' ? 'active' : ''}" data-gcat="all">Tất cả (${kg.nodes.length} khái niệm)</button>
        ${Object.keys(kg.categories).map((k) => `
          <button class="tab-btn ${activeCat === k ? 'active' : ''}" data-gcat="${k}">
            <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${kg.categories[k].color};margin-right:5px;"></span>
            ${kg.categories[k].label}
          </button>
        `).join('')}
      </div>

      <div class="graph-layout">
        <div class="graph-viewport">
          <div class="graph-toolbar">
            <span class="tag" style="background:var(--bg-surface);border:1px solid var(--border-subtle);">Kéo để di chuyển • Nhấn nút tròn để khám phá</span>
            <div style="display:flex;gap:0.35rem;">
              <button class="btn btn-secondary btn-sm" id="gZoomIn">+</button>
              <button class="btn btn-secondary btn-sm" id="gZoomOut">−</button>
              <button class="btn btn-secondary btn-sm" id="gReset">↺</button>
            </div>
          </div>

          <svg class="graph-svg" id="kgSvg" viewBox="0 0 960 790">
            <g id="kgCamera" transform="translate(${panX} ${panY}) scale(${zoom})">
              <!-- Edges -->
              ${kg.edges.map((e) => {
                const a = nodeMap[e.from];
                const b = nodeMap[e.to];
                if (!a || !b) return '';
                const isHighlighted = e.from === selectedNode.id || e.to === selectedNode.id;
                const catHidden = activeCat !== 'all' && a.cat !== activeCat && b.cat !== activeCat;
                const opacity = catHidden ? 0.08 : (isHighlighted ? 0.95 : 0.25);
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2;
                return `
                  <g opacity="${opacity}">
                    <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${isHighlighted ? '#9B1C1C' : 'var(--ink-muted)'}" stroke-width="${isHighlighted ? 2.4 : 1.2}"/>
                    ${isHighlighted ? `
                      <rect x="${mx - 62}" y="${my - 10}" width="124" height="19" rx="6" fill="var(--bg-surface)" stroke="var(--crimson-border)"/>
                      <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="var(--crimson-700)" font-size="9.2" font-weight="700">${e.label}</text>
                    ` : ''}
                  </g>
                `;
              }).join('')}

              <!-- Nodes -->
              ${kg.nodes.map((n) => {
                const cat = kg.categories[n.cat];
                const isSelected = n.id === selectedNode.id;
                const isNeighbor = neighborIds.has(n.id);
                const dimmed = (activeCat !== 'all' && n.cat !== activeCat) || (!isNeighbor && activeCat === 'all');
                return `
                  <g class="graph-node" data-node-id="${n.id}" opacity="${dimmed ? 0.34 : 1}">
                    ${isSelected ? `<circle cx="${n.x}" cy="${n.y}" r="${n.r + 8}" fill="none" stroke="${cat.color}" stroke-width="2" stroke-dasharray="4 3"/>` : ''}
                    <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${isSelected ? cat.color : 'var(--bg-surface)'}" stroke="${cat.color}" stroke-width="${isSelected ? 3 : 2}"/>
                    <text x="${n.x}" y="${n.y + n.r + 16}" text-anchor="middle" fill="var(--ink-primary)" font-size="${isSelected ? 12.5 : 11}" font-weight="${isSelected ? 700 : 600}">${n.label}</text>
                  </g>
                `;
              }).join('')}
            </g>
          </svg>
        </div>

        <aside class="graph-inspector">
          <div>
            <span class="tag" style="background:${kg.categories[selectedNode.cat].color};color:#FFFDF8;">${kg.categories[selectedNode.cat].label}</span>
            <h2 style="margin:0.55rem 0 0.35rem;font-size:1.45rem;">${selectedNode.label}</h2>
            <p style="font-size:0.9rem;color:var(--ink-primary);margin-bottom:0.85rem;">${selectedNode.short}</p>
          </div>

          <div class="callout callout-story" style="margin:0;padding:0.9rem 1rem;">
            <div class="callout-label">Ví dụ minh họa</div>
            <p style="margin:0;font-size:0.85rem;">${selectedNode.analogy}</p>
          </div>

          <div class="callout callout-uni" style="margin:0;padding:0.9rem 1rem;">
            <div class="callout-label">Điểm cần nhớ</div>
            <p style="margin:0;font-size:0.84rem;font-weight:600;">${selectedNode.formula}</p>
          </div>

          <div>
            <div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);margin-bottom:0.45rem;">Kết nối trực tiếp (${connectedEdges.length})</div>
            <div style="display:flex;flex-direction:column;gap:0.35rem;">
              ${connectedEdges.map((e) => {
                const otherId = e.from === selectedNode.id ? e.to : e.from;
                const other = nodeMap[otherId];
                return `
                  <button class="btn btn-ghost btn-sm" data-jump-node="${otherId}" style="justify-content:space-between;border:1px solid var(--border-subtle);text-align:left;">
                    <strong>${other.label}</strong>
                    <span style="font-size:0.74rem;color:var(--ink-muted);">${e.label}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <button class="btn btn-primary" id="openNodeLessonBtn" style="margin-top:auto;">
            Đọc bài giảng (${selectedNode.lessonId})
          </button>
        </aside>
      </div>
    `;

    // Category filter
    container.querySelectorAll('[data-gcat]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCat = b.getAttribute('data-gcat');
        render(container);
      });
    });

    // Node clicks
    container.querySelectorAll('[data-node-id], [data-jump-node]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedId = el.getAttribute('data-node-id') || el.getAttribute('data-jump-node');
        render(container);
      });
    });

    container.querySelector('#openNodeLessonBtn').addEventListener('click', () => {
      window.TrietHoc.Router.go('lesson', { lessonId: selectedNode.lessonId });
    });

    // Zoom và Pan
    const camera = container.querySelector('#kgCamera');
    const applyCamera = () => {
      if (camera) camera.setAttribute('transform', `translate(${panX} ${panY}) scale(${zoom})`);
    };
    container.querySelector('#gZoomIn').addEventListener('click', () => { zoom = Math.min(1.6, zoom + 0.15); applyCamera(); });
    container.querySelector('#gZoomOut').addEventListener('click', () => { zoom = Math.max(0.65, zoom - 0.15); applyCamera(); });
    container.querySelector('#gReset').addEventListener('click', () => { zoom = 1; panX = 0; panY = 0; applyCamera(); });

    const svg = container.querySelector('#kgSvg');
    let dragging = false;
    let startX = 0;
    let startY = 0;
    svg.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.graph-node')) return;
      dragging = true;
      startX = e.clientX - panX;
      startY = e.clientY - panY;
      svg.setPointerCapture && svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      applyCamera();
    });
    svg.addEventListener('pointerup', () => { dragging = false; });
    svg.addEventListener('pointercancel', () => { dragging = false; });
  }

  window.TrietHoc.Views.Graph = { render };
})();
