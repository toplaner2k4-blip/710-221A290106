document.getElementById('signupForm').addEventListener('submit', function(e) {
  e.preventDefault(); 

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const terms = document.getElementById('terms').checked;

  document.querySelectorAll('.error').forEach(el => el.textContent = '');

  let isValid = true;

  if (name.length < 2) {
    document.getElementById('nameError').textContent = 'Tên phải có ít nhất 2 ký tự';
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById('emailError').textContent = 'Email không hợp lệ';
    isValid = false;
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passwordRegex.test(password)) {
    document.getElementById('passwordError').textContent = 
      'Mật khẩu phải ≥ 8 ký tự, có chữ hoa, chữ thường và số';
    isValid = false;
  }

  if (!terms) {
    document.getElementById('termsError').textContent = 'Bạn phải đồng ý với điều khoản';
    isValid = false;
  }

  if (isValid) {
    const user = { name, email, registeredAt: new Date().toISOString() };
    localStorage.setItem('registeredUser', JSON.stringify(user));

    document.getElementById('successMessage').classList.remove('hidden');
    document.getElementById('signupForm').reset();

    setTimeout(() => {
      document.getElementById('successMessage').classList.add('hidden');
    }, 4000);
  }
});