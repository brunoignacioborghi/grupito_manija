import Navbar from "../components/Navbar";

import Hero from "../components/Hero";

import EventsSection from "../components/EventsSection";

import Footer from "../components/Footer";

function Home({
  user,
  isAuthenticated,
  handleLogout,
}) {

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

      <Hero />

      <EventsSection />

      <Footer />

    </>
  );
}

export default Home;