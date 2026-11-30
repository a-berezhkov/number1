import { useState } from "react";
import "./App.css";
import UserCard from "./UserCard";

const usersArr = [
  {
    name: "Andrei",
    age: 27,
    role: "admin",
  },
  {
    name: "Kirill",
    age: 28,
    role: "user",
  },
];

function App() {
  const [users, setUsers] = useState(usersArr);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [role, setRole] = useState("");

  const create = (e) => {
    e.preventDefault();
    const newObj = {
      name,
      age,
      role,
    };

    setUsers((users) => [...users, newObj]);
  };

  return (
    <>
      <form onSubmit={create}>
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
        <input
          type="text"
          placeholder="age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        ></input>
        <input
          type="text"
          placeholder="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        ></input>
        <button type="submit">Create</button>
      </form>

      {users.map((user) => {
        return (
          <div key={user.name}>
            <UserCard user={user} setUsers={setUsers} />
          </div>
        );
      })}
    </>
  );
}

export default App;
