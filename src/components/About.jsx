import Navbar from "./Navbar.jsx";
import './styles.css';

function About() {
  return (
    <div className="page">
      <Navbar />
      <div className="content">
        <h1>About Me</h1>
        <p>I'm someone who enjoys creating, learning, and sharing ideas.</p>
        <p>My favorite hobbies include coding, drawing, and music.</p>
      </div>
    </div>
  );
}

export default About;
