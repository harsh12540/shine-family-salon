// src/pages/Services.jsx
import React from "react";
import "./Services.css"; // import the stylesheet
import Hair from "../assets/hair.jpg";
import Nail from "../assets/nail.jpg";
import Skincare from "../assets/skincare.jpg";
import Makeup from "../assets/makeup.jpg";
import Massage from "../assets/massage.jpg";

const serviceData = [
  {
    title: "Hair Styling",
    image: Hair,
    description:
      "Experience the latest trends in hair styling with our expert stylists.",
    price: "$50",
  },
  {
    title: "Nail Art",
    image: Nail,
    description: "Get stunning nails with our creative nail art services.",
    price: "$30",
  },
  {
    title: "Skincare Treatments",
    image: Skincare,
    description:
      "Revitalize your skin with our personalized skincare treatments.",
    price: "$70",
  },
  {
    title: "Makeup Services",
    image: Makeup,
    description: "Enhance your beauty with our professional makeup services.",
    price: "$40",
  },
  {
    title: "Massage Therapy",
    image: Massage,
    description: "Relax and unwind with our therapeutic massage services.",
    price: "$60",
  },
];

const Services = () => {
  return (
    <div className="services-page">
      <div className="services-container">
        <h1 className="services-heading">Our Services</h1>
        <div className="services-grid">
          {serviceData.map((service, index) => (
            <div className="service-card" key={index}>
              <img
                src={service.image}
                alt={service.title}
                className="service-image"
              />
              <div className="service-info">
                <h2 className="service-title">{service.title}</h2>
                <p className="service-description">{service.description}</p>
                <p className="service-price">Price: {service.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
