/**
 * @Copyright 2025 codewithnavindu
 * @license Apache-2.0
 */

/**
 * Components
 */
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Review from "./components/Review";
import Skill from "./components/Skill";
import Work from "./components/Work";

const App = () => {
  return (
  
    <div>
      <Header />
      <Hero/>
      <br/><br/>
      <About/>
      <br/><br/>
      <Skill/>
      <br/><br/>
      <Work/>
      <br/><br/>
      <Contact/>
      <br/><br/>
      <Footer/>
    </div>
  );
};
export default App;
