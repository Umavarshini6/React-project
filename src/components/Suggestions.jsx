import React from 'react';
import { Box, Typography, Avatar, Button, Paper } from '@mui/material';

export default function Suggestions({ allUsers = [], currentUser, onFollow }) {
    // Filter users: exclude self and already followed users
    const following = currentUser?.following || [];
    console.log('Suggestions Debug:', {
        currentUsername: currentUser?.username,
        followingList: following,
        allUsersCount: allUsers.length
    });

    const suggestions = allUsers.filter(u => {
        const isSelf = u.username === currentUser?.username;
        // Robust check: handling case sensitivity and potential whitespace
        const isFollowed = following.some(f =>
            f.trim().toLowerCase() === u.username.trim().toLowerCase()
        );
        return !isSelf && !isFollowed;
    });

    if (!currentUser || !allUsers || suggestions.length === 0) return null;

    return (
        <Paper elevation={0} sx={{ p: 2, mb: 3, border: '1px solid #dbdbdb', borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}>
                Suggestions for you
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {suggestions.slice(0, 5).map(user => (
                    <Box key={user.username} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar
                                src={user.avatarUrl}
                                sx={{
                                    width: 32,
                                    height: 32,
                                    fontSize: '0.8rem',
                                    bgcolor: 'primary.main'
                                }}
                            >
                                {user.username.charAt(0).toUpperCase()}
                            </Avatar>
                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                                    {user.username}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Suggested for you
                                </Typography>
                            </Box>
                        </Box>
                        <Button
                            size="small"
                            sx={{ textTransform: 'none', fontSize: '0.8rem', fontWeight: 600 }}
                            onClick={() => onFollow(user.username)}
                        >
                            Follow
                        </Button>
                    </Box>
                ))}
            </Box>
        </Paper>
    );
}
