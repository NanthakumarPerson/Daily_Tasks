import { useState } from "react";

function CreateMessage({ addMessage }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit() {
    if (!name || !message) {
      alert("Fill all fields");
      return;
    }

    addMessage(name, message);

    setName("");
    setMessage("");
  }

  return (
    <>
      <h2>Create Message</h2>

      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <textarea
        placeholder="Say something..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <button id="postBtn" onClick={handleSubmit}>
        Post
      </button>
    </>
  );
}

export default CreateMessage;