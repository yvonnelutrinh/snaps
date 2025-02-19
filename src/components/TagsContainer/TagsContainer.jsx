import Tag from "../Tag/Tag";
import "./TagsContainer.scss";

export default function TagsContainer({ tags, selectedFilters }) {
  return (
    <div className="tags">
      {tags && tags.map((tag, key) => (
        <Tag tag={tag} selected={selectedFilters && selectedFilters.includes(tag)} key={key} />
      ))}
    </div>
  );
}
