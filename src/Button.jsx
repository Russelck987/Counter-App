function Button({ color, onClick, children }) {
  return (
    <button
      style={{
        backgroundColor: color || "gray",
        color: "white",
        padding: "15px 20px",
        margin: "5px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
