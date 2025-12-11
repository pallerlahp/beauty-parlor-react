import React from 'react';

const ServiceCard = ({ service }) => {
  return (
    <div className="service-card">
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <div className="price">Price: ${service.price}</div>
    </div>
  );
};

export default ServiceCard;