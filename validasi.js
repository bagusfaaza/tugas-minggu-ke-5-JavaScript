const form = document.getElementById("formValidasi");
const nama = document.getElementById("nama");
const email = document.getElementById("email");
const password = document.getElementById("password");

const errorNama = document.getElementById("error-nama");
const errorEmail = document.getElementById("error-email");
const errorPassword = document.getElementById("error-password");
const successMsg = document.getElementById("success");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // cegah submit default

  let valid = true;

  // Reset pesan error
  errorNama.textContent = "";
  errorEmail.textContent = "";
  errorPassword.textContent = "";
  successMsg.classList.add("hidden");

  // Validasi nama
  if (nama.value.trim() === "") {
    errorNama.textContent = "Nama harus diisi.";
    valid = false;
  }

  // Validasi email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email.value.trim() === "") {
    errorEmail.textContent = "Email harus diisi.";
    valid = false;
  } else if (!email.value.match(emailPattern)) {
    errorEmail.textContent = "Format email tidak valid. Contoh: nama@domain.com";
    valid = false;
  }

  // Validasi password
  if (password.value === "") {
    errorPassword.textContent = "Password harus diisi.";
    valid = false;
  } else if (password.value.length < 8) {
    errorPassword.textContent = "Password minimal 8 karakter.";
    valid = false;
  }

  // Jika semua valid
  if (valid) {
    successMsg.classList.remove("hidden");
    form.reset(); // kosongkan input setelah sukses
  }
});
