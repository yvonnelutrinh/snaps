import Image from "../Image/Image";
import PhotoData from "../PhotoData/PhotoData";
import "./PhotoCard.scss";

export default function PhotoCard({ filterClicked, photo, selectedFilters }) {
  return (
    <>
      <div
        className={
          filterClicked ? "photo-card photo-card--filter-open" : "photo-card"
        }
      >
        <Image
          source={photo.photo}
          credit={photo.photographer}
          alt={photo.photoDescription}
          id={photo.id}
          link={true}
        />
        <PhotoData tags={photo.tags} selectedFilters={selectedFilters} />
      </div>
    </>
  );
}
