import EventCard from "./EventCard";

import "../styles/eventssection.css";

import eventsData from "../data/eventsData";

function EventsSection() {

  const customEvents =
    JSON.parse(
      localStorage.getItem(
        "customEvents"
      )
    ) || [];

  const allEvents = [
    ...eventsData,
    ...customEvents,
  ];

  return (
    <section className="events-section">

      <h1>
        Eventos Destacados
      </h1>

      <div className="events-container">

        {allEvents.map((event) => (

          <EventCard
            key={event.id}
            image={event.image}
            title={event.title}
            date={event.date}
            location={event.location}
            link={event.link}
          />

        ))}

      </div>

    </section>
  );
}

export default EventsSection;