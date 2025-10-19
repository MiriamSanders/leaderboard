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
      }}
    >
      <Leaderboard sx={{ width: '100%', maxWidth: 600 }}>
      </Leaderboard>
    </Box>
  )
}

export default App
