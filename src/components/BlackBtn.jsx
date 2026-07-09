import React from "react";
import { TbBackground } from "react-icons/tb";

function BlackBtn({ content, radius, padding }) {
  const style = {
    background: "#262626",
    color: "white",
    borderRadius: radius === false ? "3px" : "5px",
    padding: padding === false ? "0vw 0.9vw" : "0.8vw 2vw",
    width: "max-content",
  };
  return <div style={style}>{content}</div>;
}

export default BlackBtn;
