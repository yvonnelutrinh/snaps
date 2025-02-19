import "./App.scss";
import FilterContainer from "./components/FilterContainer/FilterContainer";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Main from "./components/Main/Main";
import { useState } from "react";
import Comments from "./components/Comments/Comments";

function App() {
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
    <Comments />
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
        <div className="content__hero-main">
          <Hero filterClicked={filterClicked} />
          <Main
            filterClicked={filterClicked}
            selectedFilters={selectedFilters}
          />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
