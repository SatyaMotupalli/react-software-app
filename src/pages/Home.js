import React from 'react';

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to Our Software Company</h1>
      <p>We build innovative software solutions to help businesses grow.</p>
      
      {/* Existing content */}
      
      {/* New extra content */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>Expert Developers</li>
          <li>Cutting-edge Technologies</li>
          <li>24/7 Customer Support</li>
        </ul>
      </section>
      
      <section className="latest-projects">
        <h2>Our Latest Projects</h2>
        <div className="project-cards">
          <div className="project-card">
            <h3>Project Alpha</h3>
            <p>A cloud-based data analytics platform.</p>
          </div>
          <div className="project-card">
            <h3>Project Beta</h3>
            <p>Mobile app for real-time collaboration.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
