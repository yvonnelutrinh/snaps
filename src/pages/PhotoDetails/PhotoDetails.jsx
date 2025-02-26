import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Comments from "../../components/Comments/Comments";
import Header from "../../components/Header/Header";
import PhotoDetailsCard from "../../components/PhotoDetailsCard/PhotoDetailsCard";
import { BASE_URL } from "../../main";

export default function PhotoDetails() {
  const { photoId } = useParams();
  const [selectedPhoto, setSelectedPhoto] = useState({
    id: "loading...",
    likes: "Loading",
    photo: "",
    photoDescription: "Loading...",
    photographer: "Loading...",
    tags: ["Loading...", "Loading...", "Loading..."],
    timestamp: 0,
  });

  useEffect(() => {
    const getPhoto = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos/${photoId}`
        );
        setSelectedPhoto(response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    getPhoto();
  }, [photoId]);

  return (
    <>
      <Header />
      <PhotoDetailsCard photo={selectedPhoto} />
      <Comments photoId={photoId} />
    </>
  );
}
