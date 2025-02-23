import { useState } from "react";
import FilterContainer from "../../components/FilterContainer/FilterContainer";
import Gallery from "../../components/Gallery/Gallery";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import "./HomePage.scss";

export default function HomePage() {
  const [filterClicked, setFilterClicked] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);

  function updateFilters(tag) {
    if (selectedFilters.includes(tag)) {
      setSelectedFilters([]);
    } else {
      setSelectedFilters([tag]);
    }
  }
  return (
    <>
      <Header
        filterClicked={filterClicked}
        setFilterClicked={setFilterClicked}
      />
      <div className="content">
        <FilterContainer
          selectedFilters={selectedFilters}
          updateFilters={updateFilters}
          filterClicked={filterClicked}
        />
        <div className="content__hero-gallery">
          <Hero filterClicked={filterClicked} />
          <Gallery
            filterClicked={filterClicked}
            selectedFilters={selectedFilters}
          />
        </div>
      </div>
    </>
  );
}
