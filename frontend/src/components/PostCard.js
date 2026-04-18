import { Link } from "react-router-dom";

const PostCard = ({ title, excerpt, date, _id }) => {
  return (
    <div className="post-card">
      <Link to={`/posts/${_id}`}>
        <h3>{title}</h3>
      </Link>

      <Link to={`/edit-post/${_id}`}>
        <button>Edit</button>
      </Link>

      <p>{excerpt}</p>
    </div>
  );
};

export default PostCard;