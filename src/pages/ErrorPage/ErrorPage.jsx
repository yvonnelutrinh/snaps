import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <>
      Page does not exist!{" "}
      <Link to="/">Return to home page.</Link>
    </>
  );
}
