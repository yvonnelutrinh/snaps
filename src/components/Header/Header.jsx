import FilterButton from "../FilterButton/FilterButton";

export default function Header() {
  return (
    <section className="header">
      <h1 className="header__title">Snaps</h1>
      <FilterButton />
    </section>
  );
}
