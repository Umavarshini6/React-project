import React, { useState } from 'react';
import { Box, Typography, Avatar, Button, Card, CardContent, Divider, TextField, IconButton, List, ListItem, ListItemAvatar, ListItemText, Dialog, DialogContent } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function Settings({ user, onLogout, onUpdateUser, sessions = [], onAddAccount, onSwitchAccount, notifications = [] }) {
    const [isEditing, setIsEditing] = useState(false);
    const [openAddAccount, setOpenAddAccount] = useState(false);
    const [loginUsername, setLoginUsername] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    const handleAddAccountSubmit = (e) => {
        e.preventDefault();
        // Reuse login logic - simpler version for modal
        const existingUsers = JSON.parse(localStorage.getItem("mini_insta_users") || "[]");
        const foundUser = existingUsers.find(u => u.username === loginUsername && u.password === loginPassword);

        if (foundUser) {
            onAddAccount(foundUser); // Pass full user object
            setOpenAddAccount(false);
            setLoginUsername("");
            setLoginPassword("");
        } else {
            alert("Invalid credentials");
        }
    };
    const [formData, setFormData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        dob: user?.dob || '',
        avatarUrl: user?.avatarUrl || ''
    });

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, avatarUrl: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    if (!user) return null;

    const handleSave = () => {
        onUpdateUser(formData);
        setIsEditing(false);
    };

    return (
        <Card sx={{ borderRadius: 2, border: '1px solid #dbdbdb', boxShadow: "none", p: 2 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>Settings</Typography>
                    {!isEditing && (
                        <Button
                            startIcon={<EditIcon />}
                            onClick={() => setIsEditing(true)}
                            sx={{ textTransform: 'none' }}
                        >
                            Edit
                        </Button>
                    )}
                </Box>

                <Box sx={{ position: 'relative' }}>
                    <Avatar
                        src={isEditing ? formData.avatarUrl : user.avatarUrl}
                        sx={{
                            width: 100,
                            height: 100,
                            fontSize: '2.5rem',
                            mb: 1,
                            background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                        }}
                    >
                        {user.username.charAt(0).toUpperCase()}
                    </Avatar>
                    {isEditing && (
                        <Box sx={{ mt: 1, mb: 2, textAlign: 'center' }}>
                            <Button
                                variant="outlined"
                                component="label"
                                size="small"
                                sx={{ textTransform: 'none' }}
                            >
                                Change Photo
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </Button>
                        </Box>
                    )}
                </Box>

                {/* Read-Only View */}
                {!isEditing ? (
                    <Box sx={{ width: '100%', textAlign: 'left' }}>
                        <Typography variant="overline" color="text.secondary">Username</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2 }}>{user.username}</Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="overline" color="text.secondary">Full Name</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2 }}>{user.fullName || "Not provided"}</Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="overline" color="text.secondary">Email</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2 }}>{user.email || "Not provided"}</Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="overline" color="text.secondary">Phone</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2 }}>{user.phone || "Not provided"}</Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="overline" color="text.secondary">Date of Birth</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2 }}>{user.dob || "Not provided"}</Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="overline" color="text.secondary">Account Type</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2 }}>Personal</Typography>
                    </Box>
                ) : (
                    // Edit View
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Full Name"
                            fullWidth
                            variant="outlined"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                        <TextField
                            label="Email"
                            fullWidth
                            variant="outlined"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                        <TextField
                            label="Phone Number"
                            fullWidth
                            variant="outlined"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                        <TextField
                            label="Date of Birth"
                            type="date"
                            fullWidth
                            variant="outlined"
                            InputLabelProps={{ shrink: true }}
                            value={formData.dob}
                            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        />

                        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                            <Button
                                variant="outlined"
                                color="inherit"
                                fullWidth
                                onClick={() => setIsEditing(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={handleSave}
                            >
                                Save Changes
                            </Button>
                        </Box>
                    </Box>
                )}

                {!isEditing && (
                    <>
                        <Divider sx={{ width: '100%', my: 2 }} />
                        <Box sx={{ width: '100%', textAlign: 'left' }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Switch Accounts</Typography>
                            <List dense sx={{ width: '100%', bgcolor: 'background.paper' }}>
                                {sessions.map((session) => (
                                    <ListItem
                                        key={session.username}
                                        button
                                        onClick={() => onSwitchAccount(session.username)}
                                        secondaryAction={
                                            session.username === user.username ? (
                                                <CheckCircleIcon color="primary" />
                                            ) : notifications.some(n => n.targetUser === session.username && !n.read) ? (
                                                <Box
                                                    sx={{
                                                        width: 12,
                                                        height: 12,
                                                        bgcolor: 'error.main',
                                                        borderRadius: '50%',
                                                        mr: 1
                                                    }}
                                                />
                                            ) : null
                                        }
                                    >
                                        <ListItemAvatar>
                                            <Avatar src={session.avatarUrl}>{session.username.charAt(0)}</Avatar>
                                        </ListItemAvatar>
                                        <ListItemText primary={session.username} />
                                    </ListItem>
                                ))}
                                <ListItem button onClick={() => setOpenAddAccount(true)}>
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: 'transparent', border: '1px solid #ccc', color: '#666' }}>
                                            <AddIcon />
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText primary="Add Account" />
                                </ListItem>
                            </List>
                        </Box>

                        <Button
                            variant="outlined"
                            color="error"
                            fullWidth
                            onClick={onLogout}
                            sx={{ textTransform: 'none', fontWeight: 600, mt: 2 }}
                        >
                            Log Out
                        </Button>
                    </>
                )}
            </CardContent>

            {/* Add Account Modal */}
            <Dialog open={openAddAccount} onClose={() => setOpenAddAccount(false)}>
                <DialogContent sx={{ width: 300, display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
                    <Typography variant="h6" textAlign="center">Add Account</Typography>
                    <form onSubmit={handleAddAccountSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        <TextField
                            label="Username"
                            size="small"
                            fullWidth
                            value={loginUsername}
                            onChange={(e) => setLoginUsername(e.target.value)}
                        />
                        <TextField
                            label="Password"
                            type="password"
                            size="small"
                            fullWidth
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                        />
                        <Button variant="contained" type="submit" fullWidth>Log In</Button>
                    </form>
                </DialogContent>
            </Dialog>
        </Card>
    );
}
