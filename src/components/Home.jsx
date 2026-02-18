import Navbar from "./Navbar.jsx";
import './styles.css';

function Home() {
  return (
    <div className="page">
      <Navbar />
      <div className="content">
        <h1>Welcome to My Hobbies Portfolio</h1>
        <p>I love coding, music, painting, and exploring new ideas!</p>
      </div>
    </div>
  );
}

export default Home;


