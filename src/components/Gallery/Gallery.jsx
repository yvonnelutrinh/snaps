import PhotoCard from "../PhotoCard/PhotoCard";
import "./Gallery.scss";
import axios from "axios";
import { BASE_URL, API_KEY } from "../../main";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Gallery({ filterClicked, selectedFilters }) {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const getPhotos = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos?api_key=${API_KEY}`
        );
        setPhotos(response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    getPhotos();
  }, []);

  return (
    <main
      className={filterClicked ? "gallery gallery--filter-open" : "gallery"}
    >
      {photos.map((photo) => {
        if (selectedFilters.length === 0) {
          return (
            <PhotoCard
              filterClicked={filterClicked}
              photo={photo}
              selectedFilters={selectedFilters}
              key={photo.id}
            />
          );
        } else {
          const photoTagsSelected = photo.tags.filter((tag) =>
            selectedFilters.includes(tag)
          );

          if (photoTagsSelected.length > 0) {
            return (
              <PhotoCard
                filterClicked={filterClicked}
                photo={photo}
                selectedFilters={selectedFilters}
                key={photo.id}
              />
            );
          }
        }
      })}
    </main>
  );
}
