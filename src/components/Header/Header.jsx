import FilterButton from "../FilterButton/FilterButton";
import "./Header.scss";

export default function Header({ filterClicked, setFilterClicked }) {
  return (
    <section className="header">
      <h1 className="header__title">Snaps</h1>
      <FilterButton
        filterClicked={filterClicked}
        setFilterClicked={setFilterClicked}
      />
    </section>
  );
}
