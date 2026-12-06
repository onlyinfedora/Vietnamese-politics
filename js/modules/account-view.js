window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  const account = window.TrietHoc.Account;
  const store = window.TrietHoc.Store;
  let screen = 'signin';

  function esc(value) {
    return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function errorMessage(error) {
    switch (error.code) {
      case 'auth/invalid-email': return 'Địa chỉ email không hợp lệ.';
      case 'auth/email-already-in-use': return 'Email này đã có tài khoản. Hãy đăng nhập.';
      case 'auth/weak-password': case 'auth/password-does-not-meet-requirements': return 'Mật khẩu chưa đáp ứng yêu cầu của dự án.';
      case 'auth/invalid-credential': case 'auth/wrong-password': case 'auth/user-not-found': return 'Email hoặc mật khẩu không đúng.';
      case 'auth/too-many-requests': return 'Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.';
      case 'auth/network-request-failed': return 'Không kết nối được. Hãy kiểm tra mạng và thử lại.';
      case 'auth/operation-not-allowed': return 'Đăng nhập bằng email chưa được bật cho dự án.';
      default: return 'Không thực hiện được. Hãy thử lại sau.';
    }
  }

  function render() {
    const dialog = document.getElementById('learnerDialog');
    const user = account.user;
    const profile = store.state.profile;
    const profileScreen = screen === 'profile';
    const heading = profileScreen ? 'Hồ sơ học tập' : user ? 'Tài khoản' : screen === 'register' ? 'Tạo tài khoản' : screen === 'reset' ? 'Đặt lại mật khẩu' : 'Đăng nhập';

    let content;
    if (profileScreen) {
      content = `<p class="dialog-intro">Tên và mục tiêu được lưu trên trình duyệt này.</p>
        <form id="profileForm">
          <label class="form-label" for="profileName">Tên hiển thị</label>
          <input class="form-input" id="profileName" maxlength="60" value="${esc(profile.displayName)}">
          <label class="form-label dialog-label" for="profileGoal">Mục tiêu học tập <span>(không bắt buộc)</span></label>
          <textarea class="form-textarea" id="profileGoal" maxlength="200" rows="3">${esc(profile.goal)}</textarea>
          <p class="form-message" id="dialogMessage" role="status"></p>
          <button class="btn btn-primary" type="submit">Lưu hồ sơ</button>
        </form>`;
    } else if (user) {
      content = `<p class="dialog-intro">Đã đăng nhập bằng <strong>${esc(user.email)}</strong>.</p>
        <p class="dialog-intro">Ghi chú trong bài học được đồng bộ riêng theo tài khoản khi có kết nối. Nhật ký, bài luyện tập và tiến độ vẫn lưu trên trình duyệt này.</p>
        <p class="form-message" id="dialogMessage" role="status"></p>
        <button class="btn btn-secondary" id="signOutBtn" type="button">Đăng xuất</button>`;
    } else if (account.availability !== 'ready') {
      const message = account.availability === 'file' ? 'Hãy mở trang qua máy chủ nội bộ hoặc địa chỉ HTTPS để đăng nhập.' : account.availability === 'loading' ? 'Đang kết nối dịch vụ đăng nhập.' : 'Không kết nối được dịch vụ đăng nhập. Bạn vẫn có thể học và lưu ghi chú trên trình duyệt này.';
      content = `<p class="dialog-intro">${message}</p>`;
    } else {
      const register = screen === 'register';
      const reset = screen === 'reset';
      content = `<p class="dialog-intro">${reset ? 'Nhập email để nhận hướng dẫn đặt lại mật khẩu.' : 'Đăng nhập để lưu ghi chú bài học theo tài khoản.'}</p>
        <form id="authForm">
          <label class="form-label" for="authEmail">Email</label>
          <input class="form-input" id="authEmail" name="email" type="email" autocomplete="email" required>
          ${reset ? '' : `<label class="form-label dialog-label" for="authPassword">Mật khẩu</label><div class="password-field"><input class="form-input" id="authPassword" name="password" type="password" autocomplete="${register ? 'new-password' : 'current-password'}" required><button class="password-toggle" id="togglePassword" type="button" aria-label="Hiện mật khẩu" aria-pressed="false" aria-controls="authPassword" title="Hiện mật khẩu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="eye-slash" d="M4 4l16 16"/></svg></button></div>`}
          <p class="form-message" id="dialogMessage" role="status" aria-live="polite"></p>
          <button class="btn btn-primary" id="authSubmit" type="submit">${reset ? 'Gửi hướng dẫn' : register ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
        </form>
        <div class="dialog-links">${screen !== 'signin' ? '<button type="button" data-screen="signin">Đăng nhập</button>' : '<button type="button" data-screen="register">Tạo tài khoản</button><button type="button" data-screen="reset">Quên mật khẩu?</button>'}</div>`;
    }
    dialog.innerHTML = `<div class="modal-header"><h2 id="learnerDialogTitle">${heading}</h2><button class="icon-btn" id="closeLearnerDialog" type="button" aria-label="Đóng">×</button></div>${content}`;
    dialog.querySelector('#closeLearnerDialog').addEventListener('click', () => dialog.close());
    dialog.querySelectorAll('[data-screen]').forEach((button) => button.addEventListener('click', () => { screen = button.dataset.screen; render(); }));
    dialog.querySelector('#togglePassword')?.addEventListener('click', (event) => {
      const input = dialog.querySelector('#authPassword');
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      const label = visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu';
      event.currentTarget.setAttribute('aria-label', label);
      event.currentTarget.setAttribute('aria-pressed', String(visible));
      event.currentTarget.title = label;
    });
    dialog.querySelector('#profileForm')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const saved = store.updateProfile(dialog.querySelector('#profileName').value, dialog.querySelector('#profileGoal').value);
      if (saved) dialog.close();
      else dialog.querySelector('#dialogMessage').textContent = 'Không lưu được hồ sơ trên trình duyệt này.';
    });
    dialog.querySelector('#signOutBtn')?.addEventListener('click', async () => {
      try {
        await account.signOut();
        dialog.close();
      } catch (error) {
        dialog.querySelector('#dialogMessage').textContent = errorMessage(error);
      }
    });
    dialog.querySelector('#authForm')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const email = dialog.querySelector('#authEmail').value.trim();
      const password = dialog.querySelector('#authPassword')?.value;
      const message = dialog.querySelector('#dialogMessage');
      const button = dialog.querySelector('#authSubmit');
      button.disabled = true;
      message.textContent = 'Đang xử lý…';
      try {
        if (screen === 'reset') {
          await account.resetPassword(email);
          message.textContent = 'Nếu email có tài khoản, hướng dẫn đặt lại mật khẩu sẽ được gửi tới email đó.';
        } else {
          if (screen === 'register') await account.register(email, password);
          else await account.signIn(email, password);
          dialog.close();
        }
      } catch (error) {
        message.textContent = errorMessage(error);
      } finally {
        button.disabled = false;
      }
    });
  }

  function open(nextScreen) {
    screen = nextScreen || 'signin';
    render();
    const dialog = document.getElementById('learnerDialog');
    if (!dialog.open) dialog.showModal();
  }

  window.TrietHoc.Views.Account = { open, refresh: () => { if (document.getElementById('learnerDialog').open) render(); } };
})();
