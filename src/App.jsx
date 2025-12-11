import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import SpeakersPage from "./pages/SpeakersPage.jsx";
import Partners from "./pages/Partners.jsx";
import Tickets from "./pages/Tickets.jsx";
import Archive from "./pages/Archive.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/speakers" element={<SpeakersPage />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  );
}

export default App;

