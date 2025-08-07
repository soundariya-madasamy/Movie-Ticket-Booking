import React from 'react';
import { useState } from "react";
import "./FormInput.scss"

function FormInput(props)  {
  const [focused, setFocused] = useState(false);
  const [classname] = useState("");
  const { label, errorMessage, onChange, id, ...inputProps } = props;

  const handleFocus = () => {
    setFocused(true);
  };

  return (
    <>

    <div className="form-input">

      <label className={classname}>{label}</label>
      <input
        {...inputProps}
        onChange={onChange}
        onBlur={handleFocus}
        onFocus={() =>
          inputProps.name === "confirmPassword" && setFocused(true)
        }
        focused={focused.toString()}
        data-tip
        data-for={inputProps.name === "user" ? "tooltipName" : ""}
        autoComplete="off"
      />
      <span className="span">{errorMessage}</span>
    </div></>
  );
};

export default FormInput;