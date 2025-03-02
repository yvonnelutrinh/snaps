import axios from "axios";
import { useRef, useState } from "react";
import { BASE_URL } from "../../main";
import "./CommentForm.scss";

export default function Commentsform({ setComments, photoId }) {
  const postComment = async (name, comment) => {
    try {
      const newComment = await axios.post(
        `${BASE_URL}/photos/${photoId}/comments`,
        { name, comment }
      );
      if (newComment.data.comment) {
        // re-fetches comments (in case someone else made a comment)
        const response = await axios.get(
          `${BASE_URL}/photos/${photoId}/comments`
        );
        const commentList = response.data.sort((commentA, commentB) =>
          commentA.timestamp < commentB.timestamp ? 1 : -1
        );
        setComments(commentList);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const [formValues, setFormValues] = useState({
    name: "",
    comment: "",
  });

  // active state to track when users are on the input
  const [active, setActive] = useState({
    name: false,
    comment: false,
  });

  //touched state to track whether users have interacted with input
  const [touched, setTouched] = useState({
    name: false,
    comment: false,
  });

  const handleOnFocus = (event) => {
    const { name } = event.target;
    setActive((prev) => ({ ...prev, [name]: true }));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value });
  };

  // clean input values and active state when user clicks away
  const handleInputBlur = (event) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value.trim() });
    setActive((prev) => ({ ...prev, [name]: false }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  // Refs to focus on invalid fields
  const nameRef = useRef(null);
  const commentRef = useRef(null);

  // validation functions
  const validateName = (name) => name.length > 0;
  const validateComment = (comment) => comment.length > 0;

  const isFieldValid = (name) => {
    switch (name) {
      case "name":
        return validateName(formValues.name);
      case "comment":
        return validateComment(formValues.comment);
      default:
        return true;
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    if (isFieldValid("name") && isFieldValid("comment")) {
      postComment(formValues.name, formValues.comment);
      alert("Comment submitted");
      setFormValues({
        name: "",
        comment: "",
      });
      setTouched({ name: false, comment: false });
    } else {
      alert("Comment submission failed, there is an error in your input");

      if (!isFieldValid("name")) {
        nameRef.current.focus();
        setActive((prev) => ({ ...prev, name: true }));
      } else if (!isFieldValid("comment")) {
        commentRef.current.focus();
        setActive((prev) => ({ ...prev, comment: true }));
      }
    }
  };
  return (
    <>
      <form onSubmit={handleFormSubmit} className="form">
        <label className="form__label">
          Name{" "}
          <input
            type="text"
            name="name"
            onChange={handleInputChange}
            onFocus={handleOnFocus}
            value={formValues.name}
            onBlur={handleInputBlur}
            className={`form__input ${active.name ? "form__input--active" : ""}
              ${
                !isFieldValid("name") && touched.name
                  ? "form__input--error"
                  : ""
              }`}
            ref={nameRef}
          />
        </label>
        <label className="form__label">
          Comment{" "}
          <textarea
            type="textarea"
            name="comment"
            onChange={handleInputChange}
            onFocus={handleOnFocus}
            value={formValues.comment}
            onBlur={handleInputBlur}
            className={`form__input form__input--long ${
              active.comment ? "form__input--active" : ""
            }
              ${
                !isFieldValid("comment") && touched.comment
                  ? "form__input--error"
                  : ""
              }`}
            ref={commentRef}
          />
        </label>
        <button type="submit" className="form__button">
          Submit
        </button>
      </form>
    </>
  );
}
