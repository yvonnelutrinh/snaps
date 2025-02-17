import PhotoCard from "../PhotoCard/PhotoCard";
import photos from "../../data/photos.json";
import "./Main.scss";

export default function Main({ filterClicked, selectedFilters }) {
  return (
    <main className={filterClicked ? "main main--filter-open" : "main"}>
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
