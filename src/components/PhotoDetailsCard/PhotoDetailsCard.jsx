import Image from "../Image/Image";
import PhotoData from "../PhotoData/PhotoData";
import "../../components/PhotoCard/PhotoCard.scss";
import "./PhotoDetailsCard.scss";

export default function PhotoDetailsCard({ photo }) {
  return (
    <>
      <div className="photo-card photo-card--details">
        <Image
          source={photo.photo}
          id={photo.id}
          alt={photo.photoDescription}
        />
        <PhotoData
          tags={photo.tags}
          credit={photo.photographer}
          date={new Date(photo.timestamp).toLocaleDateString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
          })}
          likes={photo.likes}
        />
      </div>
    </>
  );
}
