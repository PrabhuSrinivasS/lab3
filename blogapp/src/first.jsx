const Post = ({ post }) => {
  return (
    <div className="post-container">
      <h2 className="heading">{post.title}</h2>
      <img className="image" src={post.imgUrl} alt={post.title} />
      <p>{post.body}</p>
      <p className="info">Author: {post.author}</p>
    </div>
  );
};
export default Post;