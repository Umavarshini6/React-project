import React from 'react';
import { Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, Divider } from '@mui/material';

export default function ChatList({ conversations = [], onSelectChat, allUsers = [], unreadCounts = {} }) {
    const getAvatar = (username) => {
        const user = allUsers.find(u => u.username === username);
        return user?.avatarUrl;
    };

    return (
        <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, px: 2 }}>Messages</Typography>
            {conversations.length === 0 ? (
                <Typography color="text.secondary" sx={{ textAlign: 'center', mt: 4 }}>
                    No messages yet.
                </Typography>
            ) : (
                <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                    {conversations.map((chat, index) => (
                        <React.Fragment key={chat.withUser}>
                            <ListItem button onClick={() => onSelectChat(chat.withUser)} alignItems="flex-start">
                                <ListItemAvatar>
                                    <Avatar
                                        src={getAvatar(chat.withUser)}
                                        alt={chat.withUser}
                                        sx={{ bgcolor: 'primary.main' }}
                                    >
                                        {chat.withUser.charAt(0).toUpperCase()}
                                    </Avatar>

                                    {unreadCounts[chat.withUser] > 0 && (
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: 0,
                                                right: 0,
                                                bgcolor: 'error.main',
                                                color: 'white',
                                                borderRadius: '50%',
                                                width: 20,
                                                height: 20,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '0.75rem',
                                                fontWeight: 'bold',
                                                border: '2px solid white'
                                            }}
                                        >
                                            {unreadCounts[chat.withUser]}
                                        </Box>
                                    )}
                                </ListItemAvatar>
                                <ListItemText
                                    primary={<Typography variant="subtitle1" fontWeight={600}>{chat.withUser}</Typography>}
                                    secondary={
                                        <Typography component="span" variant="body2" color="text.secondary" noWrap>
                                            {chat.lastMessage} · {new Date(chat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </Typography>
                                    }
                                />
                            </ListItem>
                            {index < conversations.length - 1 && <Divider variant="inset" component="li" />}
                        </React.Fragment>
                    ))}
                </List>
            )
            }
        </Box >
    );
}
