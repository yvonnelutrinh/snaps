import { useParams } from "react-router-dom";
import Comments from "../../components/Comments/Comments";
import Header from "../../components/Header/Header";
import PhotoDetailsCard from "../../components/PhotoDetailsCard/PhotoDetailsCard";

export default function PhotoDetails() {
  const { photoId } = useParams();

  return (
    <>
      <Header />
      <PhotoDetailsCard photoId={photoId} />
      <Comments photoId={photoId} />
    </>
  );
}
