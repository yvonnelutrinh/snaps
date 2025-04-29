import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../main";
import Loading from "../Loading/Loading";
import PhotoCard from "../PhotoCard/PhotoCard";
import "./Gallery.scss";

export default function Gallery({ filterClicked, selectedFilters }) {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const getPhotos = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/photos`);
        // defensive: ensure photos is always an array
        const photosArray = Array.isArray(response.data) ? response.data : [];
        setPhotos(photosArray);
      } catch (error) {
        console.error("Error:", error);
        setPhotos([]); // defensive: set to empty array on error
      }
    };
    getPhotos();
  }, []);

  return (
    <main
      className={filterClicked ? "gallery gallery--filter-open" : "gallery"}
    >
      {photos.length === 0 ? (
        <Loading />
      ) : (
        photos.map((photo) => {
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
        })
      )}
    </main>
  );
}
