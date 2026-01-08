import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Box, IconButton, Container, Avatar, TextField, InputAdornment, List, ListItem, ListItemAvatar, ListItemText, Paper, ClickAwayListener, Badge, Popover } from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SendIcon from "@mui/icons-material/Send";
import Notifications from "./Notifications";

export default function Navbar({ user, posts, onLogout, onNavigate, notificationsCount = 0, messageNotificationsCount = 0, notifications = [], onMarkRead, allUsers = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);

  const handleNotificationClick = (event) => {
    setNotificationAnchorEl(event.currentTarget);
    if (onMarkRead) {
      onMarkRead();
    }
  };

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  const openNotifications = Boolean(notificationAnchorEl);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setSearchResults([]);
      return;
    }
    const results = allUsers.filter(u =>
      u.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(results);
  }, [searchTerm, allUsers]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setShowResults(true);
  };

  const handleUserClick = (username) => {
    if (onNavigate) {
      onNavigate('profile', username);
      setSearchTerm("");
      setShowResults(false);
    }
  };

  return (
    <AppBar position="sticky" sx={{ bgcolor: "background.paper", color: "text.primary" }}>
      <Container maxWidth="xl" disableGutters>
        <Toolbar sx={{ justifyContent: "space-between", minHeight: { xs: 56, sm: 64 }, px: { xs: 1 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => onNavigate && onNavigate('feed')}>
            <CameraAltIcon fontSize="large" sx={{ mr: 1 }} />
            <Typography
              variant="h5"
              component="div"
              sx={{
                fontFamily: "'Grand Hotel', cursive",
                fontSize: "1.8rem",
                cursor: "pointer",
                display: { xs: "none", sm: "block" }
              }}
            >
              Mini Instagram
            </Typography>
          </Box>

          {/* Search Bar */}
          <ClickAwayListener onClickAway={() => setShowResults(false)}>
            <Box sx={{ position: 'relative', width: '40%', maxWidth: 200 }}>
              <TextField
                size="small"
                placeholder="Search"
                variant="outlined"
                value={searchTerm}
                onChange={handleSearchChange}
                onClick={() => setShowResults(true)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                  sx: { bgcolor: '#efefef', borderRadius: 2, fontSize: '0.9rem' }
                }}
                sx={{ width: '100%' }}
              />
              {showResults && searchResults.length > 0 && (
                <Paper sx={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, mt: 0.5, maxHeight: 200, overflow: 'auto' }}>
                  <List dense>
                    {searchResults.map((result) => (
                      <ListItem button key={result.username} onClick={() => handleUserClick(result.username)}>
                        <ListItemAvatar>
                          <Avatar sx={{ width: 30, height: 30, bgcolor: 'primary.main', fontSize: '0.8rem' }}>
                            {result.username.charAt(0).toUpperCase()}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary={result.username} />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              )}
            </Box>
          </ClickAwayListener>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={handleNotificationClick} sx={{ color: 'text.primary' }}>
              <Badge badgeContent={notificationsCount} color="error">
                <FavoriteBorderIcon />
              </Badge>
            </IconButton>
            <Popover
              open={openNotifications}
              anchorEl={notificationAnchorEl}
              onClose={handleNotificationClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              PaperProps={{
                sx: { width: 360, maxHeight: 400 }
              }}
            >
              <Notifications
                notifications={notifications}
                onNavigate={(view, data) => {
                  if (onNavigate) onNavigate(view, data);
                  handleNotificationClose();
                }}
              />
            </Popover>
            <IconButton onClick={() => onNavigate && onNavigate('chatList')} sx={{ color: 'text.primary' }}>
              <Badge badgeContent={messageNotificationsCount} color="error">
                <SendIcon />
              </Badge>
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar
                alt={user?.username}
                src={user?.avatarUrl}
                sx={{ width: 32, height: 32, cursor: 'pointer' }}
                onClick={() => onNavigate && onNavigate('profile', user.username)}
              />
            </Box>
            <IconButton onClick={() => onNavigate && onNavigate('settings')} sx={{ color: 'text.primary' }}>
              <SettingsIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
