import { useState } from "react";
import NavbarComponent from "./components/Navbar";
import About from "./components/About";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import AskForm from "./components/AskForm";
import Baby from "./components/Baby";
import Child from "./components/Child";
import Mother from "./components/Mother";
import Father from "./components/Father";
import "./App.css"; 
import familyFoto from "./assets/familyFoto.jpeg";


function App() {
<<<<<<< HEAD
  return (
    <div>
kkkkk
=======
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="page">
      <NavbarComponent setActivePage={setActivePage} />

      <main className="page-content">
        {activePage === "home" && (
          <div
            className="home-hero" >
            <img src={familyFoto} alt="Aile" className="home-bg" />  
            <div className="home-overlay">
              
              <p>"Lullabee: dinler, anlar ve destek olur."</p>
            </div>
          </div>
        )}

        {activePage === "about" && <About />}
        {activePage === "faq" && <Faq />}
        {activePage === "ask" && <AskForm />}
        {activePage === "baby" && <Baby />}
        {activePage === "child" && <Child />}
        {activePage === "mother" && <Mother />}
        {activePage === "father" && <Father />}
      </main>

      <Footer setActivePage={setActivePage} />
>>>>>>> f6a2329 (lullabee frontend)
    </div>
  );
}

export default App;