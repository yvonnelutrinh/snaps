import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../main";
import Loading from "../Loading/Loading";
import Tag from "../Tag/Tag";
import "./FilterContainer.scss";

export default function FilterContainer({
  selectedFilters,
  updateFilters,
  filterClicked,
}) {
  const [tags, setTags] = useState([]);

  useEffect(() => {
    const getTags = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/tags`);
        // ensure tags is always an array
        const tagsArray = Array.isArray(response.data) ? response.data : [];
        setTags(tagsArray);
      } catch (error) {
        console.error("Error:", error);
        setTags([]); // defensive: set to empty array on error
      }
    };
    getTags();
  }, []);

  return (
    <div className={filterClicked ? "filters" : "filters--closed"}>
      <h2 className="filters__title">Filters</h2>
      <div className="filters__tags">
        {tags.length === 0 ? (
          <Loading />
        ) : (
          tags.map((tag, key) =>
            selectedFilters.includes(tag) ? (
              <Tag clicked tag={tag} updateFilters={updateFilters} key={key} />
            ) : (
              <Tag tag={tag} updateFilters={updateFilters} key={key} />
            )
          )
        )}
      </div>
    </div>
  );
}
