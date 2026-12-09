import { useState } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  clearUserStorage,
  getStorageUser,
  setAccessToken,
  setRefreshToken,
  setStorageUser,
} from "../../lib/userStorage";

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStorageUser());

  const login = (data) => {
    setStorageUser(data.user);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
    setUser(data.user);
  };

  const logout = () => {
    setUser(null); // очищаем состояние
    clearUserStorage(); // удаляем user, accessToken, refreshToken из localstorage
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {/* //  Все приложение должно быть тут  = children */}
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
