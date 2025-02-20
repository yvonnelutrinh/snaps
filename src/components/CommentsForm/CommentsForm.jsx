import { useState } from "react";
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
      <form onSubmit={handleFormSubmit}>
        <label>
          Name:{" "}
          <input
            type="text"
            name="name"
            onChange={handleInputChange}
            value={formValues.name}
            onBlur={handleInputBlur}
          />
        </label>
        <label>
          Comment:{" "}
          <input
            type="textarea"
            name="comment"
            onChange={handleInputChange}
            value={formValues.comment}
            onBlur={handleInputBlur}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
