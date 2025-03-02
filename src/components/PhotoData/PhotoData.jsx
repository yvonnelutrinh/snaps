import heart from "../../assets/images/Like_Outline.svg";
import DateConverter from "../DateConverter/DateConverter";
import Tag from "../Tag/Tag";
import "./PhotoData.scss";

export default function PhotoData({
  tags,
  selectedFilters,
  likes,
  date,
  credit,
}) {
  return (
    <>
      <div className="photo-data">
        {tags && (
          <div
            className={
              likes
                ? "photo-data__tags photo-data__tags--details"
                : "photo-data__tags"
            }
          >
            {tags.map((tag, key) => (
              <Tag
                tag={tag}
                selected={selectedFilters && selectedFilters.includes(tag)}
                key={key}
                details={!selectedFilters && true}
              />
            ))}
          </div>
        )}
        {likes && (
          <div className="photo-data__details">
            <div className="photo-data__likes">
              <img src={heart} alt="heart icon outlined" />
              &nbsp;<p>{likes} likes</p>
            </div>
            <p className="photo-data__credit">Photo by &nbsp;{credit}</p>
            <p className="photo-data__date">
              <DateConverter epoch={date} />
            </p>
          </div>
        )}
      </div>
    </>
  );
}
