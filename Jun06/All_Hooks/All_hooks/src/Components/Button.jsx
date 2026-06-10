function Button({
  text,
  onClick,
  color
}) {
  return (
    <button 
      style={{ backgroundColor: color }}
    onClick={onClick}>
      {text}
    </button>
  );
}

export default Button; 