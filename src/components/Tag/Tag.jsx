import "./Tag.scss";

export default function Tag({
  tag,
  selected,
  clicked,
  updateFilters,
  details,
}) {
  return updateFilters ? (
    <button
      onClick={() => updateFilters(tag)}
      className={clicked ? "tag tag--filter-clicked" : "tag tag--filter"}
    >
      {tag}
    </button>
  ) : (
    <>
      <div
        className={
          details ? "tag tag--details" : (selected ? "tag tag--selected" : "tag")
        }
      >
        <p className="tag__copy">{tag}</p>
      </div>
    </>
  );
}
