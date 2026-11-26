import Navbar from "./components/sections/Navbar.jsx";
import Home from "./components/sections/Home.jsx";
import About from "./components/sections/About.jsx";
import Portfolio from "./components/sections/Portfolio.jsx";
import Contact from "./components/sections/Contact.jsx";
import Footer from "./components/common/Footer.jsx";
export default function App() {
  return <div className="portfolio-site"><Navbar /><main><Home /><About /><Portfolio /><Contact /></main><Footer /></div>;
}
