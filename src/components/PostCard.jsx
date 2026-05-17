function PostCard({ post, onEdit, onDelete }) {
  const statusClass = post.status.toLowerCase().replaceAll(' ', '-')

  return (
    <article className="post-card">
      <div className="post-card-header">
        <div>
          <p className="eyebrow">Planned post</p>
          <h3>{post.title}</h3>
        </div>
        <span className={`status-pill ${statusClass}`}>{post.status}</span>
      </div>

      <div className="post-meta">
        <span>{post.platform}</span>
        <span>{post.contentType}</span>
        <span>
          {post.publishDate} at {post.publishTime}
        </span>
      </div>

      <p className="post-caption">{post.caption}</p>

      <div className="post-actions">
        <button type="button" className="secondary-button" onClick={() => onEdit(post)}>
          Edit
        </button>
        <button type="button" className="danger-button" onClick={() => onDelete(post.id)}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default PostCard
