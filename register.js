const accountBox = document.querySelector('.offcanvas-body .bi-person-circle').parentElement;

function showAccount() {
  let user = null;
  try { user = JSON.parse(localStorage.getItem('styleyardUser')); } catch (e) {}

  if (user) {
    accountBox.innerHTML = `
      <i class="bi bi-person-circle display-1 text-danger"></i>
      <h5 class="mt-3">ยินดีต้อนรับ</h5>
      <p id="userName" class="mb-1 fw-bold"></p>
      <p id="userEmail" class="text-muted"></p>
      <button id="logoutBtn" class="btn btn-outline-danger">ลบบัญชีออกจากเครื่องนี้</button>`;
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('logoutBtn').onclick = () => {
      localStorage.removeItem('styleyardUser');
      showAccount();
    };
  } else {
    accountBox.innerHTML = `
      <i class="bi bi-person-circle display-1 text-danger"></i>
      <h5 class="mt-3">สมัครสมาชิก</h5>
      <form id="registerForm">
        <input id="regName" class="form-control mb-2" placeholder="ชื่อ" required>
        <input id="regEmail" type="email" class="form-control mb-3" placeholder="อีเมล" required>
        <button class="btn btn-danger w-100">สมัครสมาชิก</button>
      </form>`;
    document.getElementById('registerForm').onsubmit = event => {
      event.preventDefault();
      localStorage.setItem('styleyardUser', JSON.stringify({
        name: document.getElementById('regName').value.trim(),
        email: document.getElementById('regEmail').value.trim()
      }));
      showAccount();
    };
  }
}

showAccount();
