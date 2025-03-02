import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../main";
import CommentForm from "../CommentForm/CommentForm";
import DateConverter from "../DateConverter/DateConverter";
import Loading from "../Loading/Loading";
import "./Comments.scss";

export default function Comments({ photoId }) {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const getComments = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/photos/${photoId}/comments`
        );
        const commentList = response.data.sort((commentA, commentB) =>
          commentA.timestamp < commentB.timestamp ? 1 : -1
        );
        setComments(commentList);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    getComments();
  }, []);

  return (
    <>
      <CommentForm setComments={setComments} photoId={photoId} />
      <div className="comments">
        <h2 className="comments__counter">
          {comments.length}{" "}
          {comments.length > 1 || comments.length === 0
            ? "Comments"
            : "Comment"}
        </h2>
        {comments.length === 0 ? (
          <Loading />
        ) : (
          comments.map((comment, key) => (
            <div key={key} className="comments__entry">
              <div className="comments__header">
                <p>{comment.name}</p>
                <p>
                  <DateConverter epoch={comment.timestamp} />
                </p>
              </div>
              <p className="comments__content">{comment.comment}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}
