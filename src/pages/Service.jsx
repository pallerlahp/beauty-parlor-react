import React from 'react';
import '../styles/Service.css';

const services = [
  {
    name: 'Haircut',
    description: 'Professional haircut services for men, women, and children.',
    price: '$25',
  },
  {
    name: 'Facial',
    description: 'Relaxing facial treatments to rejuvenate your skin.',
    price: '$50',
  },
  {
    name: 'Manicure & Pedicure',
    description: 'Nail care services including manicure and pedicure.',
    price: '$30',
  },
  {
    name: 'Bridal Makeup',
    description: 'Special bridal makeup packages for your big day.',
    price: '$120',
  },
];

const Service = () => {
  return (
    <div className="service-container">
      <h1>Our Services</h1>
      <div className="service-list">
        {services.map((service, idx) => (
          <div className="service-card" key={idx}>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <div className="price">Price: {service.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
