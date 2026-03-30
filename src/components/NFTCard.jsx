import { Link } from "react-router-dom";
import "./NFTCard.css";

const NFTCard = ({ nft, isFavorite, onToggleFavorite, loading }) => {
   if (loading) {
      return (
         <div className="nft-card nft-card--skeleton">
            <div className="nft-card__img-wrap skeleton-box" />
            <div className="nft-card__body">
               <div className="skeleton-line skeleton-line--short" />
               <div className="skeleton-line skeleton-line--long" />
               <div className="nft-card__footer">
                  <div className="skeleton-line skeleton-line--medium" />
               </div>
            </div>
         </div>
      );
   }

   return (
      <div className="nft-card">
         <Link to={`/nft/${nft.id}`} className="nft-card__img-wrap">
            <img
               src={nft.image}
               alt={nft.name}
               className="nft-card__img"
               loading="lazy"
            />
            <div className="nft-card__overlay">
               <span className="nft-card__view-btn">View Details →</span>
            </div>
            <span className="nft-card__category">{nft.category}</span>
         </Link>

         <div className="nft-card__body">
            <div className="nft-card__meta">
               <span className="nft-card__artist">by {nft.artist}</span>
               <span className="nft-card__edition">{nft.edition}</span>
            </div>
            <Link to={`/nft/${nft.id}`} className="nft-card__name">
               {nft.name}
            </Link>

            <div className="nft-card__footer">
               <div className="nft-card__price">
                  <span className="nft-card__price-label">Price</span>
                  <span className="nft-card__price-value">
                     <span className="nft-card__price-eth">$</span>
                     {nft.price} {nft.currency}
                  </span>
               </div>

               <button
                  className={`nft-card__fav-btn ${isFavorite ? "nft-card__fav-btn--active" : ""}`}
                  onClick={(e) => {
                     e.preventDefault();
                     onToggleFavorite(nft.id);
                  }}
                  aria-label={
                     isFavorite ? "Remove from favorites" : "Add to favorites"
                  }
                  title={
                     isFavorite ? "Remove from favorites" : "Add to favorites"
                  }
               >
                  {isFavorite ? "♥" : "♡"}
               </button>
            </div>
         </div>
      </div>
   );
};

export default NFTCard;
