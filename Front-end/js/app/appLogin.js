document
  .getElementById("loginForm")
  ?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      const response = await login(username, password);

      if (response.data.status === "success") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
      } else {
        alert(response.data.message || "فشل تسجيل الدخول");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert(
        "حدث خطأ في تسجيل الدخول: " +
        (error.response?.data?.message || error.message)
      );
    }
  });
