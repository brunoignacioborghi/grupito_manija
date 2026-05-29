import { useState } from "react";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import EventCard from "../components/EventCard";

import eventsData from "../data/eventsData";

import "../styles/calendar.css";

function Calendar({
  user,
  isAuthenticated,
  handleLogout,
}) {

  const [currentDate, setCurrentDate] =
  useState(new Date(2026, 4, 1));

const [selectedEvent, setSelectedEvent] =
  useState(null);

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

  const currentMonth =
    currentDate.getMonth();

  const currentYear =
    currentDate.getFullYear();

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const weekDays = [
  "Lun",
  "Mar",
  "Mié",
  "Jue",
  "Vie",
  "Sáb",
  "Dom",
];

  const rawFirstDay =
  new Date(
    currentYear,
    currentMonth,
    1
  ).getDay();

const firstDay =
  rawFirstDay === 0
    ? 6
    : rawFirstDay - 1;

  const daysInMonth =
    new Date(
      currentYear,
      currentMonth + 1,
      0
    ).getDate();

  const prevMonth = () => {

        setCurrentDate(
        new Date(
        currentYear,
        currentMonth - 1,
        1
    )
    );
  };

  const nextMonth = () => {

    setCurrentDate(
    new Date(
        currentYear,
        currentMonth + 1,
        1
    )
    );
  };

  const calendarDays = [];

  for (
    let i = 0;
    i < firstDay;
    i++
  ) {
    calendarDays.push(null);
  }

  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {
    calendarDays.push(day);
  }

  return (
    <>

      <Navbar
        user={user}
        isAuthenticated={isAuthenticated}
        handleLogout={handleLogout}
      />

      <div className="calendar-page">

        <div className="calendar-header">

          <button onClick={prevMonth}>
            ←
          </button>

          <h1>
            {
              monthNames[currentMonth]
            }{" "}
            {currentYear}
          </h1>

          <button onClick={nextMonth}>
            →
          </button>

        </div>

        <div className="weekdays">

          {weekDays.map((day) => (
            <div
              key={day}
              className="weekday"
            >
              {day}
            </div>
          ))}

        </div>

        <div className="calendar-grid">

          {calendarDays.map(
            (day, index) => {

              if (!day) {
                return (
                  <div
                    key={index}
                    className="empty-day"
                  />
                );
              }

              const dayEvents =
                allEvents.filter(
                  (event) =>
                    event.day === day &&
                    event.month ===
                      currentMonth &&
                    event.year ===
                      currentYear
                );

              return (
                <div
                    key={`${currentMonth}-${currentYear}-${day}-${index}`}
                    className="calendar-day"
                    >

                  <span className="day-number">
                    {day}
                  </span>

                  <div className="mini-events">

                    {dayEvents.map(
                      (event) => (

                        <div
                          key={event.id}
                          className="mini-event-card"
                          onClick={() =>
                            setSelectedEvent(
                              event
                            )
                          }
                        >

                          <img
                            src={event.image}
                            alt=""
                          />

                          <p>
                            {event.title}
                          </p>

                        </div>
                      )
                    )}

                  </div>

                </div>
              );
            }
          )}

        </div>

      </div>

      {selectedEvent && (

        <div
          className="event-overlay"
          onClick={() =>
            setSelectedEvent(null)
          }
        >

          <div
            className="expanded-event"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <EventCard
              image={selectedEvent.image}
              title={selectedEvent.title}
              date={selectedEvent.date}
              location={
                selectedEvent.location
              }
              link={selectedEvent.link}
            />

          </div>

        </div>
      )}

      <Footer />

    </>
  );
}

export default Calendar;