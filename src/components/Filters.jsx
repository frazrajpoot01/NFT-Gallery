import { useState } from "react";
import "./Filters.css";

const SORT_OPTIONS = [
   { value: "default", label: "Featured" },
   { value: "price-asc", label: "Price: Low to High" },
   { value: "price-desc", label: "Price: High to Low" },
   { value: "name-asc", label: "Name (A–Z)" },
];

const CATEGORIES = [
   "All",
   "Abstract",
   "Animals",
   "Fantasy",
   "Generative",
   "Nature",
];

const Filters = ({ artists, onFilter }) => {
   const [selectedArtist, setSelectedArtist] = useState("All");
   const [selectedCategory, setSelectedCategory] = useState("All");
   const [priceMin, setPriceMin] = useState("");
   const [priceMax, setPriceMax] = useState("");
   const [sortBy, setSortBy] = useState("default");
   const [isExpanded, setIsExpanded] = useState(false);

   const handleApply = () => {
      onFilter({
         artist: selectedArtist,
         category: selectedCategory,
         priceMin: priceMin === "" ? null : parseFloat(priceMin),
         priceMax: priceMax === "" ? null : parseFloat(priceMax),
         sortBy,
      });
   };

   const handleReset = () => {
      setSelectedArtist("All");
      setSelectedCategory("All");
      setPriceMin("");
      setPriceMax("");
      setSortBy("default");
      onFilter({
         artist: "All",
         category: "All",
         priceMin: null,
         priceMax: null,
         sortBy: "default",
      });
   };

   return (
      <div className="filters">
         <div className="filters__header">
            <h2 className="filters__title">Filters</h2>
            <button
               className="filters__toggle"
               onClick={() => setIsExpanded(!isExpanded)}
            >
               {isExpanded ? "Less ↑" : "More ↓"}
            </button>
         </div>

         <div
            className={`filters__body ${isExpanded ? "filters__body--expanded" : ""}`}
         >
            {/* Sort */}
            <div className="filters__group">
               <label className="filters__label">Sort By</label>
               <div className="filters__sort-tabs">
                  {SORT_OPTIONS.map((opt) => (
                     <button
                        key={opt.value}
                        className={`filters__sort-tab ${sortBy === opt.value ? "filters__sort-tab--active" : ""}`}
                        onClick={() => setSortBy(opt.value)}
                     >
                        {opt.label}
                     </button>
                  ))}
               </div>
            </div>

            {/* Category */}
            <div className="filters__group">
               <label className="filters__label">Category</label>
               <div className="filters__chips">
                  {CATEGORIES.map((cat) => (
                     <button
                        key={cat}
                        className={`filters__chip ${selectedCategory === cat ? "filters__chip--active" : ""}`}
                        onClick={() => setSelectedCategory(cat)}
                     >
                        {cat}
                     </button>
                  ))}
               </div>
            </div>

            {/* Artist */}
            <div className="filters__group">
               <label className="filters__label">Artist</label>
               <div className="filters__chips">
                  {["All", ...artists].map((a) => (
                     <button
                        key={a}
                        className={`filters__chip ${selectedArtist === a ? "filters__chip--active" : ""}`}
                        onClick={() => setSelectedArtist(a)}
                     >
                        {a}
                     </button>
                  ))}
               </div>
            </div>

            {/* Price Range */}
            <div className="filters__group">
               <label className="filters__label">Price Range (USD)</label>
               <div className="filters__price-range">
                  <div className="filters__price-input-wrap">
                     <span className="filters__price-prefix">$</span>
                     <input
                        type="number"
                        placeholder="Min"
                        value={priceMin}
                        onChange={(e) => setPriceMin(e.target.value)}
                        className="filters__price-input"
                        min="0"
                        step="0.1"
                     />
                  </div>
                  <span className="filters__price-sep">—</span>
                  <div className="filters__price-input-wrap">
                     <span className="filters__price-prefix">$</span>
                     <input
                        type="number"
                        placeholder="Max"
                        value={priceMax}
                        onChange={(e) => setPriceMax(e.target.value)}
                        className="filters__price-input"
                        min="0"
                        step="0.1"
                     />
                  </div>
               </div>
            </div>

            {/* Actions */}
            <div className="filters__actions">
               <button
                  className="filters__btn filters__btn--reset"
                  onClick={handleReset}
               >
                  Reset
               </button>
               <button
                  className="filters__btn filters__btn--apply"
                  onClick={handleApply}
               >
                  Apply Filters
               </button>
            </div>
         </div>
      </div>
   );
};

export default Filters;
