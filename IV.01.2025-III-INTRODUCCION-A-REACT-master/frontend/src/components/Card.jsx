export function Card({ title, description }) {
  return (
    <div className="notification">
      <div className="notiglow"></div>
      <div className="notiborderglow"></div>
      <div className="notititle">{title}</div>
      <div className="notibody">{description}</div>
    </div>
  );
}
