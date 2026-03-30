import NFTCard from '../components/NFTCard';
import { Link } from 'react-router-dom';
import nftsData from '../data/nfts.json';
import './Favorites.css';

const Favorites = ({ favorites, isFavorite, onToggleFavorite }) => {
  const favoriteNFTs = nftsData.filter((n) => favorites.includes(n.id));

  return (
    <main className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-header">
          <div>
            <p className="favorites-header__eyebrow">My Collection</p>
            <h1 className="favorites-header__title">Favorites</h1>
            <p className="favorites-header__sub">
              {favoriteNFTs.length} artwork{favoriteNFTs.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </div>

        {favoriteNFTs.length === 0 ? (
          <div className="favorites-empty">
            <span className="favorites-empty__icon">♡</span>
            <h3>No favorites yet</h3>
            <p>Heart artworks you love and they'll appear here.</p>
            <Link to="/" className="favorites-empty__btn">Browse Gallery →</Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {favoriteNFTs.map((nft) => (
              <NFTCard
                key={nft.id}
                nft={nft}
                isFavorite={isFavorite(nft.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Favorites;
