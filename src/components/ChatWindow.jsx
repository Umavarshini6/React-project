import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, TextField, Button, Avatar, IconButton, Paper, AppBar, Toolbar } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SendIcon from '@mui/icons-material/Send';

export default function ChatWindow({ user, targetUser, messages = [], onSendMessage, onBack, allUsers = [] }) {
    const [text, setText] = useState('');
    const messagesEndRef = useRef(null);

    const targetUserData = allUsers.find(u => u.username === targetUser);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onSendMessage(targetUser, text);
            setText('');
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)', bgcolor: '#fff' }}>
            <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #dbdbdb' }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" onClick={onBack} sx={{ mr: 1 }}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Avatar
                        src={targetUserData?.avatarUrl}
                        sx={{ width: 32, height: 32, mr: 1, bgcolor: 'primary.main' }}
                    >
                        {targetUser.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>{targetUser}</Typography>
                </Toolbar>
            </AppBar>

            <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 1 }}>
                {messages.map((msg) => {
                    const isMe = msg.from === user.username;
                    return (
                        <Box
                            key={msg.id}
                            sx={{
                                alignSelf: isMe ? 'flex-end' : 'flex-start',
                                maxWidth: '70%',
                                bgcolor: isMe ? '#efefef' : 'white',
                                border: isMe ? 'none' : '1px solid #dbdbdb',
                                borderRadius: 2,
                                px: 2,
                                py: 1
                            }}
                        >
                            <Typography variant="body1">{msg.text}</Typography>
                            {msg.post && (
                                <Box sx={{ mt: 1, borderRadius: 1, overflow: 'hidden', border: '1px solid #ddd' }}>
                                    <img
                                        src={msg.post.image}
                                        alt="Shared post"
                                        style={{ width: '100%', maxHeight: 150, objectFit: 'cover', display: 'block' }}
                                    />
                                    <Box sx={{ p: 1, bgcolor: '#f5f5f5' }}>
                                        <Typography variant="caption" sx={{ fontWeight: 600, display: 'block' }}>
                                            {msg.post.username}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary" noWrap>
                                            {msg.post.caption}
                                        </Typography>
                                    </Box>
                                </Box>
                            )}
                        </Box>
                    );
                })}
                <div ref={messagesEndRef} />
            </Box>

            <Box component="form" onSubmit={handleSend} sx={{ p: 2, borderTop: '1px solid #dbdbdb', display: 'flex', gap: 1 }}>
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Message..."
                    variant="outlined"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    sx={{ bgcolor: '#fafafa', borderRadius: 4, '& fieldset': { borderRadius: 4 } }}
                />
                <IconButton type="submit" color="primary" disabled={!text.trim()}>
                    <SendIcon />
                </IconButton>
            </Box>
        </Box>
    );
}
