import React, { useState } from 'react';
import { Box, TextField, Button, IconButton, Typography, Card, CardContent, Avatar } from '@mui/material';
import PhotoCamera from '@mui/icons-material/PhotoCamera';

export default function CreatePost({ onPost, user }) {
    const [caption, setCaption] = useState('');
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState('');

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);

            // Convert to Base64 for persistence
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!image) return;

        const newPost = {
            id: Date.now(),
            timestamp: Date.now(),
            username: user ? user.username : 'Anonymous', // defaulting to current user
            image: imageUrl, // this is now a base64 string
            caption: caption,
            likes: 0,
        };

        onPost(newPost);
        setCaption('');
        setImage(null);
        setImageUrl('');
    };

    return (
        <Card sx={{ mb: 4, borderRadius: 3, border: 'none', boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <CardContent sx={{ p: 3 }}>
                <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 700, mb: 1 }}>Create New Post</Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                        <Avatar
                            src={user?.avatarUrl}
                            sx={{ width: 40, height: 40, bgcolor: 'primary.main' }}
                        >
                            {user?.username?.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box sx={{ flexGrow: 1, bgcolor: '#f4f4f4', borderRadius: 4, px: 2, py: 1 }}>
                            <TextField
                                fullWidth
                                placeholder={`What's on your mind, ${user?.username || ''}?`}
                                variant="standard"
                                multiline
                                maxRows={4}
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                InputProps={{ disableUnderline: true }}
                            />
                        </Box>
                    </Box>

                    {imageUrl && (
                        <Box sx={{ mt: 1, position: 'relative', borderRadius: 2, overflow: 'hidden' }}>
                            <img src={imageUrl} alt="Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', backgroundColor: '#f0f0f0' }} />
                        </Box>
                    )}

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, pt: 2, borderTop: '1px solid #f0f0f0' }}>
                        <Box>
                            <input
                                accept="image/*"
                                style={{ display: 'none' }}
                                id="icon-button-file"
                                type="file"
                                onChange={handleImageChange}
                            />
                            <label htmlFor="icon-button-file">
                                <Button
                                    component="span"
                                    startIcon={<PhotoCamera sx={{ color: 'primary.main' }} />}
                                    sx={{ textTransform: 'none', color: 'text.secondary', fontWeight: 600, '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' } }}
                                >
                                    Photo/Video
                                </Button>
                            </label>
                        </Box>

                        <Button
                            variant="contained"
                            type="submit"
                            disabled={!image}
                            sx={{
                                textTransform: 'none',
                                boxShadow: 'none',
                                borderRadius: 6,
                                px: 4,
                                background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                                '&:hover': {
                                    boxShadow: '0 4px 12px rgba(220, 39, 67, 0.3)'
                                }
                            }}
                        >
                            Share
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}
