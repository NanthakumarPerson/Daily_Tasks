import { useState } from "react";
import Dashboard from "./features/Dashboard";
import CreateMessage from "./components/CreateMessage";
import SearchSort from "./components/SearchSort";
import MessageCard from "./features/MessageCard";
import { headerTitle } from "./constants/appConstants";
import  from './features/Chat'
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  function addMessage(name, message) {
    const newPost = {
      id: Date.now(),
      name,
      message,
      likes: 0,
      replies: [],
      time: "Just now",
    };

    setMessages([newPost, ...messages]);
  }

  function likePost(id) {
    setMessages(
      messages.map((post) =>
        post.id === id
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  }

  function addReply(id, name, message) {
    setMessages(
      messages.map((post) =>
        post.id === id
          ? {
              ...post,
              replies: [
                ...post.replies,
                { name, message },
              ],
            }
          : post
      )
    );
  }

  const totalLikes = messages.reduce(
    (sum, post) => sum + post.likes,0);

  const totalReplies = messages.reduce(
    (sum, post) => sum + post.replies.length,0);

  let filtered = [...messages];

  if (sort === "az") {
    filtered.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sort === "za") {
    filtered.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  if (sort === "oldest") {
    filtered.reverse();
  }

  filtered = filtered.filter((post) =>
    (
      post.name +
      " " +
      post.message
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Message Board</h1>

      <Dashboard
        posts={messages.length}
        likes={totalLikes}
        replies={totalReplies}
      />

      <CreateMessage addMessage={addMessage} />

      <SearchSort
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
      />

      <h2>Messages</h2>

      {filtered.map((post) => (
        <MessageCard
          key={post.id}
          post={post}
          likePost={likePost}
          addReply={addReply}
        />
      ))}
    </div>
  );
}

export default App;