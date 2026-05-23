import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { categories, products, sizes } from "../data/products.js";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [size, setSize] = useState("All");
  const [sort, setSort] = useState("popular");

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => product.title.toLowerCase().includes(search.toLowerCase()))
      .filter((product) => category === "All" || product.category === category)
      .filter((product) => size === "All" || product.size.includes(size))
      .sort((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;
        return b.id - a.id;
      });
  }, [search, category, size, sort]);

  return (
    <section className="container page">
      <div className="page-title">
        <p>Fashion Store</p>
        <h1>Shop</h1>
      </div>

      <div className="shop-layout">
        <aside className="filters">
          <h3>Filters</h3>
          <label>Search</label>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search product..." />

          <label>Category</label>
          <div className="chips">
            {categories.map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>

          <label>Size</label>
          <div className="chips small-chips">
            {["All", ...sizes].map((item) => (
              <button key={item} className={size === item ? "active" : ""} onClick={() => setSize(item)}>{item}</button>
            ))}
          </div>
        </aside>

        <div className="shop-content">
          <div className="shop-toolbar">
            <span>{filteredProducts.length} products found</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Newest</option>
              <option value="rating">Rating</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
          <div className="grid products-grid">
            {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
