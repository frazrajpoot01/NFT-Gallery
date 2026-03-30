import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useFavorites } from './hooks/useFavorites';
import Navbar from './components/Navbar';
import Gallery from './pages/Gallery';
import NFTDetail from './pages/NFTDetail';
import Favorites from './pages/Favorites';
import './App.css';

function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <BrowserRouter>
      <Navbar favoritesCount={favorites.length} />
      <Routes>
        <Route
          path="/"
          element={
            <Gallery
              favorites={favorites}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/nft/:id"
          element={
            <NFTDetail
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
