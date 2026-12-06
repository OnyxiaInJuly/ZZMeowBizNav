export default function SolutionCard({ no, title, en, desc, recommended = false }) {
  return (
    <div className={`solution-card ${recommended ? 'solution-card-recommended' : ''}`}>
      {recommended && <div className="solution-card-bar" />}
      <div className="solution-card-inner">
        <div className="solution-card-head">
          <span className="solution-card-no">{no}</span>
          <span className="solution-card-name">{title}</span>
        </div>
        <span className="solution-card-en">{en}</span>
        <p className="solution-card-desc">{desc}</p>
      </div>
    </div>
  );
}
