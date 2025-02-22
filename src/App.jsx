import "./App.scss";
import Footer from "./components/Footer/Footer";
import { useState } from "react";
import HomePage from "./pages/HomePage/HomePage";
import PhotoDetails from "./pages/PhotoDetails/PhotoDetails";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ErrorPage from "./pages/ErrorPage/ErrorPage";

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
      <ScrollToTop />
      <Routes>
        <Route
          path=""
          element={
            <HomePage
              selectedFilters={selectedFilters}
              updateFilters={updateFilters}
              filterClicked={filterClicked}
              setFilterClicked={setFilterClicked}
            />
          }
        />
        <Route path="/photo/:photoId" element={<PhotoDetails />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
