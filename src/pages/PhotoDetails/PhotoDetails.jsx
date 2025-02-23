import { useParams } from "react-router-dom";
import PhotoDetailsCard from "../../components/PhotoDetailsCard/PhotoDetailsCard";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL, API_KEY } from "../../main";
import Comments from "../../components/Comments/Comments";
import Header from "../../components/Header/Header";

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
          `${BASE_URL}/photos/${photoId}?api_key=${API_KEY}`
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
