let savedBooks = [];

const logo = document.getElementById("logo");

logo.addEventListener("click", function() {
  alert("Anda menemukan Harta karun");
});

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username.trim() === "" || password.trim() === "") {
    document.getElementById("loginMessage").textContent =
      "Nama pengguna dan password harus diisi!";
    return;
  }

  document.getElementById("loginSection").hidden = true;
  document.getElementById("bookSection").hidden = false;
  tampilkanBuku();
}

function saveBook(title) {
  if (savedBooks.includes(title)) {
    alert("Buku sudah tersimpan!");
    return;
  }

  savedBooks.push(title);
  tampilkanBuku();

  alert(title + " berhasil disimpan!");
}

function tampilkanBuku() {
  const list = document.getElementById("savedBooks");
  list.innerHTML = "";

  savedBooks.forEach(function(book, index) {
    const li = document.createElement("li");
    li.textContent = book + " ";

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.style.background = "#dc2626";
    hapus.style.marginLeft = "10px";

    hapus.onclick = function() {
      savedBooks.splice(index, 1);
      tampilkanBuku();
    };

    li.appendChild(hapus);
    list.appendChild(li);
  });
}

function logout() {
  document.getElementById("loginSection").hidden = false;
  document.getElementById("bookSection").hidden = true;

  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("loginMessage").textContent = "";
}
