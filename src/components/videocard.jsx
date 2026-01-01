export default function VideoCard({ title, views }) {
  return (
    <div className="card">
      <div className="thumbnail"></div>
      <h4>{title}</h4>
      <span>{views} views</span>
    </div>
  );
}
