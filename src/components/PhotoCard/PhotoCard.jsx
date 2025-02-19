import Image from "../Image/Image";
import TagsContainer from "../TagsContainer/TagsContainer";
import "./PhotoCard.scss";
import { BASE_URL, API_KEY } from "../../main";
import axios from "axios";
import { useEffect, useState } from "react";

export default function PhotoCard({ filterClicked, photo, selectedFilters }) {
  const [selectedPhoto, setSelectedPhoto] = useState(photo);

  useEffect(() => {
    const getPhoto = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos/${photo.id}?api_key=${API_KEY}`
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
      <div
        className={
          filterClicked ? "photo-card photo-card--filter-open" : "photo-card"
        }
      >
        <Image
          source={selectedPhoto.photo}
          credit={selectedPhoto.photographer}
          alt={selectedPhoto.photoDescription}
        />
        <TagsContainer tags={selectedPhoto.tags} selectedFilters={selectedFilters} />
      </div>
    </>
  );
}
