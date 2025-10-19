import React, { useState, useEffect } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Avatar,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Chip,
    Paper,
    CircularProgress,
    Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import DiamondIcon from '@mui/icons-material/Diamond';

const LeaderboardCard = styled(Card)({
    maxWidth: 600,
    margin: '20px auto',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: 16,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
});

const HeaderBox = styled(Box)({
    textAlign: 'center',
    padding: '20px',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    borderRadius: '16px 16px 0 0',
    position: 'relative',
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: -10,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 0,
        height: 0,
        borderLeft: '20px solid transparent',
        borderRight: '20px solid transparent',
        borderTop: '10px solid #f5576c',
    }
});

const RewardBox = styled(Box)({
    display: 'flex',
    justifyContent: 'space-around',
    padding: '20px',
    gap: '10px',
    flexWrap: 'wrap'
});

const PlayerListItem = styled(ListItem)(({ position, theme }) => ({
    background: position === 1
        ? 'linear-gradient(135deg, #FFD700, #FFA500)'
        : position === 2
            ? 'linear-gradient(135deg, #C0C0C0, #A8A8A8)'
            : position === 3
                ? 'linear-gradient(135deg, #CD7F32, #B87333)'
                : 'rgba(255, 255, 255, 0.05)',
    margin: '8px 0',
    borderRadius: 12,
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s',
    '&:hover': {
        transform: 'translateY(-3px)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
        cursor: 'pointer',
    }
}));

const PositionBadge = styled(Box)(({ position }) => ({
    width: 40,
    height: 40,
    minWidth: 40,
    minHeight: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    color: position <= 3 ? '#fff' : '#FFD700',
    borderRadius: '50%',
    marginRight: 12,
    background: position > 3 ? 'rgba(255, 255, 255, 0.1)' : 'transparent'
}));

const RewardCard = styled(Paper)({
    padding: '15px 20px',
    textAlign: 'center',
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(8px)',
    border: '1.5px solid rgba(255, 255, 255, 0.25)',
    borderRadius: 16,
    minWidth: 140,
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    transition: 'transform 0.2s, box-shadow 0.2s',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
    }
});

function Leaderboard() {
    const [players, setPlayers] = useState([]);
    const [lowestPlayers, setLowestPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchLeaderboard();
        fetchLowestPlayers();
    }, []);

    const fetchLeaderboard = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3000/api/users/top/10');
            if (!response.ok) throw new Error('Failed to fetch leaderboard');
            const data = await response.json();
            setPlayers(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const fetchLowestPlayers = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3000/api/users/lowest/3');
            if (!response.ok) throw new Error('Failed to fetch lowest players');
            const data = await response.json();
            setLowestPlayers(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const getPositionIcon = (position) => {
        if (position === 1) return '👑';
        if (position === 2) return '🥈';
        if (position === 3) return '🥉';
        return position;
    };

    return (
        <LeaderboardCard>
            <HeaderBox>
                <Typography variant="h3" sx={{ fontWeight: 'bold', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    🏆 Top Cats! 🏆
                </Typography>
            </HeaderBox>

            <RewardBox>
                {lowestPlayers.map((player, index) => (
                    <RewardCard key={player.id || index} elevation={3}>
                        <ListItemAvatar sx={{ ml: "30%" }}>
                            <Avatar
                                src={player.image}
                                alt={player.name}
                                sx={{ border: '2px solid white' }}
                            >
                                {(player.name || 'U').charAt(0).toUpperCase()}
                            </Avatar>
                        </ListItemAvatar>

                        <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                            {`${player.name}`}
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mt: 1 }}>
                            <DiamondIcon sx={{ color: '#4FC3F7' }} />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                {player.score || 0}
                            </Typography>
                        </Box>
                    </RewardCard>
                ))}
            </RewardBox>


            <CardContent sx={{ p: 3 }}>
                {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                        <CircularProgress sx={{ color: 'white' }} />
                    </Box>
                ) : error ? (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                ) : (
                    <Box sx={{
                        maxHeight: 400, overflow: 'auto',
                        scrollbarWidth: 'none',
                        '&::-webkit-scrollbar': { display: 'none' },
                    }}>
                        <List>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 2, mb: 2, color: 'white' }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Pos.</Typography>
                                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', flex: 1, ml: 8 }}>Player</Typography>
                                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Gems Won</Typography>
                            </Box>

                            {players.map((player, index) => (
                                <PlayerListItem key={player.id || index} position={index + 1}>
                                    <PositionBadge position={index + 1}>
                                        {getPositionIcon(index + 1)}
                                    </PositionBadge>

                                    <ListItemAvatar sx={{ ml: 2 }}>
                                        <Avatar
                                            src={player.image}
                                            alt={player.name}
                                            sx={{ border: '2px solid white' }}
                                        >
                                            {(player.name || 'U').charAt(0).toUpperCase()}
                                        </Avatar>
                                    </ListItemAvatar>

                                    <ListItemText
                                        primary={
                                            <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'white' }}>
                                                {player.name || 'Unknown Player'}
                                            </Typography>
                                        }
                                        secondary={
                                            player.level && (
                                                <Chip
                                                    label={`Level ${player.level}`}
                                                    size="small"
                                                    sx={{
                                                        background: 'rgba(255, 255, 255, 0.3)',
                                                        color: 'white',
                                                        fontWeight: 'bold'
                                                    }}
                                                />
                                            )
                                        }
                                    />

                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <DiamondIcon sx={{ color: '#4FC3F7' }} />
                                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'white' }}>
                                            {player.score || 0}
                                        </Typography>
                                    </Box>
                                </PlayerListItem>
                            ))}
                        </List>
                    </Box>
                )}
            </CardContent>

        </LeaderboardCard>
    );
}

export default Leaderboard;
