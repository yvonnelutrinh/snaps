import axios from "axios";
import { useEffect, useState } from "react";
import "../../components/PhotoCard/PhotoCard.scss";
import { BASE_URL } from "../../main";
import Image from "../Image/Image";
import Loading from "../Loading/Loading";
import PhotoData from "../PhotoData/PhotoData";
import "./PhotoDetailsCard.scss";

export default function PhotoDetailsCard({ photoId }) {
  const [photo, setPhoto] = useState({});

  useEffect(() => {
    const getPhoto = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/photos/${photoId}`);
        setPhoto(response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    getPhoto();
  }, [photoId]);

  return !photo.id ? (
    <Loading />
  ) : (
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
          date={photo.timestamp}
          likes={photo.likes}
        />
      </div>
    </>
  );
}
