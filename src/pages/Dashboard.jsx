import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { platforms, statuses } from '../data/platformOptions'

function Dashboard({ posts }) {
  const publishedPosts = posts.filter((post) => post.status === 'Published').length
  const readyPosts = posts.filter((post) => post.status === 'Ready').length
  const ideaPosts = posts.filter((post) => post.status === 'Idea').length
  const inProgressPosts = posts.filter((post) => post.status === 'In Progress').length

  const upcomingPosts = [...posts]
    .filter((post) => post.status !== 'Published')
    .sort((a, b) => {
      const firstDate = `${a.publishDate}T${a.publishTime}`
      const secondDate = `${b.publishDate}T${b.publishTime}`
      return firstDate.localeCompare(secondDate)
    })
    .slice(0, 3)

  return (
    <main className="page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Social Media Content Planner</p>
          <p className="hero-tagline">Plan smarter. Post calmer.</p>
          <h1>PostPilot keeps every social post on schedule.</h1>
          <p className="hero-copy">
            PostPilot helps creators and marketing students manage content ideas,
            captions, publishing dates, and post statuses with a simple workflow.
          </p>
        </div>
        <div className="hero-actions">
          <Link to="/planner" className="primary-button">
            Open planner
          </Link>
          <Link to="/about" className="secondary-button">
            View project
          </Link>
        </div>
      </section>

      <section className="stats-grid" aria-label="Post statistics">
        <div className="stat-card">
          <span>{posts.length}</span>
          <p>Total posts</p>
        </div>
        <div className="stat-card">
          <span>{readyPosts}</span>
          <p>Ready</p>
        </div>
        <div className="stat-card">
          <span>{ideaPosts + inProgressPosts}</span>
          <p>Ideas in progress</p>
        </div>
        <div className="stat-card">
          <span>{publishedPosts}</span>
          <p>Published</p>
        </div>
      </section>

      <section className="workflow-grid" aria-label="PostPilot workflow">
        <div className="workflow-card">
          <span>01</span>
          <h3>Plan</h3>
          <p>Add title, platform, content type, caption, and publishing time.</p>
        </div>
        <div className="workflow-card">
          <span>02</span>
          <h3>Organize</h3>
          <p>Filter by platform or status so the content list stays easy to scan.</p>
        </div>
        <div className="workflow-card">
          <span>03</span>
          <h3>Publish</h3>
          <p>Move posts through Idea, In Progress, Ready, and Published.</p>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Schedule</p>
              <h2>Upcoming posts</h2>
            </div>
            <Link to="/planner" className="text-link">
              Manage all
            </Link>
          </div>

          {upcomingPosts.length === 0 ? (
            <EmptyState
              title="No upcoming posts"
              message="Add your first planned post from the planner page."
              actionLabel="Create a post"
              actionTo="/planner"
            />
          ) : (
            <div className="compact-list">
              {upcomingPosts.map((post) => (
                <div key={post.id} className="compact-item">
                  <div>
                    <h3>{post.title}</h3>
                    <p>
                      {post.platform} - {post.contentType}
                    </p>
                  </div>
                  <span>
                    {post.publishDate} {post.publishTime}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Channels</p>
              <h2>Posts by platform</h2>
            </div>
          </div>

          <div className="platform-list">
            {platforms.map((platform) => {
              const total = posts.filter((post) => post.platform === platform).length
              return (
                <div key={platform} className="platform-row">
                  <span>{platform}</span>
                  <strong>{total}</strong>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Workflow</p>
            <h2>Status overview</h2>
          </div>
        </div>

        <div className="status-grid">
          {statuses.map((status) => (
            <div key={status} className="status-summary">
              <span>{posts.filter((post) => post.status === status).length}</span>
              <p>{status}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Dashboard
