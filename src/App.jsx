import "./App.scss";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import { useState } from "react";
import HomePage from "./pages/HomePage/HomePage";
import PhotoDetails from "./pages/PhotoDetails/PhotoDetails";
import { BrowserRouter, Route, Routes } from "react-router-dom";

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
    <BrowserRouter>
      <Header
        filterClicked={filterClicked}
        setFilterClicked={setFilterClicked}
      />
      <Routes>
        <Route
          path=""
          element={
            <HomePage
              selectedFilters={selectedFilters}
              updateFilters={updateFilters}
              filterClicked={filterClicked}
            />
          }
        />
        <Route path="/photos/:photoId" element={<PhotoDetails />} />
        <Route path="*" element={<div><p>Page does not exist!</p></div>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
