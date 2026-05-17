import { contentTypes, platforms, statuses } from '../data/platformOptions'

function PostForm({ formData, onChange, onSubmit, editingPost, onCancelEdit }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange(name, value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form
      id="post-form"
      className={`post-form ${editingPost ? 'is-editing' : ''}`}
      onSubmit={handleSubmit}
    >
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingPost ? 'Update content' : 'Create content'}</p>
          <h2>{editingPost ? 'Edit planned post' : 'Plan a new post'}</h2>
        </div>
        {editingPost && (
          <button type="button" className="secondary-button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

      <label>
        Title
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Summer campaign launch"
          required
        />
      </label>

      <div className="form-grid">
        <label>
          Platform
          <select name="platform" value={formData.platform} onChange={handleChange}>
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </label>

        <label>
          Content type
          <select name="contentType" value={formData.contentType} onChange={handleChange}>
            {contentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-grid">
        <label>
          Publish date
          <input
            type="date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Publish time
          <input
            type="time"
            name="publishTime"
            value={formData.publishTime}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <label>
        Status
        <select name="status" value={formData.status} onChange={handleChange}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <label>
        Caption
        <textarea
          name="caption"
          value={formData.caption}
          onChange={handleChange}
          placeholder="Write the caption for this post..."
          rows="5"
          required
        />
      </label>

      <button type="submit" className="primary-button form-submit">
        {editingPost ? 'Save changes' : 'Create post'}
      </button>
    </form>
  )
}

export default PostForm
