import "./Tag.scss";

export default function Tag({ tag, selected, clicked, updateFilters }) {
  return updateFilters ? (
    <button
      onClick={() => updateFilters(tag)}
      className={clicked ? "tag tag--filter-clicked" : "tag tag--filter"}
    >
      {tag}
    </button>
  ) : (
    <>
      <div className={selected ? "tag tag--selected" : "tag"}>
        <p className="tag__copy">{tag}</p>
      </div>
    </>
  );
}
