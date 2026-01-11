import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "./Headers.css";

function Headers() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="menu" onClick={() => setMenuOpen(true)}>
          &#9776;
        </div>

        <div className="logo">emaalsha</div>

        <div className="icons">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="8" r="3" />
            <path d="M4 20c0-4 16-4 16 0" />
          </svg>
          <FontAwesomeIcon icon={faBagShopping} className="bagIcon" />
        </div>
      </header>

      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}>
          <aside className="menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="menu-top">
              <button className="close-btn" onClick={() => setMenuOpen(false)}>
                ✕
              </button>
            </div>

            <div className="menu-brand">emaalsha</div>

            {/* عناصر على شكل Bar منفصلة */}
            <button className="menu-item" onClick={() => goTo("/")}>
              الصفحة الرئيسية
            </button>

            <button className="menu-item" onClick={() => goTo("/abayas")}>
              العبايات
            </button>

            <button className="menu-item" onClick={() => goTo("/about")}>
              معلومات عنا
            </button>
          </aside>
        </div>
      )}
    </>
  );
}

export default Headers;
