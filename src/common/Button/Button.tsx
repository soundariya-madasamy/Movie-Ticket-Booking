import React, { useState } from "react";
function Buttons(props: any) {
  const [value] = useState(props.data ? props.data.name : "");
  const [icon] = useState(props.data ? props.data.icon : "");
  const [cls] = useState(props.data ? props.data.class : "");

  return (
    <button
      className={cls}
      onClick={props.onClick}
      disabled={props.data ? props.data.disabled : ""}
    >
      {icon} {value}{" "}
    </button>
  );
}
export default Buttons;
