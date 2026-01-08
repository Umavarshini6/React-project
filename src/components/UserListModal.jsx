import { Dialog, DialogTitle, List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, DialogContent, Typography, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function UserListModal({ open, onClose, title, users = [], onNavigate, actionLabel, onAction }) {
    const handleUserClick = (username) => {
        if (onNavigate) {
            onNavigate('profile', username);
        } else if (!onAction) {
            // If no navigation and no specific action button (but clicked row), maybe close?
            onClose();
        }
    };

    const handleActionClick = (e, username) => {
        e.stopPropagation(); // Prevent row click
        if (onAction) {
            onAction(username);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>{title}</Typography>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ p: 0 }}>
                {users.length === 0 ? (
                    <Typography sx={{ p: 3, textAlign: 'center', color: 'text.secondary' }}>
                        No users to show.
                    </Typography>
                ) : (
                    <List sx={{ pt: 0 }}>
                        {users.map((user) => (
                            <ListItem
                                button
                                key={user.username}
                                onClick={() => handleUserClick(user.username)}
                                secondaryAction={
                                    actionLabel && (
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={(e) => handleActionClick(e, user.username)}
                                            sx={{ textTransform: 'none', borderRadius: 5, px: 2 }}
                                        >
                                            {actionLabel}
                                        </Button>
                                    )
                                }
                                sx={{ py: 1.5 }}
                            >
                                <ListItemAvatar>
                                    <Avatar
                                        src={user.avatarUrl}
                                        sx={{ width: 40, height: 40, bgcolor: 'primary.main', mr: 1 }}
                                    >
                                        {user.username.charAt(0).toUpperCase()}
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={<Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{user.username}</Typography>}
                                    secondary={user.fullName}
                                />
                            </ListItem>
                        ))}
                    </List>
                )}
            </DialogContent>
        </Dialog>
    );
}
