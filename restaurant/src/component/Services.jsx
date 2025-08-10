import React from "react";
import "./Services.css";

const services = [
  {
    title: "Fast Delivery",
    description: "Get your food delivered fresh & hot to your doorstep in minutes.",
    icon: "🚚"
  },
  {
    title: "Fresh Ingredients",
    description: "We use only the freshest ingredients to ensure great taste.",
    icon: "🥗"
  },
  {
    title: "24/7 Service",
    description: "We are open all day, every day for your cravings.",
    icon: "⏰"
  }
];

const Services = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">✨ Our Services</h2>
      <div className="row">
        {services.map((service, index) => (
          <div className="col-md-4 text-center" key={index}>
            <div className="service-card p-4 shadow-sm">
              <div className="service-icon">{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;