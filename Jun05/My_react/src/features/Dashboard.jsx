function Dashboard({ posts, likes, replies }) {
  return (
    <div className="dashboard">
      <span>{posts} posts</span>
      <span>{likes} likes</span>
      <span>{replies} replies</span>
    </div>
  );
}

export default Dashboard;