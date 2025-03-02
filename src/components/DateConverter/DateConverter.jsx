export default function DateConverter({ epoch }) {
  return new Date(epoch).toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}
