import { useProducts } from "../contexts/ProductsContext";

function ProductPage() {
  const { products, loading, error } = useProducts();

  return (
    <div style={{ padding: "2rem", maxWidth: 800, margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>Tutti i prodotti</h2>

      {loading && <p style={{ textAlign: "center" }}>Caricamento…</p>}
      {error && (
        <p style={{ textAlign: "center", color: "crimson" }}>Errore: {error}</p>
      )}

      {!loading && !error && (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {products.map((prod) => (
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

      {!loading && !error && products.length === 0 && (
        <p style={{ textAlign: "center" }}>Nessun prodotto da mostrare.</p>
      )}
    </div>
  );
}

export default ProductPage;
