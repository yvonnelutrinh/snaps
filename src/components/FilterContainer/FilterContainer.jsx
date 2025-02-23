import Tag from "../Tag/Tag";
import "./FilterContainer.scss";
import { BASE_URL, API_KEY } from "../../main";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

export default function FilterContainer({
  selectedFilters,
  updateFilters,
  filterClicked,
}) {
  const [tags, setTags] = useState([]);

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
