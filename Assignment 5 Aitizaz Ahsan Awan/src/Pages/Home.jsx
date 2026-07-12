import { useNavigate } from "react-router-dom";
import "../App.css";
const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="Home">
      <h1>Post Feed App</h1>
      <p>View posts and create your own posts.</p>
      <button onClick={() => navigate("/posts")}>View Posts</button>
    </div>
  );
};
export default Home;
