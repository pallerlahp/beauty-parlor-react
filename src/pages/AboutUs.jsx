import React from 'react';
import '../styles/AboutUs.css';

const AboutUs = () => {
  return (
    <div className="aboutus-container">
      <h1>About Us</h1>
      <p>
        Welcome to our Beauty Parlor! We are passionate about helping you look and feel your best. Our experienced team offers a wide range of beauty services in a relaxing and friendly environment.
      </p>
      <h2>Our Mission</h2>
      <p>
        To provide high-quality beauty services with a personal touch, ensuring every client leaves feeling refreshed and confident.
      </p>
      <h2>Why Choose Us?</h2>
      <ul>
        <li>Experienced and certified professionals</li>
        <li>Modern, hygienic, and comfortable facilities</li>
        <li>Personalized care for every client</li>
        <li>Wide range of beauty and wellness services</li>
      </ul>
      <h2>Contact</h2>
      <p>
        Visit us or call to book your appointment. We look forward to serving you!
      </p>
    </div>
  );
};

export default AboutUs;
