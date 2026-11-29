export function Priority({ value }) {
  const cls = value === 'High' ? 'tag-high' : value === 'Medium' ? 'tag-medium' : 'tag-low';
  return <span className={`tag ${cls}`}>{value}</span>;
}

export function Loading() {
  return <p className="muted pad">Loading...</p>;
}

export function Empty({ icon = '📂', title = 'Nothing here', text = '' }) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <h4>{title}</h4>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ErrorBox({ children }) {
  if (!children) return null;
  return <div className="alert alert-error">{children}</div>;
}