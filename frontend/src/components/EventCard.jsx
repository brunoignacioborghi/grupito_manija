import "../styles/eventcard.css";

function EventCard({
  image,
  title,
  date,
  location,
  link,
}) {
  return (
    <div className="event-card">
      <img src={image} alt={title} />

      <div className="event-info">
        <h2>{title}</h2>

        <p>{date}</p>

        <span>{location}</span>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button>
            Comprar Entrada
          </button>
        </a>
      </div>
    </div>
  );
}

export default EventCard;