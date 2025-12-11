import React from 'react';
import '../styles/Home.css';
import ServiceCard from '../components/ServiceCard';
import { services } from '../utils/data';

const Home = () => {
  return (
    <div className="home">
      <header className="home-header">
        <h1>Welcome to Our Beauty Parlor</h1>
        <p>Your beauty is our passion!</p>
      </header>
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-cards">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
      <footer className="home-footer">
        <p>Contact us for appointments and inquiries!</p>
      </footer>
    </div>
  );
};

export default Home;