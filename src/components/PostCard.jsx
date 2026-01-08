import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  IconButton,
  Typography,
  Avatar,
  Box,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ShareIcon from "@mui/icons-material/Share";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { TextField, Button, Menu, MenuItem } from "@mui/material";
import UserListModal from './UserListModal';

const formatTimeAgo = (timestamp) => {
  if (!timestamp) return '';
  const seconds = Math.floor((Date.now() - timestamp) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " YEARS AGO";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " MONTHS AGO";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " DAYS AGO";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " HOURS AGO";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " MINUTES AGO";
  if (seconds < 10) return "JUST NOW";
  return Math.floor(seconds) + " SECONDS AGO";
};

export default function PostCard({ post, onNavigate, onLike, onComment, onSave, onDelete, currentUser, allUsers = [], onSendMessage }) {
  // Removed local state for persistence
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const [likesModalOpen, setLikesModalOpen] = useState(false);
  const [likesModalUsers, setLikesModalUsers] = useState([]);

  const handleLikesClick = () => {
    if (!post.likedBy || post.likedBy.length === 0) return;

    const likers = post.likedBy.map(username => {
      const foundUser = allUsers.find(u => u.username === username);
      if (foundUser) return foundUser;
      return {
        username: username,
        fullName: 'User not found',
        avatarUrl: ''
      };
    });
    setLikesModalUsers(likers);
    setLikesModalOpen(true);
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDelete = () => {
    if (onDelete) onDelete(post.id);
    handleMenuClose();
  };

  const handleLikeClick = () => {
    onLike(post.id);
  };

  const handleSaveClick = () => {
    onSave(post.id);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment(post.id, commentText);
      setCommentText('');
    }
  };

  const [shareModalOpen, setShareModalOpen] = useState(false);

  const handleShareClick = () => {
    setShareModalOpen(true);
  };

  const handleShareConfirm = (targetUsername) => {
    if (onSendMessage) {
      onSendMessage(targetUsername, `Shared a post by ${post.username}`, post);
      alert(`Sent to ${targetUsername}`);
    }
    setShareModalOpen(false);
  };

  const handleProfileClick = () => {
    if (onNavigate) {
      onNavigate('profile', post.username);
    }
  };

  const postAuthor = allUsers.find(u => u.username === post.username);

  return (
    <Card sx={{ mb: 4, borderRadius: 2, border: '1px solid #dbdbdb', boxShadow: "none" }}>
      <CardHeader
        avatar={
          <Avatar
            src={postAuthor?.avatarUrl}
            onClick={handleProfileClick}
            sx={{
              bgcolor: 'primary.main',
              width: 32,
              height: 32,
              fontSize: '0.9rem',
              background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
              cursor: 'pointer'
            }}>
            {post.username.charAt(0).toUpperCase()}
          </Avatar>
        }
        title={
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, cursor: 'pointer' }}
            onClick={handleProfileClick}
          >
            {post.username}
          </Typography>
        }
        action={
          currentUser && currentUser.username === post.username ? (
            <>
              <IconButton aria-label="settings" onClick={handleMenuClick}>
                <MoreVertIcon />
              </IconButton>
              <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleMenuClose}
                MenuListProps={{
                  'aria-labelledby': 'basic-button',
                }}
              >
                <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>Delete</MenuItem>
              </Menu>
            </>
          ) : null
        }
        sx={{ py: 1.5 }}
      />

      <CardMedia
        component="img"
        image={post.image}
        alt="post"
        sx={{
          width: '100%',
          maxHeight: '600px',
          objectFit: 'contain',
          bgcolor: '#fafafa'
        }}
      />

      <CardActions sx={{ px: 1, py: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <Box>
            <IconButton onClick={handleLikeClick} size="large" sx={{ p: 1 }}>
              {/* Check if current user is in the likedBy list */}
              {(post.likedBy || []).includes(currentUser?.username) ? (
                <FavoriteIcon color="error" />
              ) : (
                <FavoriteBorderIcon />
              )}
            </IconButton>
            <IconButton size="large" sx={{ p: 1 }} onClick={() => setShowComments(!showComments)}>
              <ChatBubbleOutlineIcon />
            </IconButton>
            <IconButton size="large" sx={{ p: 1 }} onClick={handleShareClick}>
              <ShareIcon />
            </IconButton>
          </Box>
          <IconButton size="large" sx={{ p: 1 }} onClick={handleSaveClick}>
            {post.saved ? <BookmarkIcon sx={{ color: 'text.primary' }} /> : <BookmarkBorderIcon />}
          </IconButton>
        </Box>
      </CardActions>

      <CardContent sx={{ py: 0, pb: 2 }}>
        <Typography
          variant="nav"
          display="block"
          sx={{ fontWeight: 600, mb: 1, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
          onClick={handleLikesClick}
        >
          {post.likes || 0} likes
        </Typography>
        <Typography variant="body2" component="p">
          <Box component="span" fontWeight={600} mr={1}>
            {post.username}
          </Box>
          {post.caption}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block', fontSize: '0.7rem', textTransform: 'uppercase' }}>
          {formatTimeAgo(post.timestamp || post.id)}
        </Typography>

        {showComments && (
          <Box sx={{ mt: 2 }}>
            {(post.comments || []).map(comment => (
              <Typography key={comment.id} variant="body2" sx={{ mb: 0.5 }}>
                <strong>{comment.username}</strong> {comment.text}
              </Typography>
            ))}

            <Box component="form" onSubmit={handleCommentSubmit} sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
              <TextField
                fullWidth
                variant="standard"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                InputProps={{ disableUnderline: true, sx: { fontSize: '0.9rem' } }}
              />
              <Button
                type="submit"
                disabled={!commentText.trim()}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Post
              </Button>
            </Box>
          </Box>
        )}
      </CardContent>

      <UserListModal
        open={likesModalOpen}
        onClose={() => setLikesModalOpen(false)}
        title="Likes"
        users={likesModalUsers}
        onNavigate={onNavigate}
      />

      <UserListModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        title="Share with"
        users={allUsers.filter(u => u.username !== currentUser?.username)}
        onNavigate={onNavigate} // Allow viewing profile if they click the row
        actionLabel="Send"
        onAction={handleShareConfirm} // Actual share action on button click
      />
    </Card>
  );
}
