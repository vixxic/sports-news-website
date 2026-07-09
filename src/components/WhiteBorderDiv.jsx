function WhiteBorderDiv({ text }) {
  const style = {
    background: "none",
    border: "1px white solid",
    width: "max-content",
    borderRadius: "2px",
    padding: "0.2vw 1vw",
    fontSize: "clamp(16px, 2vw, 20px)",
    color: "white",
  };
  return <div style={style}>{text}</div>;
}

export default WhiteBorderDiv;
