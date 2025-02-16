import Credit from "../Credit/Credit";
import placeholderImage from "../../assets/images/Arrow.svg"; //using placeholder stock photography now

export default function Image(){
    return (
        <div className="photo-card__img-wrapper">
        <img className="photo-card__img" src="https://images.pexels.com/photos/30442348/pexels-photo-30442348/free-photo-of-historic-cityscape-of-catania-sicily.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="photo placeholder" />
        <Credit />
        </div>
    )
}   