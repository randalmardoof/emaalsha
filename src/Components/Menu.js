import "./Menu.css";

export default function Menu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="menu-overlay">
      <div className="menu">
        <div className="menu-header">
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
          <h2 className="menu-logo">emaalsha</h2>
        </div>

        <ul className="menu-list">
          <li>الصفحة الرئيسية</li>
          <li>العبايات</li>
          <li>معلومات عنا</li>
        </ul>
      </div>
    </div>
  );
}
