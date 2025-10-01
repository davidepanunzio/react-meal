import { useState } from "react";
import { useProducts } from "../contexts/ProductsContext";

function MerchPage() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Ricava le categorie uniche dai prodotti
  const categories = Array.from(new Set(products.map((p) => p.category)));

  // Filtra i prodotti in base a ricerca e categoria
  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || p.category === category)
  );

  return (
    <div style={{ padding: "2rem", maxWidth: 900, margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>Merchandising</h2>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          margin: "1rem 0",
          justifyContent: "center",
        }}
      >
        <input
          type="text"
          placeholder="Cerca per titolo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: 6,
            border: "1px solid #ccc",
            minWidth: 200,
          }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        >
          <option value="">Tutte le categorie</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading && <p style={{ textAlign: "center" }}>Caricamento…</p>}
      {error && (
        <p style={{ textAlign: "center", color: "crimson" }}>Errore: {error}</p>
      )}

      {!loading && !error && (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filtered.map((prod) => (
            <li
              key={prod.id}
              style={{
                background: "#fff",
                margin: "1rem 0",
                padding: "1rem",
                borderRadius: 12,
                boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
              }}
            >
              <img
                src={prod.image}
                alt={prod.title}
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
              />
              <div>
                <h3 style={{ margin: 0, color: "#333" }}>{prod.title}</h3>
                <p style={{ margin: "0.5rem 0", color: "#666" }}>
                  {prod.description}
                </p>
                <strong style={{ color: "#8b3a00" }}>€{prod.price}</strong>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p style={{ textAlign: "center" }}>Nessun prodotto trovato.</p>
      )}
    </div>
  );
}

export default MerchPage;
