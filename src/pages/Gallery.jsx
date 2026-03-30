import { useState, useEffect, useMemo } from 'react';
import NFTCard from '../components/NFTCard';
import Filters from '../components/Filters';
import nftsData from '../data/nfts.json';
import './Gallery.css';

const Gallery = ({ favorites, onToggleFavorite, isFavorite }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterConfig, setFilterConfig] = useState({
    artist: 'All',
    category: 'All',
    priceMin: null,
    priceMax: null,
    sortBy: 'default',
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const artists = useMemo(() => {
    return [...new Set(nftsData.map((n) => n.artist))].sort();
  }, []);

  const filteredNFTs = useMemo(() => {
    let result = [...nftsData];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (n) =>
          n.name.toLowerCase().includes(q) ||
          n.artist.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
      );
    }

    // Artist filter
    if (filterConfig.artist !== 'All') {
      result = result.filter((n) => n.artist === filterConfig.artist);
    }

    // Category filter
    if (filterConfig.category !== 'All') {
      result = result.filter((n) => n.category === filterConfig.category);
    }

    // Price range
    if (filterConfig.priceMin !== null) {
      result = result.filter((n) => n.price >= filterConfig.priceMin);
    }
    if (filterConfig.priceMax !== null) {
      result = result.filter((n) => n.price <= filterConfig.priceMax);
    }

    // Sort
    switch (filterConfig.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, filterConfig]);

  return (
    <main className="gallery-page">
      {/* Hero */}
      <section className="gallery-hero">
        <div className="gallery-hero__content">
          <p className="gallery-hero__eyebrow">Digital Art Marketplace</p>
          <h1 className="gallery-hero__title">
            Discover &amp; Collect<br />
            <span className="gallery-hero__title-accent">Extraordinary NFTs</span>
          </h1>
          <p className="gallery-hero__sub">
            Explore a curated selection of unique digital artworks from the world's most innovative creators.
          </p>
          <div className="gallery-hero__stats">
            <div className="gallery-hero__stat">
              <span className="gallery-hero__stat-num">{nftsData.length}</span>
              <span className="gallery-hero__stat-label">Artworks</span>
            </div>
            <div className="gallery-hero__stat-divider" />
            <div className="gallery-hero__stat">
              <span className="gallery-hero__stat-num">{artists.length}</span>
              <span className="gallery-hero__stat-label">Artists</span>
            </div>
            <div className="gallery-hero__stat-divider" />
            <div className="gallery-hero__stat">
              <span className="gallery-hero__stat-num">{favorites.length}</span>
              <span className="gallery-hero__stat-label">Favorited</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="gallery-container">
        {/* Search bar */}
        <div className="gallery-search-wrap">
          <span className="gallery-search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search by name, artist, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="gallery-search"
            id="gallery-search"
          />
          {searchQuery && (
            <button className="gallery-search-clear" onClick={() => setSearchQuery('')}>
              ✕
            </button>
          )}
        </div>

        {/* Filters */}
        <Filters artists={artists} onFilter={setFilterConfig} />

        {/* Results count */}
        <div className="gallery-results-bar">
          <p className="gallery-results-count">
            {isLoading ? 'Loading...' : `${filteredNFTs.length} artwork${filteredNFTs.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="gallery-grid">
            {Array.from({ length: 10 }).map((_, i) => (
              <NFTCard key={i} loading />
            ))}
          </div>
        ) : filteredNFTs.length === 0 ? (
          <div className="gallery-empty">
            <span className="gallery-empty-icon">◈</span>
            <h3>No artworks found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {filteredNFTs.map((nft) => (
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

export default Gallery;
