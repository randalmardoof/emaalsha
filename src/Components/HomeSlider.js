import React, { useEffect, useState } from "react";
import "./HomeSlider.css";

// الصور (حسب أسمائك)
import img1e from "../Images/img1e.jpeg";
import img2e from "../Images/img2e.jpeg";
import img3e from "../Images/img3e.jpeg";

import img5e from "../Images/img5e.jpeg";
import img6e from "../Images/img6e.jpeg";
import img7e from "../Images/img7e.jpeg";
import img8e from "../Images/img8e.jpeg";
import img9e from "../Images/img9e.jpeg";
import img10e from "../Images/img10e.jpeg";
import img11e from "../Images/img11e.jpeg";
import img12e from "../Images/img12e.jpeg";
import img13e from "../Images/img13e.jpeg";

const images = [
  img1e,
  img2e,
  img3e,

  img5e,
  img6e,
  img7e,
  img8e,
  img9e,
  img10e,
  img11e,
  img12e,
  img13e,
];

export default function HomeSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000); // ⏱️ كل 6 ثواني

    return () => clearInterval(timer);
  }, []);

  const left = (index + images.length - 1) % images.length;
  const center = index;
  const right = (index + 1) % images.length;

  return (
    <div className="triple-slider">
      <img src={images[left]} className="slide side" alt="" />
      <img src={images[center]} className="slide center" alt="" />
      <img src={images[right]} className="slide side" alt="" />
    </div>
  );
}
