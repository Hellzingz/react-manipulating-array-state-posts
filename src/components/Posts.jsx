import { useState } from "react";
import { postData } from "../raw-data/post-data"

function Posts() {

  const [postList, setpostList] = useState(postData)

  function handleLikes(id) {
    setpostList(prevPost => prevPost.map(post => post.id === id ? { ...post, likes: post.likes + 1 } : post))
  }
  function handleDisikes(id) {
    setpostList(prevPost => prevPost.map(post => post.id === id ? { ...post, likes: Math.max(0, post.likes - 1) } : post))

  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {postList.map(post => (
          <div key={post.id} className="post-item">
            <div className="post-header">
              <h2>Post Title #{post.id}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>
            <p className="post-content">
              {post.content}
            </p>
            <div className="post-actions">
              <button onClick={() => handleLikes(post.id)} className="like-button">Like</button>
              <button onClick={() => handleDisikes(post.id)} className="dislike-button">Dislike</button>
            </div>
          </div>

        ))}
      </div>
    </div>
  );
}

export default Posts;