import { useContext, useState } from "react";
import UsersAPI from "../UsersApi";
import { AuthContext } from "../../../app/context/AuthContext";
import {
  setAccessToken,
  setRefreshToken,
  setStorageUser,
} from "../../../lib/userStorage";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(AuthContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      alert("Заполни все поля!");
      return;
    }

    const data = await UsersAPI.login(email, password);
    setStorageUser(data.user);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
    setUser(data.user);
  };

  return (
    <form onSubmit={onSubmitHandler}>
      <label htmlFor="email">Email </label>
      <input
        type="text"
        id="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      ></input>

      <label htmlFor="password">Password </label>
      <input
        type="password"
        id="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      ></input>

      <button type="submit">Login </button>
    </form>
  );
}

export default LoginForm;
