export default function Custom404() {
  return (
    <div style={container}>
      <h1 style={title}>404</h1>
      <p style={subtitle}>Page Not Found</p>
      <a href="/" style={link}>
        ← Back to home
      </a>
    </div>
  );
}

const container = {
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#0f172a',
  color: '#e2e8f0',
  fontFamily: 'system-ui, sans-serif',
};

const title = {
  fontSize: '6rem',
  margin: 0,
  fontWeight: 'bold',
};

const subtitle = {
  fontSize: '1.5rem',
  margin: '10px 0 20px',
  opacity: 0.8,
};

const link = {
  textDecoration: 'none',
  color: '#38bdf8',
  fontSize: '1rem',
  border: '1px solid #38bdf8',
  padding: '8px 16px',
  borderRadius: '8px',
  transition: 'all 0.2s ease',
};