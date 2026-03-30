import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import nftsData from '../data/nfts.json';
import './NFTDetail.css';

const NFTDetail = ({ isFavorite, onToggleFavorite }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const nft = nftsData.find((n) => n.id === parseInt(id));
  const relatedNFTs = nftsData
    .filter((n) => n.id !== nft?.id && (n.artist === nft?.artist || n.category === nft?.category))
    .slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoaded(false);
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, [id]);

  if (!nft) {
    return (
      <div className="detail-not-found">
        <span className="detail-not-found__icon">◈</span>
        <h2>NFT Not Found</h2>
        <p>This artwork doesn't exist yet.</p>
        <Link to="/" className="detail-back-btn">← Back to Gallery</Link>
      </div>
    );
  }

  const favorited = isFavorite(nft.id);

  return (
    <main className={`detail-page ${loaded ? 'detail-page--visible' : ''}`}>
      <div className="detail-container">

        {/* Back button */}
        <button className="detail-breadcrumb" onClick={() => navigate(-1)}>
          ← Back to Gallery
        </button>

        <div className="detail-layout">
          {/* Left: Image */}
          <div className="detail-img-section">
            <div className={`detail-img-wrap ${imgLoaded ? 'detail-img-wrap--loaded' : ''}`}>
              <img
                src={nft.image}
                alt={nft.name}
                className="detail-img"
                onLoad={() => setImgLoaded(true)}
              />
              {!imgLoaded && <div className="detail-img-skeleton skeleton-box" />}
              <span className="detail-category-badge">{nft.category}</span>
            </div>

            {/* Stats under image */}
            <div className="detail-img-stats">
              <div className="detail-img-stat">
                <span className="detail-img-stat__icon">👁</span>
                <span className="detail-img-stat__val">{nft.views.toLocaleString()} views</span>
              </div>
              <div className="detail-img-stat">
                <span className="detail-img-stat__icon">♥</span>
                <span className="detail-img-stat__val">{nft.likes.toLocaleString()} likes</span>
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className="detail-info">
            <div className="detail-info__top">
              <div className="detail-artist-row">
                <div className="detail-artist-avatar">{nft.artist[0]}</div>
                <div>
                  <p className="detail-artist-label">Creator</p>
                  <p className="detail-artist-name">{nft.artist}</p>
                </div>
              </div>

              <span className="detail-edition">{nft.edition}</span>
            </div>

            <h1 className="detail-title">{nft.name}</h1>

            <p className="detail-description">{nft.description}</p>

            {/* Price block */}
            <div className="detail-price-block">
              <div className="detail-price-inner">
                <span className="detail-price-label">Current Price</span>
                <div className="detail-price-value">
                  <span className="detail-price-eth">◈</span>
                  <span className="detail-price-num">{nft.price}</span>
                  <span className="detail-price-currency">{nft.currency}</span>
                </div>
              </div>

              <div className="detail-price-actions">
                <button
                  className={`detail-fav-btn ${favorited ? 'detail-fav-btn--active' : ''}`}
                  onClick={() => onToggleFavorite(nft.id)}
                  id={`fav-btn-${nft.id}`}
                >
                  {favorited ? '♥ Favorited' : '♡ Add to Favorites'}
                </button>
                <button className="detail-buy-btn">
                  Buy Now →
                </button>
              </div>
            </div>

            {/* Metadata table */}
            <div className="detail-meta-table">
              <h3 className="detail-meta-title">Metadata</h3>
              <div className="detail-meta-grid">
                {[
                  { label: 'Token ID', value: nft.tokenId },
                  { label: 'Blockchain', value: nft.blockchain },
                  { label: 'Collection', value: nft.collection },
                  { label: 'Created', value: new Date(nft.created).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) },
                  { label: 'Edition', value: nft.edition },
                  { label: 'Category', value: nft.category },
                ].map(({ label, value }) => (
                  <div key={label} className="detail-meta-item">
                    <span className="detail-meta-item__label">{label}</span>
                    <span className="detail-meta-item__value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related NFTs */}
        {relatedNFTs.length > 0 && (
          <section className="detail-related">
            <h2 className="detail-related__title">More from this artist & collection</h2>
            <div className="detail-related__grid">
              {relatedNFTs.map((r) => (
                <Link to={`/nft/${r.id}`} key={r.id} className="detail-related-card">
                  <div className="detail-related-card__img-wrap">
                    <img src={r.image} alt={r.name} className="detail-related-card__img" />
                  </div>
                  <div className="detail-related-card__body">
                    <p className="detail-related-card__name">{r.name}</p>
                    <p className="detail-related-card__price">◈ {r.price} {r.currency}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default NFTDetail;
