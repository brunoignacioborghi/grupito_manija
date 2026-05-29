import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/producers.css";

function Producers({
  user,
  isAuthenticated,
  handleLogout,
}) {

  const [title, setTitle] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [date, setDate] =
    useState("");

  const [link, setLink] =
    useState("");

  const [image, setImage] =
    useState("");

  const [preview, setPreview] =
    useState("");

  const [success, setSuccess] =
    useState(false);

  const handleImage = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend = () => {

      setImage(reader.result);

      setPreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const formatDate = (
    dateString
  ) => {

    const months = [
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

    const dateObj =
      new Date(dateString);

    const day =
      dateObj.getDate();

    const month =
      dateObj.getMonth();

    const year =
      dateObj.getFullYear();

    return {
      formatted:
        `${day} ${months[month]} ${year}`,

      day,
      month,
      year,
    };
  };

  const handleSubmit = (
    e
  ) => {

    e.preventDefault();

    if (
      !title ||
      !location ||
      !date ||
      !image
    ) {
      return;
    }

    const existingEvents =
      JSON.parse(
        localStorage.getItem(
          "customEvents"
        )
      ) || [];

    const formattedDate =
      formatDate(date);

    const newEvent = {
      id: Date.now(),

      image,

      title,

      date:
        formattedDate.formatted,

      day:
        formattedDate.day,

      month:
        formattedDate.month,

      year:
        formattedDate.year,

      location,

      link:
        link || "#",
    };

    const updatedEvents = [
      ...existingEvents,
      newEvent,
    ];

    localStorage.setItem(
      "customEvents",
      JSON.stringify(
        updatedEvents
      )
    );

    setSuccess(true);

    setTitle("");
    setLocation("");
    setDate("");
    setLink("");
    setImage("");
    setPreview("");

    setTimeout(() => {
      setSuccess(false);
    }, 2500);
  };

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

      <div className="producers-page">

        <div className="producer-header">

          <h1>
            Crear Evento
          </h1>

          <p>
            Publicá tus eventos
            y aparecé automáticamente
            en el calendario.
          </p>

        </div>

        <form
          className="producer-box"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            placeholder="Nombre del evento"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Ubicación"
            value={location}
            onChange={(e) =>
              setLocation(
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Link entradas"
            value={link}
            onChange={(e) =>
              setLink(
                e.target.value
              )
            }
          />

          <label className="upload-box">

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
            />

            <span>
              Subir imagen
            </span>

          </label>

          {preview && (

            <div className="image-preview">

              <img
                src={preview}
                alt=""
              />

            </div>
          )}

          <button type="submit">
            Publicar Evento
          </button>

          {success && (
            <div className="success-message">
              Evento publicado 🚀
            </div>
          )}

        </form>

      </div>

      <Footer />
    </>
  );
}

export default Producers;