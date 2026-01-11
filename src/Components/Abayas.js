import React from "react";
import "./Abayas.css";

import abaya1 from "../Images/img16e.jpeg";
import abaya2 from "../Images/img2e.jpeg";
import abaya3 from "../Images/img17e.jpeg";
import abaya4 from "../Images/img15e.jpeg";
import abaya5 from "../Images/img18e.jpeg";

export default function Abayas() {
  const abayas = [
    { img: abaya1, name: "Abaya 1", price: "45.000 OMR" },
    { img: abaya2, name: "Abaya 2", price: "34.000 OMR" },
    { img: abaya3, name: "Abaya 3", price: "39.000 OMR" },
    { img: abaya4, name: "Abaya 4", price: "42.000 OMR" },
    { img: abaya5, name: "Abaya 5", price: "37.000 OMR" },
  ];

  return (
    <div className="abayasPage" dir="rtl">
      <div className="abayasContainer">
        <h1 className="abayasTitle">EMAALSHA ABAYAS</h1>

        <div className="abayasGrid">
          {abayas.map((item, index) => (
            <div className="abayaCard" key={index}>
              <div className="abayaImgWrap">
                <img src={item.img} alt={item.name} />
              </div>

              <div className="abayaInfo">
                <div className="abayaName">{item.name}</div>
                <div className="abayaPrice">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
