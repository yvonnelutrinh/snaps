import { useState } from "react";
import "./CommentForm.scss";

//TODO: form submit console: [Violation] 'submit' handler took 1519ms

export default function Commentsform({ photoId, postComment }) {

  const [formValues, setFormValues] = useState({
    name: "",
    comment: "",
  });

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (isFormValid()) {
      postComment(formValues.name, formValues.comment);
      alert("Comment submitted"); // if form is valid, postComment to api
      setFormValues({
        name: "",
        comment: "",
      });
    } else {
      alert("Comment submission failed, there is an error in your input");
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value });
  };

  // clean input values when user clicks away
  const handleInputBlur = (event) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value.trim() });
  };

  // validation functions
  const validateName = (name) => name.length > 0;
  const validateComment = (comment) => comment.length > 0;

  const isFormValid = () => {
    return validateName(formValues.name) && validateComment(formValues.comment);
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
            value={formValues.name}
            onBlur={handleInputBlur}
            className="form__input"
          />
        </label>
        <label className="form__label">
          Comment{" "}
          <textarea
            type="textarea"
            name="comment"
            onChange={handleInputChange}
            value={formValues.comment}
            onBlur={handleInputBlur}
            className="form__input form__input--long"
          />
        </label>
        <button type="submit" className="form__button">Submit</button>
      </form>
    </>
  );
}
