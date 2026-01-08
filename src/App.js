import React from "react";
import Navbar from "./components/Navbar";
import Feed from "./components/Feed";
import { Container } from "@mui/material";

import Login from "./components/Login";

import UserProfile from "./components/UserProfile";

// Lifting posts up so we can filter them by user in profile view
// Ideally this would be in a Context or separate data file, but keeping it simple for now
import Settings from "./components/Settings";
import Notifications from "./components/Notifications";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";

// Fixed image paths using placeholder for broken local path
const initialPosts = [
  {
    id: 5,
    username: "varshu", // Updated to match user
    // Using a placeholder since local upload might be missing in public folder
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    caption: "New upload! ✨",
    likes: 0,
  },
  {
    id: 4,
    username: "varshu", // Updated to match user
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    caption: "My uploaded photo",
    likes: 0,
  },
  {
    id: 1,
    username: "varshu", // Updated to match user
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", // Replaced broken image/1.jpg
    caption: "Sunset vibes 🌇",
    likes: 120,
  },
  {
    id: 2,
    username: "john_doe",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    caption: "Weekend 😎",
    likes: 89,
  },
  {
    id: 3,
    username: "travel_girl",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    caption: "Trip ✈️",
    likes: 240,
  },
];

export default function App() {
  const [user, setUser] = React.useState(() => {
    const savedUser = localStorage.getItem('minigram_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [sessions, setSessions] = React.useState(() => {
    const saved = localStorage.getItem('minigram_sessions');
    return saved ? JSON.parse(saved) : [];
  });
  const [allUsers, setAllUsers] = React.useState(() => {
    return JSON.parse(localStorage.getItem("mini_insta_users") || "[]");
  });
  const [view, setView] = React.useState('feed'); // 'feed' or 'profile'
  const [activeProfile, setActiveProfile] = React.useState(null);
  const [chatTarget, setChatTarget] = React.useState(null);

  // We need to move posts state here if we want to share it, but for now 
  // let's just pass the initial list to UserProfile to find their posts. 
  // NOTE: Newly created posts in Feed won't show in Profile unless we lift state up completely.
  // For this demo, let's just use the static list for Profile view.

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('minigram_user', JSON.stringify(userData));

    // Add to sessions if not already present
    const isSessionExists = sessions.some(s => s.username === userData.username);
    if (!isSessionExists) {
      const updatedSessions = [...sessions, userData];
      setSessions(updatedSessions);
      localStorage.setItem('minigram_sessions', JSON.stringify(updatedSessions));
    }

    // Refresh allUsers from storage
    setAllUsers(JSON.parse(localStorage.getItem("mini_insta_users") || "[]"));
  };

  const handleLogout = () => {
    // Remove current user from sessions
    const updatedSessions = sessions.filter(s => s.username !== user.username);
    setSessions(updatedSessions);
    localStorage.setItem('minigram_sessions', JSON.stringify(updatedSessions));

    if (updatedSessions.length > 0) {
      // Switch to next available session
      const nextUser = updatedSessions[0];
      setUser(nextUser);
      localStorage.setItem('minigram_user', JSON.stringify(nextUser));
    } else {
      // No sessions left
      setUser(null);
      localStorage.removeItem('minigram_user');
      setView('feed');
    }
  };

  const handleAddAccount = (userData) => {
    // Similar to login but called from Settings
    handleLogin(userData); // This will switch to the new user and add to sessions
    setView('feed');
  };

  const handleSwitchAccount = (targetUsername) => {
    const targetUser = sessions.find(s => s.username === targetUsername);
    if (targetUser) {
      setUser(targetUser);
      localStorage.setItem('minigram_user', JSON.stringify(targetUser));
      setView('feed');
    }
  };

  const [posts, setPosts] = React.useState(() => {
    const savedPosts = localStorage.getItem('minigram_posts');
    return savedPosts ? JSON.parse(savedPosts) : initialPosts;
  });

  const [notifications, setNotifications] = React.useState(() => {
    const saved = localStorage.getItem('minigram_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const handleNotification = (type, targetUsername, context = {}) => {
    if (targetUsername === user.username) return; // Don't notify self

    const newNotification = {
      id: Date.now(),
      type: type, // 'like', 'comment', 'follow'
      username: user.username,
      userAvatar: user.avatarUrl,
      targetUser: targetUsername,
      timestamp: Date.now(),
      ...context
    };

    const updatedNotifications = [newNotification, ...notifications];
    setNotifications(updatedNotifications);
    localStorage.setItem('minigram_notifications', JSON.stringify(updatedNotifications));
  };

  const handleMarkNotificationsRead = (includeType, excludeType) => {
    const updatedNotifications = notifications.map(n => {
      if (n.targetUser !== user.username) return n;

      const matchesInclude = !includeType || n.type === includeType;
      const matchesExclude = excludeType && n.type === excludeType;

      if (matchesInclude && !matchesExclude) {
        return { ...n, read: true };
      }
      return n;
    });
    setNotifications(updatedNotifications);
    localStorage.setItem('minigram_notifications', JSON.stringify(updatedNotifications));
  };

  const handleMarkMessagesRead = (senderUsername) => {
    const updatedNotifications = notifications.map(n => {
      // Check if it's a message for me from the specific sender
      // We check both username and sender field (from context) to be safe
      if (
        n.type === 'message' &&
        n.targetUser === user.username &&
        (n.username === senderUsername || n.sender === senderUsername) &&
        !n.read
      ) {
        return { ...n, read: true };
      }
      return n;
    });

    // Only update if changes occurred to avoid unnecessary renders
    if (updatedNotifications.some((n, i) => n.read !== notifications[i].read)) {
      setNotifications(updatedNotifications);
      localStorage.setItem('minigram_notifications', JSON.stringify(updatedNotifications));
    }
  };

  const [messages, setMessages] = React.useState(() => {
    const saved = localStorage.getItem('minigram_messages');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSendMessage = (toUser, text, post = null) => {
    const newMessage = {
      id: Date.now(),
      from: user.username,
      to: toUser,
      text: text,
      post: post, // shared post data
      timestamp: Date.now()
    };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem('minigram_messages', JSON.stringify(updatedMessages));

    // Trigger notification for the recipient
    handleNotification('message', toUser, { sender: user.username, preview: text });
  };

  const handleCreatePost = (newPost) => {
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('minigram_posts', JSON.stringify(updatedPosts));

    // Navigate to profile to show the new post in the account that created it
    setActiveProfile(user.username);
    setView('profile');
  };

  const handleLike = (postId) => {
    if (!user) return; // Guard against no user

    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        // Initialize likedBy if it doesn't exist
        const likedBy = post.likedBy || [];
        const isLiked = likedBy.includes(user.username);

        // Calculate new likedBy array
        let newLikedBy;
        if (isLiked) {
          newLikedBy = likedBy.filter(username => username !== user.username);
        } else {
          newLikedBy = [...likedBy, user.username];
          // Trigger notification only on LIKE (not unlike)
          handleNotification('like', post.username, { postId: post.id });
        }

        return {
          ...post,
          likedBy: newLikedBy,
          likes: newLikedBy.length, // Update count based on array length
          liked: !isLiked // Legacy support / convenience, though we'll use likedBy primarily
        };
      }
      return post;
    });
    setPosts(updatedPosts);
    localStorage.setItem('minigram_posts', JSON.stringify(updatedPosts));
  };

  const handleComment = (postId, commentText) => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: Date.now(),
          text: commentText,
          username: user ? user.username : 'Anonymous'
        };
        return {
          ...post,
          comments: [...(post.comments || []), newComment]
        };
      }
      return post;
    });
    // Find the post to get the author
    const targetPost = posts.find(p => p.id === postId);
    if (targetPost) {
      handleNotification('comment', targetPost.username, { postId, preview: commentText });
    }

    setPosts(updatedPosts);
    localStorage.setItem('minigram_posts', JSON.stringify(updatedPosts));
  };

  const handleSave = (postId) => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        return { ...post, saved: !post.saved };
      }
      return post;
    });
    setPosts(updatedPosts);
    localStorage.setItem('minigram_posts', JSON.stringify(updatedPosts));
  };

  const handleDeletePost = (postId) => {
    const updatedPosts = posts.filter(post => post.id !== postId);
    setPosts(updatedPosts);
    localStorage.setItem('minigram_posts', JSON.stringify(updatedPosts));
  };

  const handleFollow = (targetUsername) => {
    if (!user) return;

    let updatedUser = { ...user };
    let updatedAllUsers = [...allUsers];

    // Initialize following array if it doesn't exist
    const currentFollowing = updatedUser.following || [];

    if (currentFollowing.includes(targetUsername)) {
      // Unfollow
      updatedUser.following = currentFollowing.filter(u => u !== targetUsername);
    } else {
      // Follow
      updatedUser.following = [...currentFollowing, targetUsername];
      handleNotification('follow', targetUsername);
    }

    // Create a brand new object for the user to ensure React sees the change
    const newUserState = {
      ...updatedUser,
      following: updatedUser.following
    };

    // Update current user state
    setUser(newUserState);
    localStorage.setItem('minigram_user', JSON.stringify(newUserState));

    // Update key in allUsers list
    updatedAllUsers = updatedAllUsers.map(u => u.username === user.username ? updatedUser : u);
    setAllUsers(updatedAllUsers);
    localStorage.setItem("mini_insta_users", JSON.stringify(updatedAllUsers));
  };

  const handleUpdateUser = (updatedData) => {
    // Preserve existing data but overwrite with new data
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('minigram_user', JSON.stringify(newUser));

    // Also update this user in the 'mini_insta_users' list for login next time
    const existingUsers = allUsers.map(u => u.username === user.username ? newUser : u);
    setAllUsers(existingUsers);
    localStorage.setItem("mini_insta_users", JSON.stringify(existingUsers));

    // CRITICAL: Also update the 'sessions' list, otherwise switching accounts reverts to old data
    const updatedSessions = sessions.map(s => s.username === user.username ? newUser : s);
    setSessions(updatedSessions);
    localStorage.setItem('minigram_sessions', JSON.stringify(updatedSessions));
  };

  const handleNavigate = (viewName, data) => {
    setView(viewName);
    if (data) {
      if (viewName === 'chatWindow') {
        setChatTarget(data);
        handleMarkMessagesRead(data);
      } else {
        setActiveProfile(data);
      }
    }
  };

  if (!user && sessions.length === 0) {
    return <Login onLogin={handleLogin} />;
  } else if (!user && sessions.length > 0) {
    // Should generally match handleLogout logic, but just in case
    setUser(sessions[0]);
    return null;
  }

  return (
    <>
      <Navbar
        user={user}
        posts={posts}
        onLogout={handleLogout}
        onNavigate={(view, data) => {
          handleNavigate(view, data);
        }}
        notificationsCount={notifications.filter(n => n.targetUser === user.username && !n.read && n.type !== 'message').length}
        messageNotificationsCount={new Set(notifications.filter(n => n.targetUser === user.username && !n.read && n.type === 'message').map(n => n.username)).size}
        notifications={notifications.filter(n => n.targetUser === user.username && n.type !== 'message')}
        onMarkRead={() => handleMarkNotificationsRead(null, 'message')}
        allUsers={allUsers}
      />
      <Container maxWidth="xl" sx={{ marginTop: 3 }}>
        {view === 'feed' ? (
          <Feed
            onNavigate={handleNavigate}
            user={user}
            // Filter posts: Show only my posts AND posts from people I follow
            posts={posts.filter(p =>
              p.username === user.username ||
              (user.following || []).includes(p.username)
            )}
            onPost={handleCreatePost}
            onLike={handleLike}
            onComment={handleComment}
            onShare={(postId) => {
              // Logic handled in PostCard by selecting user, then we need a way to send message
              // Actually, PostCard will call this with a target user? 
              // No, let's pass a function that takes (username, text) - basically handleSendMessage
              // But usually we just want to pass the general "send message" function or "share" function.
              // Let's pass handleSendMessage directly down as onShare for now to be flexible, 
              // OR define a specific share handler.
            }}
            onSendMessage={handleSendMessage}
            onComment={handleComment}
            onSave={handleSave}
            onDelete={handleDeletePost}
            currentUser={user}
            allUsers={allUsers}
            onFollow={handleFollow}
          />
        ) : view === 'settings' ? (
          <Settings
            user={user}
            sessions={sessions}
            onLogout={handleLogout}
            onUpdateUser={handleUpdateUser}
            onAddAccount={handleAddAccount}
            onSwitchAccount={handleSwitchAccount}
            notifications={notifications}
          />
        ) : view === 'notifications' ? (
          <Notifications
            notifications={notifications.filter(n => n.targetUser === user.username)}
            onNavigate={handleNavigate}
          />
        ) : view === 'chatList' ? (
          <ChatList
            unreadCounts={notifications.reduce((acc, n) => {
              if (n.type === 'message' && n.targetUser === user.username && !n.read) {
                const sender = n.username;
                acc[sender] = (acc[sender] || 0) + 1;
              }
              return acc;
            }, {})}
            conversations={
              // Derive conversations from messages
              Array.from(new Set([...messages.filter(m => m.from === user.username || m.to === user.username).map(m => m.from === user.username ? m.to : m.from)]))
                .map(otherUser => {
                  const thread = messages.filter(m =>
                    (m.from === user.username && m.to === otherUser) ||
                    (m.from === otherUser && m.to === user.username)
                  ).sort((a, b) => b.timestamp - a.timestamp);
                  return {
                    withUser: otherUser,
                    lastMessage: thread[0]?.text || '',
                    timestamp: thread[0]?.timestamp || 0
                  };
                })
                .sort((a, b) => b.timestamp - a.timestamp)
            }
            onSelectChat={(target) => {
              handleNavigate('chatWindow', target);
            }}
            allUsers={allUsers}
          />
        ) : view === 'chatWindow' ? (
          <ChatWindow
            user={user}
            targetUser={chatTarget}
            messages={messages.filter(m =>
              (m.from === user.username && m.to === chatTarget) ||
              (m.from === chatTarget && m.to === user.username)
            )}
            onSendMessage={handleSendMessage}
            onBack={() => setView('chatList')}
            allUsers={allUsers}
          />
        ) : (
          <UserProfile
            username={activeProfile}
            posts={posts}
            onNavigate={handleNavigate}
            onLike={handleLike}
            onComment={handleComment}
            onSave={handleSave}
            onDelete={handleDeletePost}
            currentUser={user}
            allUsers={allUsers}
            onFollow={handleFollow}
          />
        )}
      </Container>
    </>
  );
}
