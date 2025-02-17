import tags from "../../data/tags.json";
import Tag from "../Tag/Tag";
import "./FilterContainer.scss";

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
            <Tag clicked tag={tag} updateFilters={updateFilters} key={key} />
          ) : (
            <Tag tag={tag} updateFilters={updateFilters} key={key} />
          )
        )}
      </div>
    </div>
  );
}
