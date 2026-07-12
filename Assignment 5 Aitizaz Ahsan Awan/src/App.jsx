// import React, { useState } from 'react'
import Home from "./Pages/Home.jsx";
import Posts from "./Pages/Posts.jsx";
import CreatePost from "./Pages/CreatePost.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar.jsx"
import "./App.css";

function App() {


  return (
    <div className="App">
      <Router>
        <NavBar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/createpost" element={<CreatePost />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;

   
    // useEffect(() => {
    //   const fetchUsers = async () => {
    //     try {
    //       const response = await fetch(
    //         "https://jsonplaceholder.typicode.com/users",
    //       );
    //       const data = await response.json();
    //       setUsers(data);
    //       setLoading(false);
    //     } catch (error) {
    //       setError(error.message);
    //       setLoading(false);
    //     }
    //   };
    //   fetchUsers();
    // }, []);

    // if (loading) {
    //   return <h2>Loading...</h2>;
    // }
    // if (error) {
    //   return <h2>{error}</h2>;
    // }