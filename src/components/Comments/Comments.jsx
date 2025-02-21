import axios from "axios";
import { BASE_URL, API_KEY } from "../../main";
import { useEffect, useState } from "react";
import CommentsForm from "../CommentForm/CommentForm";
import "./Comments.scss";

export default function Comments({ photoId }) {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const getComments = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos/${photoId}/comments?api_key=${API_KEY}`
        );
        const commentList = response.data.sort((commentA, commentB) =>
          commentA.timestamp < commentB.timestamp ? 1 : -1
      )
        setComments(commentList);
      } catch (error) {
        console.log("Error:", error);
      }
    };
    getComments();
  }, []);

  const postComment = async (name, comment) => {
    try {
      const newComment = await axios.post(
        `${BASE_URL}/photos/${photoId}/comments?api_key=${API_KEY}`,
        { name, comment }
      );
      setComments([newComment.data, ...comments])
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <>
      <CommentsForm photoId={photoId} postComment={postComment} />
      <div>
        <p>Comments: {comments.length}</p>
        {comments.map((comment, key) => (
          <div key={key}>
            <p>{comment.name}</p>
            <p>
              {new Date(comment.timestamp).toLocaleDateString("en-US", {
                month: "2-digit",
                day: "2-digit",
                year: "numeric",
              })}
            </p>
            <p>{comment.comment}</p>
          </div>
        ))}
      </div>
    </>
  );
}
