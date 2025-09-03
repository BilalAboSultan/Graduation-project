// تسجيل الخروج
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
