import React, { useState } from "react";

export default function Textform(props) {
  // state should be declared at the top
  const [text, setText] = useState("");

  const handleUpClick = () => {
  let newText = text.toUpperCase();
  setText(newText);
  props.showAlert("Converted to uppercase!", "success");
};

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };
  const handleDecoClick = () => {
    let chars = "!@#$%^&*()_+1234567890abcdefghijklmnopqrstuvwxyz";
  let newText = text
    .split("")
    .map(() => chars.charAt(Math.floor(Math.random() * chars.length)))
    .join("");
  setText(newText);
  };

  const handleOnChange = (event) => {
    console.log("on change");
    setText(event.target.value);
  };

  return (
    <>
    <div Name="conatiner "  >
      <h1>{props.heading}</h1>
      <div Name="mb-3">
        <textarea
          Name="form-control"
          value={text}
          onChange={handleOnChange}
          id="mybox"
          rows="6"
        ></textarea>
      </div>
      <button Name="btn btn-primary mx-3" onClick={handleUpClick}>
        Convert to Uppercase
      </button>
       <button Name="btn btn-primary mx-3" onClick={handleLoClick}>
        Convert to lowercase
      </button>
       <button Name="btn btn-primary mx-3" onClick={handleDecoClick}>
        encrypt it
      </button>
    </div>
    
    <div Name="container my-3">
<h1> Your text summary </h1>
<p> {text.split(" ").length} word and {text.length} characters</p>
<p>{0.008 * text.split(" ").length}Minutes needed to read it
</p>
<h2>Preview text</h2>
<p>{text} </p>
    </div>
    </>
  );
}
