function Bubble({
  children,
  className = "",
}) {
  return (
    <div
      className={`bubble ${className}`}
    >
      {children}
    </div>
  );
}

export default Bubble;