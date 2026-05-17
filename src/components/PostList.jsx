import EmptyState from './EmptyState'
import PostCard from './PostCard'

function PostList({ posts, onEdit, onDelete }) {
  if (posts.length === 0) {
    return (
      <EmptyState
        title="No posts found"
        message="Create a post or change your filters to see planned content here."
        actionLabel="Start with the form"
        actionTo="#post-form"
      />
    )
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default PostList
