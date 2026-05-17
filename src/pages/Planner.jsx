import { useState } from 'react'
import CaptionInspiration from '../components/CaptionInspiration'
import PostForm from '../components/PostForm'
import PostList from '../components/PostList'
import { contentTypes, platforms, statuses } from '../data/platformOptions'

const emptyForm = {
  title: '',
  platform: platforms[0],
  contentType: contentTypes[0],
  publishDate: '',
  publishTime: '',
  caption: '',
  status: statuses[0],
}

function Planner({ posts, onCreatePost, onUpdatePost, onDeletePost }) {
  const [editingPost, setEditingPost] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [platformFilter, setPlatformFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredPosts = posts.filter((post) => {
    const platformMatches = platformFilter === 'All' || post.platform === platformFilter
    const statusMatches = statusFilter === 'All' || post.status === statusFilter
    return platformMatches && statusMatches
  })

  function handleFormChange(name, value) {
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  function handleSubmit() {
    if (editingPost) {
      onUpdatePost(editingPost.id, formData)
      setEditingPost(null)
    } else {
      onCreatePost(formData)
    }

    setFormData(emptyForm)
  }

  function handleEdit(post) {
    setEditingPost(post)
    setFormData({
      title: post.title,
      platform: post.platform,
      contentType: post.contentType,
      publishDate: post.publishDate,
      publishTime: post.publishTime,
      caption: post.caption,
      status: post.status,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDelete(postId) {
    onDeletePost(postId)

    if (editingPost && editingPost.id === postId) {
      setEditingPost(null)
      setFormData(emptyForm)
    }
  }

  function handleUseCaption(caption) {
    setFormData((currentData) => ({
      ...currentData,
      caption,
    }))
  }

  function handleCancelEdit() {
    setEditingPost(null)
    setFormData(emptyForm)
  }

  return (
    <main className="page planner-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Planner</p>
          <h1>Build your content calendar.</h1>
        </div>
        <p>
          Add posts, update their status, filter your list, and keep everything saved
          in your browser.
        </p>
      </section>

      <section className="planner-layout">
        <div className="planner-sidebar">
          <PostForm
            formData={formData}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            editingPost={editingPost}
            onCancelEdit={handleCancelEdit}
          />
          <CaptionInspiration onUseCaption={handleUseCaption} />
        </div>

        <div className="planner-content">
          <div className="list-toolbar">
            <div>
              <p className="eyebrow">Content list</p>
              <h2>Planned posts</h2>
            </div>

            <div className="filters">
              <label>
                Platform
                <select
                  value={platformFilter}
                  onChange={(event) => setPlatformFilter(event.target.value)}
                >
                  <option value="All">All platforms</option>
                  {platforms.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Status
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="All">All statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <PostList posts={filteredPosts} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      </section>
    </main>
  )
}

export default Planner
