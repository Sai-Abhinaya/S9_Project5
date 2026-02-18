import Navbar from "./Navbar.jsx";
import './styles.css';

function Contact() {
  return (
    <div className="page">
      <Navbar />
      <div className="content">
        <h1>Contact Me</h1>
        <p>Feel free to reach out for collaborations or just to say hi!</p>
        <div className="contact-card">
          <img src="/img1.jpg" alt="Profile" className="profile-img" />
          <div className="profile-info">
            <p><strong>Name:</strong> Sai Abhinaya Gudivada</p>
            <p><strong>Email:</strong> 2500080059@kluniversity.in</p>
            <p><strong>Location:</strong> Vijayawada, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
