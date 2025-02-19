import axios from "axios";
import { BASE_URL, API_KEY } from "../../main";
import { useEffect, useState } from "react";

export default function Comments() {
  const photoId = "7cf76704-9508-4632-8077-caec02d1929e"; // temporary placeholder id for comments
  const [comments, setComments] = useState([]);
  useEffect(() => {
    const getComments = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos/${photoId}/comments?api_key=${API_KEY}`
        );
        setComments(response.data);
      } catch (error) {
        console.log("Error:", error);
      }
    };
    getComments();
  }, []);

  const postComment = async (author, comment) => {
    try {
      const newComment = await axios.post(
        `${BASE_URL}/photos/${photoId}/comments?api_key=${API_KEY}`,
        { name: author, comment: comment }
      );
    } catch (error) {
      console.log("Error:", error);
    }
  };
  // call postComment(); upon comment form submit

  return (
    <>
      {comments.map((comment) => {
        return <div>{comment.comment}</div>;
      })}
    </>
  );
}
