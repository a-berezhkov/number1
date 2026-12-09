class UsersAPI {
  /**
   * Функция регистрация
   * @param {string} name
   * @param {string} email
   * @param {string} password
   * @returns User || undefined
   */
  static async register(name, email, password) {
    const res = await fetch(import.meta.env.VITE_BASE_URL + "auth/register", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });
    if (res.status === 201) {
      return await res.json();
    }
  }

  /**
   * Функция авторизации
   * @param {string} email
   * @param {string} password
   * @returns User || undefined
   */
  static async login(email, password) {
    const res = await fetch(import.meta.env.VITE_BASE_URL + "auth/login", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    if (res.status === 200) {
      return await res.json();
    }
  }

  static async refresh(refreshToken) {
    // TODO 
  }

  /**
   * Получить данные пользователя 
   * @returns User
   */
  static async me(){
    const res = await fetch(import.meta.env.VITE_BASE_URL + "auth/me")
    return await res.json()
  }
}

export default UsersAPI;
