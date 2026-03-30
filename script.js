function goLogin() {
  window.location.href = "login.html";
}

function login() {
  let role = document.getElementById("role").value;
  let pass = document.getElementById("pass").value;

  if(role === "student" && pass === "1234") {
    window.location.href = "home.html";
  }
  else if(role === "teacher" && pass === "admin123") {
    window.location.href = "admin.html";
  }
  else {
    alert("Wrong Password");
  }
}

function goPage(page) {
  window.location.href = page;
}

function openClass(cls) {
  localStorage.setItem("class", cls);
  window.location.href = "class-dashboard.html";
}

function addNews() {
  let news = document.getElementById("newsInput").value;
  let all = JSON.parse(localStorage.getItem("news")) || [];
  all.push(news);
  localStorage.setItem("news", JSON.stringify(all));
  alert("News Added");
}