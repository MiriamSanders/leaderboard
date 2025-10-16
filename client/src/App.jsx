import react from 'react'
import Leaderboard from './components/Leaderboard';
import { Box } from '@mui/material';
import './App.css'
function App() {

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        py: 4,
      }}
    >
      <Leaderboard sx={{ width: '100%', maxWidth: 600 }}>
      </Leaderboard>
    </Box>
  )
}

export default App
