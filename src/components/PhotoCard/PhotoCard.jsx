import Image from "../Image/Image";
import TagsContainer from "../TagsContainer/TagsContainer";

export default function PhotoCard() {
  return (
    <>
      <div className="photo-card">
        <Image />
        <TagsContainer />
      </div>
    </>
  );
}
