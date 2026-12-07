export default function CardM({ no, title, en, desc, recommended = false }) {
  return (
    <div className={`card-m ${recommended ? 'card-m-recommended' : ''}`}>
      {recommended && <div className="card-m-bar" />}
      <div className="card-m-inner">
        <div className="card-m-head">
          <span className="card-m-no">{no}</span>
          <span className="card-m-name">{title}</span>
          <span className="card-m-spacer" />
          <span className="card-m-en">{en}</span>
        </div>
        <p className="card-m-desc">{desc}</p>
      </div>
    </div>
  );
}
