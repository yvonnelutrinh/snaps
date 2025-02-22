import FilterContainer from "../../components/FilterContainer/FilterContainer";
import Hero from "../../components/Hero/Hero";
import Gallery from "../../components/Gallery/Gallery";
import "./HomePage.scss";
import Header from "../../components/Header/Header";

export default function HomePage({
  selectedFilters,
  updateFilters,
  filterClicked,
  setFilterClicked,
}) {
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
