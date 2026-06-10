import { useState } from "react";

function MessageCard({
  post,
  likePost,
  addReply,
}) {
  const [showReply, setShowReply] =
    useState(false);

  const [replyName, setReplyName] =
    useState("");

  const [replyMessage, setReplyMessage] =
    useState("");

  function handleReply() {
    if (!replyName || !replyMessage) {
      alert("Fill reply fields");
      return;
    }

    addReply(
      post.id,
      replyName,
      replyMessage
    );

    setReplyName("");
    setReplyMessage("");
  }

  return (
    <div className="message">
      <div className="messageHeader">
        <h3>{post.name}</h3>
        <span className="time">
          {post.time}
        </span>
      </div>

      <p>{post.message}</p>

      <div className="actions">
        <button
          className="likeBtn"
          onClick={() =>
            likePost(post.id)
          }
        >
          👍 {post.likes}
        </button>

        <button
          onClick={() =>
            setShowReply(!showReply)
          }
        >
          Reply
        </button>
      </div>

      {showReply && (
        <div className="replyBox">
          <input
            placeholder="Name"
            value={replyName}
            onChange={(e) =>
              setReplyName(e.target.value)
            }
          />

          <input
            placeholder="Reply..."
            value={replyMessage}
            onChange={(e) =>
              setReplyMessage(
                e.target.value
              )
            }
          />

          <button onClick={handleReply}>
            Send
          </button>
        </div>
      )}

      <div>
        {post.replies.map(
          (reply, index) => (
            <div
              className="reply"
              key={index}
            >
              <strong>
                {reply.name}
              </strong>

              <p>{reply.message}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default MessageCard;