// import React, { use, useState } from "react";

import { use, useState } from "react";
import { Link } from "react-router";

const Users = ({ usersPromise }) => {
  const initialUsers = use(usersPromise);
  const [users, setUsers] = useState(initialUsers);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newUser = { name, email };

    // save this user data to the database (via server)
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after saving user", data);
        if (data.insertedId) {
          // database er id soho new user id set kore sate ee set kora
          newUser._id = data.insertedId;
          const newUsers = [...users, newUser];
          setUsers(newUsers);
          alert("user added successfully");
          e.target.reset();
        }
      });
  };

  const handleDeleteUser = (id) => {
    console.log("delete a user", id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after delete", data);
        alert('user delete successfully')
        const remaining = users.filter(user => user._id !== id);
        setUsers(remaining)
      });
  };

  return (
    <div>
      <h2>Users : {users.length} </h2>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" />
        <br />
        <input type="submit" name="" id="" value="Add User" />
      </form>
      <p>----------</p>
      <div>
        {users.map((user) => (
          <p key={user._id}>
            {user.name} : {user.email}
            <Link to={`/users/${user._id}`}>Details</Link>
            <Link to={`/update/${user._id}`}>Edit</Link>
            <button onClick={() => handleDeleteUser(user._id)}>x</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
