import React from "react";
import { Carousel } from "react-bootstrap";
import "./FoodCarousel.css";

const foodItems = [
  { name: "Margherita Pizza", img: "https://source.unsplash.com/800x500/?pizza" },
  { name: "Cheeseburger", img: "https://source.unsplash.com/800x500/?burger" },
  { name: "Sushi Platter", img: "https://source.unsplash.com/800x500/?sushi" },
  { name: "Pasta Alfredo", img: "https://source.unsplash.com/800x500/?pasta" },
  { name: "Caesar Salad", img: "https://source.unsplash.com/800x500/?salad" },
  { name: "Chocolate Cake", img: "https://source.unsplash.com/800x500/?cake" },
  { name: "Ice Cream Sundae", img: "https://source.unsplash.com/800x500/?icecream" },
  { name: "Tacos", img: "https://source.unsplash.com/800x500/?tacos" },
  { name: "Fried Chicken", img: "https://source.unsplash.com/800x500/?friedchicken" },
  { name: "Seafood Platter", img: "https://source.unsplash.com/800x500/?seafood" }
];

const FoodCarousel = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">🍽 Our Delicious Menu</h2>
      <Carousel fade interval={2500}>
        {foodItems.map((item, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100 food-img"
              src={item.img}
              alt={item.name}
            />
            <Carousel.Caption>
              <h3 className="food-title">{item.name}</h3>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default FoodCarousel;