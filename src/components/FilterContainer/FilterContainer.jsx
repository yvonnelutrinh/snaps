import axios from "axios";
import { useEffect, useState } from "react";
import { API_KEY, BASE_URL } from "../../main";
import Tag from "../Tag/Tag";
import "./FilterContainer.scss";

export default function FilterContainer({
  selectedFilters,
  updateFilters,
  filterClicked,
}) {
  const [tags, setTags] = useState([
    "Loading...",
    "Loading...",
    "Loading...",
  ]);

  useEffect(() => {
    const getTags = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/tags?api_key=${API_KEY}`);
        setTags(response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    getTags();
  }, []);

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
