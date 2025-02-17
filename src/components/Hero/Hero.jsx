import "./Hero.scss";

export default function Hero({ filterClicked }) {
  return (
    <section className="hero">
      <h2 className="hero__title">Our mission:</h2>
      <div
        className={
          filterClicked ? "hero__copy hero__copy--filter-open" : "hero__copy"
        }
      >
        <p className="hero__body">
          Provide photographers a space to share photos of the neighborhoods
          they cherish,
        </p>
        <em className="hero__body--italic">
          {" "}
          expressed in their unique style.
        </em>
      </div>
    </section>
  );
}
