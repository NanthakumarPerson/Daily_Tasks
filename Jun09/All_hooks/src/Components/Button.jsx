function Button({
  text,
  onClick,
  color = "#0172B0",
  radius = "12px",
}) {
  return (
    <button
      style={{
        backgroundColor: color,
        borderRadius: radius,
      }}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;