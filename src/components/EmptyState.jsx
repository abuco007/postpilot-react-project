function EmptyState({ title, message, actionLabel, actionTo }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">+</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && actionTo && (
        <a className="empty-action" href={actionTo}>
          {actionLabel}
        </a>
      )}
    </div>
  )
}

export default EmptyState
