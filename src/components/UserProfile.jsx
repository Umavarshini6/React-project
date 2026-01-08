import React, { useState } from 'react';
import { Box, Typography, Avatar, Button, Grid } from '@mui/material';
import PostCard from './PostCard';
import UserListModal from './UserListModal';

export default function UserProfile({ username, posts, onNavigate, onLike, onComment, onSave, onDelete, currentUser, allUsers = [], onFollow }) {

    // Derived state for counts
    let profileUser = allUsers.find(u => u.username === username);
    if (!profileUser && currentUser?.username === username) {
        profileUser = currentUser;
    }
    profileUser = profileUser || { following: [] };
    const followersCount = allUsers.filter(u => (u.following || []).includes(username)).length;
    const followingCount = (profileUser.following || []).length;

    const isFollowing = (currentUser?.following || []).includes(username);
    const isMe = currentUser?.username === username;

    const [modalOpen, setModalOpen] = React.useState(false);

    const handleMessageClick = () => {
        if (onNavigate) {
            // We need to pass data to tell App to open chat with this user
            // But handleNavigate currently takes (viewName, data). 
            // In App.js, if we support a way to set chatTarget directly from navigate, that's best.
            // Current App.js handleNavigate: setView(viewName); if (data) setActiveProfile(data);
            // This logic in App.js is a bit rigid for Chat.
            // Let's rely on App.js modification to handle 'chatWindow' + targetUser
            onNavigate('chatWindow', username);
        }
    };
    const [modalTitle, setModalTitle] = React.useState('');
    const [modalUsers, setModalUsers] = React.useState([]);

    const handleFollowClick = () => {
        if (onFollow) onFollow(username);
    };

    const handleOpenFollowers = () => {
        const followers = allUsers.filter(u => (u.following || []).includes(username));
        setModalUsers(followers);
        setModalTitle('Followers');
        setModalOpen(true);
    };

    const handleOpenFollowing = () => {
        const followingUsernames = profileUser.following || [];
        // Map over the names to ensure we show everyone, even if they aren't in allUsers DB anymore
        const following = followingUsernames.map(name => {
            const foundUser = allUsers.find(u => u.username === name);
            if (foundUser) return foundUser;
            return {
                username: name,
                fullName: 'User not found',
                avatarUrl: ''
            };
        });
        setModalUsers(following);
        setModalTitle('Following');
        setModalOpen(true);
    };

    const userPosts = posts.filter(post => post.username === username);

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 3 }}>
                <Avatar
                    src={profileUser?.avatarUrl}
                    sx={{
                        width: 80,
                        height: 80,
                        fontSize: '2rem',
                        background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                    }}
                >
                    {username?.charAt(0).toUpperCase()}
                </Avatar>
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>{username}</Typography>
                    <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                        <Typography><strong>{userPosts.length}</strong> posts</Typography>
                        <Typography
                            onClick={handleOpenFollowers}
                            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                        >
                            <strong>{followersCount}</strong> followers
                        </Typography>
                        <Typography
                            onClick={handleOpenFollowing}
                            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                        >
                            <strong>{followingCount}</strong> following
                        </Typography>
                    </Box>
                    {!isMe && (
                        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                            <Button
                                variant={isFollowing ? "outlined" : "contained"}
                                color="primary"
                                sx={{ textTransform: 'none', px: 3 }}
                                onClick={handleFollowClick}
                            >
                                {isFollowing ? 'Following' : 'Follow'}
                            </Button>
                            <Button
                                variant="outlined"
                                sx={{ textTransform: 'none' }}
                                onClick={handleMessageClick}
                            >
                                Message
                            </Button>
                        </Box>
                    )}
                </Box>
            </Box>

            <Box>
                {userPosts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                        onNavigate={onNavigate}
                        onLike={onLike}
                        onComment={onComment}
                        onSave={onSave}
                        onDelete={onDelete}
                        currentUser={currentUser}
                        allUsers={allUsers}
                    />
                ))}
                {userPosts.length === 0 && (
                    <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
                        No posts yet.
                    </Typography>
                )}
            </Box>

            <UserListModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={modalTitle}
                users={modalUsers}
                onNavigate={onNavigate}
            />
        </Box>
    );
}
