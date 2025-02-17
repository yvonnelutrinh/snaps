import tags from "../../data/tags.json";

export default function FilterContainer({
  selectedFilters,
  updateFilters,
  filterClicked,
}) {
  return (
    <div className={filterClicked ? "filters" : "filters--closed"}>
      <h2 className="filters__title">Filters</h2>
      <div className="filters__tags">
        {tags.map((tag, key) =>
          selectedFilters.includes(tag) ? (
            <button
              onClick={() => updateFilters(tag)}
              className="tag tag--filter-clicked"
              key={key}
            >
              {tag}
            </button>
          ) : (
            <button
              onClick={() => updateFilters(tag)}
              className="tag tag--filter"
              key={key}
            >
              {tag}
            </button>
          )
        )}
      </div>
    </div>
  );
}
