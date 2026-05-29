import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import EventCard from "../components/EventCard";

import "../styles/events-page.css";

import { useState } from "react";

import { Link } from "react-router-dom";

import eventsData from "../data/eventsData";

function Events({
  user,
  isAuthenticated,
  handleLogout,
}) {

  const [search, setSearch] =
    useState("");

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

  const filteredEvents =
    allEvents.filter(
      (event) =>
        event.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        event.location
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <>

      <Navbar
        user={user}
        isAuthenticated={
          isAuthenticated
        }
        handleLogout={
          handleLogout
        }
      />

      <div className="events-page">

        <div className="events-topbar">

          <input
            type="text"
            placeholder="Buscar eventos..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          {user?.isAdmin && (
            <Link to="/producers">

              <button>
                Crear Evento
              </button>

            </Link>
          )}

        </div>

        <h1>
          Todos los Eventos
        </h1>

        <div className="events-list">

          {filteredEvents.length >
          0 ? (

            filteredEvents.map(
              (event) => (

                <div
                  className="events-page-card"
                  key={event.id}
                >

                  <EventCard
                    image={event.image}
                    title={event.title}
                    date={event.date}
                    location={
                      event.location
                    }
                    link={event.link}
                  />

                </div>
              )
            )

          ) : (

            <h2
              style={{
                color: "#777",

                marginTop:
                  "50px",
              }}
            >
              No se encontraron
              eventos
            </h2>

          )}

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Events;