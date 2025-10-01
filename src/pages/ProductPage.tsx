import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

type ProductSummary = {
  title: string;
  description: string;
};

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Errore ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (!data || !data.title) {
          setProduct(null);
          setError('Prodotto non trovato. Prova un ID tra 1 e 20.');
          return;
        }
        setProduct({ title: data.title, description: data.description });
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Errore sconosciuto';
        setError(message);
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Dettagli prodotto</h2>
      <p style={{ textAlign: 'center', color: '#666' }}>
        ID richiesto: <strong>{id}</strong>
      </p>

      {loading && <p style={{ textAlign: 'center' }}>Caricamento…</p>}
      {error && (
        <p style={{ textAlign: 'center', color: 'crimson' }}>Errore: {error}</p>
      )}

      {!loading && !error && product && (
        <div style={{ background: '#fff', padding: '1rem 1.25rem', borderRadius: 12, boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: '0 0 0.75rem', color: '#333' }}>{product.title}</h3>
          <p style={{ margin: 0, lineHeight: 1.6, color: '#333' }}>{product.description}</p>
        </div>
      )}

      {!loading && !product && !error && (
        <p style={{ textAlign: 'center' }}>Nessun prodotto da mostrare.</p>
      )}
    </div>
  );
}

export default ProductPage;


