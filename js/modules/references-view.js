window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  function render(container) {
    const documents = window.TrietHoc.Data.REFERENCES;
    container.innerHTML = `
      <header class="reference-intro">
        <p class="eyebrow">Tài liệu tham khảo</p>
        <h1>Văn kiện và tài liệu</h1>
        <p>Những văn bản và tài liệu gốc để đọc cùng bài giảng. Mỗi mục ghi ngày ban hành hoặc ngày đăng; hãy kiểm tra hiệu lực và các văn bản mới khi sử dụng.</p>
        <p class="reference-note">Trang này phục vụ tự học, không thay thế giáo trình hoặc chương trình đào tạo chính thức.</p>
      </header>
      <div class="reference-grid">
        ${documents.map((document) => `
          <article class="reference-card">
            <div class="reference-meta"><span>${document.category}</span><time>${document.date}</time></div>
            <h2>${document.title}</h2>
            <p>${document.summary}</p>
            <p class="reference-question">${document.question}</p>
            <a href="${document.url}" target="_blank" rel="noopener noreferrer">Đọc nguồn: ${document.source}</a>
          </article>
        `).join('')}
      </div>
      <section class="photo-section">
        <div class="section-header"><div><p class="eyebrow">Tư liệu hình ảnh</p><h2 class="section-title">Những lát cắt lịch sử</h2></div></div>
        <div class="photo-grid">
          <figure><img src="assets/images/tu-lieu/ho-chi-minh-1945.webp" loading="lazy" alt="Hồ Chí Minh và Võ Nguyên Giáp cùng các thành viên đội Deer tại Phủ Bắc Bộ năm 1945"><figcaption>Hồ Chí Minh và Võ Nguyên Giáp tại Phủ Bắc Bộ, tháng 9 năm 1945.</figcaption></figure>
          <figure><img src="assets/images/tu-lieu/tan-trao-1945.jpg" loading="lazy" alt="Chủ tịch Hồ Chí Minh, Võ Nguyên Giáp và các thành viên đội Deer tại Tân Trào năm 1945"><figcaption>Hồ Chí Minh và Võ Nguyên Giáp tại Tân Trào, năm 1945.</figcaption></figure>
          <figure><img src="assets/images/tu-lieu/aristotle-portrait.webp" loading="lazy" alt="Tượng bán thân Aristotle tại Bảo tàng Quốc gia La Mã"><figcaption>Tượng Aristotle tại Bảo tàng Quốc gia La Mã.</figcaption></figure>
        </div>
      </section>`;
  }
  window.TrietHoc.Views.References = { render };
})();
