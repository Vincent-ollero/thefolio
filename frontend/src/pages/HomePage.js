import { useEffect, useState } from "react";
import API from "../api/axios";
import PostCard from "../components/PostCard";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await API.get("/posts");
        setPosts(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;

  return (
    <div>
      <main>
        {/* HERO SECTION (unchanged) */}
        <section className="hero">
          <div>
            <h2>Welcome to My World of Coding</h2>

            <p>
              This portfolio highlights my passion for coding and web development,
              showcasing my learning journey.
            </p>
          </div>

          <img src="/assets/hero.jpg" alt="Laptop with code" />
        </section>

        {/* POSTS FROM DATABASE */}
        <section className="home-page">
          <h1>Latest Posts</h1>

          <div className="posts-grid">
            {posts.length === 0 ? (
              <p>No posts yet.</p>
            ) : (
              posts.map((post) => (
                <PostCard
                  key={post._id}
                  _id={post._id}
                  title={post.title}
                  excerpt={post.body}
                  date={post.createdAt}
                  tag={post.status}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;