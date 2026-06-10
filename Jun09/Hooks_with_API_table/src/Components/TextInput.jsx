function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  inputRef,
}) {
  return (
    <input
      ref={inputRef}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) =>
        onChange(e.target.value)
      }
    />
  );
}

export default TextInput;