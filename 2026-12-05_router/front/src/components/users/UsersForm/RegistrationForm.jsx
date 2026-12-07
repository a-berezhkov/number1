import { useContext, useState } from "react";
import UsersAPI from "../UsersApi";
import { AuthContext } from "../../../app/context/AuthContext";
import {
  setAccessToken,
  setRefreshToken,
  setStorageUser,
} from "../../../lib/userStorage";

import {useNavigate} from 'react-router'

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rpassword, setRpassword] = useState("");

  const { setUser } = useContext(AuthContext);

  const  navigate = useNavigate() 

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      alert("Заполни все поля!");
      return;
    }

    if (password !== rpassword) {
      alert("Пароли не совпадают!");
      return;
    }

    const data = await UsersAPI.register(name, email, password);
    setStorageUser(data.user);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
    setUser(data.user);

    navigate("/")

  };

  return (
    <form onSubmit={onSubmitHandler}>
      <label htmlFor="name">Name </label>
      <input
        type="text"
        id="name"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>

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

      <label htmlFor="rpassword">Repeat password </label>
      <input
        type="password"
        id="rpassword"
        placeholder="Repeat password"
        value={rpassword}
        onChange={(e) => setRpassword(e.target.value)}
      ></input>

      <button type="submit">Registration </button>
    </form>
  );
}

export default RegistrationForm;
