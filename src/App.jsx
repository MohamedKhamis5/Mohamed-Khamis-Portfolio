import Footer from "./layout/Footer";
import Header from "./layout/Header";
import About from "./sections/About";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import Endorsement from "./sections/Endorsement";
import Experience from "./sections/Experience";
import Home from "./sections/Home";
import Learning from "./sections/Learning";
import Skills from "./sections/Skills";
import Works from "./sections/Works";
import { Link, Route, Routes } from "react-router";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <Header />
            <Home />
            <About />
            <Skills />
            <Works />
            <Experience />
            <Learning />
            <Certificates />
            <Endorsement />
            <Contact />
            <Footer />
          </div>
        }
      />
      <Route
        path="*"
        element={
          <main className="bg-background flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
            <h1 className="text-primary text-4xl font-bold">Not found</h1>
            <Link className="text-accent underline" to="/">
              Back to portfolio
            </Link>
          </main>
        }
      />
    </Routes>
  );
}

export default App;
