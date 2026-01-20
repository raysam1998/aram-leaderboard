import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [riotId, setRiotId] = useState('');
  const [playerData, setPlayerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [region, setRegion] = useState('americas');
  const [serverResponse, setServerResponse] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const theme = {
    background: darkMode ? '#1a1a1a' : '#ffffff',
    text: darkMode ? '#e0e0e0' : '#000000',
    cardBg: darkMode ? '#2d2d2d' : '#f5f5f5',
    inputBg: darkMode ? '#3a3a3a' : '#ffffff',
    inputBorder: darkMode ? '#555' : '#ccc',
    errorBg: darkMode ? '#4a1a1a' : '#ffebee',
    errorText: darkMode ? '#ff6b6b' : '#c62828',
    buttonBg: darkMode ? '#4a4a4a' : '#007bff',
    buttonText: darkMode ? '#ffffff' : '#ffffff',
    buttonHover: darkMode ? '#5a5a5a' : '#0056b3',
  };

  const handleLookup = async (e) => {
    e.preventDefault();

    // Reset states
    setError(null);
    setPlayerData(null);
    setServerResponse(null);

    // Validate input format (PlayerName#TAG)
    if (!riotId.includes('#')) {
      setError('Please use format: PlayerName#TAG (e.g., Faker#KR1)');
      return;
    }

    // Split Riot ID into gameName and tagLine
    const [gameName, tagLine] = riotId.split('#');

    if (!gameName || !tagLine) {
      setError('Invalid Riot ID format');
      return;
    }

    setLoading(true);

    try {
      console.log('🔍 Looking up player:', gameName, '#', tagLine, 'in', region);

      const response = await axios.get(
        `http://localhost:3000/api/summoner/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}?region=${region}`,
        { timeout: 10000 }
      );

      console.log('✅ Server response:', response.data);
      setServerResponse(response.data);

      if (response.data.success) {
        setPlayerData(response.data.data);
      } else {
        setError(response.data.error || 'Failed to fetch player data');
      }
    } catch (err) {
      console.error('❌ Error:', err);
      setError(err.response?.data?.error || err.message || 'Error looking up player');
      setServerResponse(err.response?.data || null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={{
        padding: '20px',
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: theme.background,
        color: theme.text,
        minHeight: '100vh',
        transition: 'background-color 0.3s, color 0.3s'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h1>ARAM Leaderboard</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: '8px 16px',
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = theme.buttonHover}
            onMouseOut={(e) => e.target.style.backgroundColor = theme.buttonBg}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <form onSubmit={handleLookup}>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="riotId">Riot ID:</label>
            <input
              id="riotId"
              type="text"
              value={riotId}
              onChange={(e) => setRiotId(e.target.value)}
              placeholder="PlayerName#TAG"
              style={{
                marginLeft: '10px',
                padding: '5px',
                width: '250px',
                backgroundColor: theme.inputBg,
                color: theme.text,
                border: `1px solid ${theme.inputBorder}`,
                borderRadius: '4px'
              }}
            />
          </div>

          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="region">Region:</label>
            <select
              id="region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              style={{
                marginLeft: '10px',
                padding: '5px',
                backgroundColor: theme.inputBg,
                color: theme.text,
                border: `1px solid ${theme.inputBorder}`,
                borderRadius: '4px'
              }}
            >
              <option value="americas">Americas</option>
              <option value="europe">Europe</option>
              <option value="asia">Asia</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '8px 20px',
              cursor: loading ? 'not-allowed' : 'pointer',
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: 'none',
              borderRadius: '4px'
            }}
          >
            {loading ? 'Looking up...' : 'Lookup Player'}
          </button>
        </form>

        {error && (
          <div style={{
            marginTop: '20px',
            padding: '10px',
            backgroundColor: theme.errorBg,
            color: theme.errorText,
            borderRadius: '4px'
          }}>
            Error: {error}
          </div>
        )}

        {playerData && (
          <div style={{ marginTop: '20px' }}>
            <h2>Player Data:</h2>
            <div style={{
              backgroundColor: theme.cardBg,
              padding: '15px',
              borderRadius: '4px'
            }}>
              <p><strong>Game Name:</strong> {playerData.gameName}</p>
              <p><strong>Tag Line:</strong> {playerData.tagLine}</p>
              <p><strong>PUUID:</strong> {playerData.puuid}</p>
            </div>
          </div>
        )}

        {serverResponse && (
          <div style={{ marginTop: '20px' }}>
            <details>
              <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                Show Raw Server Response (Debug)
              </summary>
              <pre style={{
                backgroundColor: theme.cardBg,
                padding: '15px',
                borderRadius: '4px',
                overflow: 'auto',
                fontSize: '12px'
              }}>
                {JSON.stringify(serverResponse, null, 2)}
              </pre>
            </details>
          </div>
        )}
      </div>
    </>
  )
}

export default App
