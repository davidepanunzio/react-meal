import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [username, setUsername] = useState<string>('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim().length > 0) {
      navigate('/profile');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: 420, margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Login</h2>

      <form onSubmit={handleLogin} style={{ marginTop: '1rem' }}>
        <label htmlFor="username" style={{ display: 'block', marginBottom: 8 }}>
          Username
        </label>
        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Inserisci username"
          style={{
            width: '100%',
            padding: '0.6rem 0.8rem',
            borderRadius: 8,
            border: '1px solid #ccc',
            color: '#333',
            marginBottom: 12,
          }}
        />

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.7rem 1rem',
            borderRadius: 8,
            border: 'none',
            background: '#8b3a00',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Accedi
        </button>
      </form>
    </div>
  );
}

export default LoginPage;

