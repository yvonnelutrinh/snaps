import "./App.scss";
import FilterContainer from "./components/FilterContainer/FilterContainer";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Main from "./components/Main/Main";

function App() {
  return (
    <>
      <Header />
      <div>
        <FilterContainer />
        <div>
          <Hero />
          <Main />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
