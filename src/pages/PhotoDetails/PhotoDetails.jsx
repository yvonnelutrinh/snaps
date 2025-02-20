import { useParams } from "react-router-dom";
import PhotoCard from "../../components/PhotoCard/PhotoCard";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL, API_KEY } from "../../main";
import Comments from "../../components/Comments/Comments";

export default function PhotoDetails() {
  const { photoId } = useParams();
  const [selectedPhoto, setSelectedPhoto] = useState({});

  useEffect(() => {
    const getPhoto = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos/${photoId}?api_key=${API_KEY}`
        );
        setSelectedPhoto(response.data);
      } catch (error) {
        console.log("Error:", error);
      }
    };
    getPhoto();
  }, []);

  return (
    <>
      <PhotoCard photo={selectedPhoto} />
      <Comments photoId={photoId}/>
    </>
  );
}
