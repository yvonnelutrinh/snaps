import BackButton from "../BackButton/BackButton";
import FilterButton from "../FilterButton/FilterButton";
import "./Header.scss";
import { Link } from "react-router-dom";

export default function Header({ filterClicked, setFilterClicked }) {
  return (
    <section className="header">
      <Link to="/">
        <h1 className="header__title">Snaps</h1>
      </Link>
      {setFilterClicked ? <FilterButton
        filterClicked={filterClicked}
        setFilterClicked={setFilterClicked}
      /> : <BackButton />}

    </section>
  );
}
