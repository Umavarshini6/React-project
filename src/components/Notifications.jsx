import React from 'react';
import { Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, Divider } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import SendIcon from '@mui/icons-material/Send';

export default function Notifications({ notifications = [], onNavigate }) {
    const getIcon = (type) => {
        switch (type) {
            case 'like': return <FavoriteIcon sx={{ color: 'error.main', fontSize: 16 }} />;
            case 'follow': return <PersonAddIcon sx={{ color: 'primary.main', fontSize: 16 }} />;
            case 'comment': return <ChatBubbleIcon sx={{ color: 'info.main', fontSize: 16 }} />;
            case 'message': return <SendIcon sx={{ color: 'secondary.main', fontSize: 16 }} />;
            default: return null;
        }
    };

    const getMessage = (notification) => {
        switch (notification.type) {
            case 'like': return `liked your post.`;
            case 'follow': return `started following you.`;
            case 'comment': return `commented: "${notification.preview}"`;
            case 'message': return `sent you a message`;
            default: return '';
        }
    };

    const handleNotificationClick = (notification) => {
        if (notification.type === 'message') {
            // If it's a message, go to chat with that user
            onNavigate && onNavigate('chatWindow', notification.sender || notification.username);
        } else {
            // Otherwise go to profile
            onNavigate && onNavigate('profile', notification.username);
        }
    };

    return (
        <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, px: 2, pt: 2 }}>Notifications</Typography>
            {notifications.length === 0 ? (
                <Typography color="text.secondary" sx={{ textAlign: 'center', mt: 4, mb: 4 }}>
                    No notifications yet.
                </Typography>
            ) : (
                <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                    {notifications.map((notification, index) => (
                        <React.Fragment key={notification.id}>
                            <ListItem alignItems="center" sx={{ position: 'relative' }} button onClick={() => handleNotificationClick(notification)}>
                                <ListItemAvatar sx={{ position: 'relative' }}>
                                    <Avatar
                                        src={notification.userAvatar}
                                        alt={notification.username}
                                        sx={{ cursor: 'pointer' }}
                                    >
                                        {notification.username.charAt(0).toUpperCase()}
                                    </Avatar>
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            bottom: 0,
                                            right: 8,
                                            bgcolor: 'background.paper',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            p: 0.2
                                        }}
                                    >
                                        {getIcon(notification.type)}
                                    </Box>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={
                                        <Typography component="span" variant="body2" color="text.primary">
                                            <Box
                                                component="span"
                                                fontWeight={600}
                                                sx={{ cursor: 'pointer' }}
                                            >
                                                {notification.username}
                                            </Box>
                                            {" "}{getMessage(notification)}
                                        </Typography>
                                    }
                                    secondary={
                                        <Typography component="span" variant="caption" color="text.secondary">
                                            {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </Typography>
                                    }
                                />
                            </ListItem>
                            {index < notifications.length - 1 && <Divider component="li" />}
                        </React.Fragment>
                    ))}
                </List>
            )}
        </Box>
    );
}
