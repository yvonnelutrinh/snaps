export default function Tag({ tag, selected }) {
  return (
    <>
      <div className={selected ? "tag tag--selected" : "tag"}>
        <p className="tag__copy">{tag}</p>
      </div>
    </>
  );
}
