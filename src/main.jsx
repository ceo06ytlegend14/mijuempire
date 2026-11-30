import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

class ImperialErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0b0807',
            color: '#f5ecd9',
            padding: 24,
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: 460,
              padding: 24,
              borderRadius: 16,
              border: '1px solid rgba(212,164,76,0.45)',
              background: '#16100d',
              textAlign: 'center',
            }}
          >
            <h2 style={{ margin: '0 0 8px', color: '#f7d37c', fontSize: 20 }}>
              Imperial Dashboard Recovery
            </h2>
            <p style={{ margin: '0 0 16px', fontSize: 13, color: '#cbb89b' }}>
              {String(this.state.error?.message || this.state.error)}
            </p>
            <button
              onClick={() => {
                try {
                  localStorage.clear();
                } catch {}
                window.location.reload();
              }}
              style={{
                padding: '10px 18px',
                borderRadius: 8,
                border: 'none',
                background: 'linear-gradient(180deg,#f3ce78,#b87e28)',
                color: '#1a0d05',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Reset &amp; Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ImperialErrorBoundary>
      <App />
    </ImperialErrorBoundary>
  </React.StrictMode>
);
