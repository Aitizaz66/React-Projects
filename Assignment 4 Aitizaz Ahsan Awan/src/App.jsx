import { useState, useEffect } from "react";
import "./App.css";
import UserCard from "./components/UserCard";
import UserForm from "./components/UserForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>{error}</h2>;
  }

  const removeUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const filterUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  const addUser = (newUser) => {
    setUsers([...users, newUser]);
  };
  return (
    <div>
      {" "}
      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
      <h3>Users</h3>
      <div className="users-container">
        {filterUsers.map((user) => {
          return <UserCard key={user.id} user={user} onRemove={removeUser} />;
        })}
      </div>
      <UserForm onAddUser={addUser} />
    </div>
  );
}

export default App;
