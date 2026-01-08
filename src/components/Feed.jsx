import React, { useState } from "react";
import PostCard from "./PostCard";
import CreatePost from "./CreatePost";
import Suggestions from "./Suggestions";
import { Box } from "@mui/material";

export default function Feed({ onNavigate, user, posts, onPost, onLike, onComment, onSave, onDelete, currentUser, allUsers, onFollow, onSendMessage }) {
  // State lifted to App.js

  return (
    <Box>
      <CreatePost onPost={onPost} user={user} />
      <Suggestions allUsers={allUsers} currentUser={currentUser} onFollow={onFollow} />
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onNavigate={onNavigate}
          onLike={onLike}
          onComment={onComment}
          onSave={onSave}
          onDelete={onDelete}
          onSendMessage={onSendMessage}
          currentUser={currentUser}
          allUsers={allUsers}
        />
      ))}
    </Box>
  );
}
