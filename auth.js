function help() {
  console.log("Доступные команды:");
  console.log("  register('login', 'pass')");
  console.log("  login('login', 'pass')");
  console.log("  getProfile()");
  console.log("  logout()");
  console.log("  help()");
}

function register(login, password) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const userExists = users.some((user) => user.login === login);

  if (userExists) {
    console.error(`Ошибка: пользователь с логином "${login}" уже существует`);
    return;
  }

  users.push({
    login: login,
    password: password,
    role: "user"
  });

  localStorage.setItem("users", JSON.stringify(users));
  console.log(`Пользователь ${login} зарегистрирован`);
}

function login(login, password) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(
    (user) => user.login === login && user.password === password
  );

  if (!foundUser) {
    console.error("Ошибка: неверный логин или пароль");
    return;
  }

  localStorage.setItem("token", "logged_in");
  localStorage.setItem("currentUser", login);
  console.log(`Вход выполнен: ${login}`);
}

function getProfile() {
  const token = localStorage.getItem("token");
  if (!token) {
    console.error("Ошибка: пользователь не авторизован");
    return;
  }

  const currentLogin = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.login === currentLogin);

  if (!user) {
    console.error("Ошибка: данные пользователя не найдены");
    return;
  }

  console.log("Профиль пользователя:");
  console.log("Логин: " + user.login);
  console.log("Роль: " + user.role);
  return { login: user.login, role: user.role };
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("currentUser");
  console.log("Выход выполнен");
}