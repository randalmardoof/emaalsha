import "./MarqueeBar.css";

export default function MarqueeBar() {
  const repeatCount = 40;

  const items = Array.from({ length: repeatCount }, (_, i) => (
    <span className="marqueeItem" key={i}>
      NEW EMAALSHA
    </span>
  ));

  return (
    <div className="marqueeWrap">
      <div className="marqueeTrack">
        <div className="marqueeRow">{items}</div>
        <div className="marqueeRow" aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  );
}
