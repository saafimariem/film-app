import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

import Home from "./pages/Home";
import Films from "./pages/Films";
import DetailFilm from "./pages/DetailFilm";
import AjouterFilm from "./pages/AjouterFilm";
import ModifierFilm from "./pages/ModifierFilm";
import Favoris from "./pages/Favoris";
import NotFound from "./pages/NotFound";

import { FilmProvider } from "./context/FilmProvider";
import { FavorisProvider } from "./context/FavorisProvider";

function App() {
  return (
    <FilmProvider>
      <FavorisProvider>
        <BrowserRouter>
          <div className="app">
            <Header />
            <Navbar />

            <main className="contenu">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/films" element={<Films />} />
                <Route path="/films/ajouter" element={<AjouterFilm />} />
                <Route path="/films/modifier/:id" element={<ModifierFilm />} />
                <Route path="/films/:id" element={<DetailFilm />} />
                <Route path="/favoris" element={<Favoris />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </BrowserRouter>
      </FavorisProvider>
    </FilmProvider>
  );
}

export default App;
