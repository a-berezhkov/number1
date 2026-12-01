import React from "react";

function UserCard({ user , setUsers}) {
  return (
    <>
      <h2>{user.name} </h2>
      <p>{user.age}</p>

      <button onClick={() => {
        // TODO DELETE
        //                           {name: "Adrei"} => "Andrei" !== "Andrei"
        setUsers(users => users.filter(userInArr => user.name !== userInArr.name))
        // нам надо оставить все кроме той, где имена совпадают
      }}>Delete</button>
    </>
  );
}

export default UserCard;
