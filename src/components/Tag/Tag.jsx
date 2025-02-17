export default function Tag() {
  return (
    <>
      <div className="tag">
        <p className="tag__copy">New York</p>
      </div>
      <div className="tag tag--filled">
        <p className="tag__copy">Bridge</p>
      </div>
      <div className="tag tag--clickable">
        <p className="tag__copy">Skyline</p>
      </div>
      <div className="tag tag--clicked">
        <p className="tag__copy">Cars</p>
      </div>
    </>
  );
}
