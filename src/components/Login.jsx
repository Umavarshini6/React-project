import React, { useState } from "react";
import { Box, TextField, Button, Card, CardContent, Typography, Fade } from "@mui/material";

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      if (username && password && fullName) {
        // Registration Logic
        const existingUsers = JSON.parse(localStorage.getItem("mini_insta_users") || "[]");
        const userExists = existingUsers.find(u => u.username === username);

        if (userExists) {
          alert("Username already exists!");
          return;
        }

        const newUser = {
          username,
          password,
          fullName,
          avatarUrl: `https://ui-avatars.com/api/?name=${username}&background=random`
        };

        localStorage.setItem("mini_insta_users", JSON.stringify([...existingUsers, newUser]));

        // Auto login after register
        onLogin(newUser);
      } else {
        if (!username) alert("Please enter a username");
        else if (!password) alert("Please enter a password");
        else if (!fullName) alert("Please enter your full name");
      }
    } else {
      // Login Logic
      if (username && password) {
        const existingUsers = JSON.parse(localStorage.getItem("mini_insta_users") || "[]");
        const user = existingUsers.find(u => u.username === username && u.password === password);

        if (user) {
          onLogin(user);
        } else {
          alert("Invalid username or password, or user does not exist.");
        }
      } else {
        if (!username) alert("Please enter a username");
        else if (!password) alert("Please enter a password");
      }
    }
  };

  return (
    <Fade in={true} timeout={1000}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
        }}
      >
        <Card sx={{
          minWidth: 350,
          maxWidth: 400,
          padding: 4,
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.3)",
          backdropFilter: "blur(4px)",
          borderRadius: 4,
          backgroundColor: "rgba(255, 255, 255, 0.95)"
        }}>
          <CardContent sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Box textAlign="center" mb={2}>
              <Typography variant="h4" gutterBottom sx={{ fontFamily: "'Grand Hotel', cursive", fontWeight: 400, fontSize: "3rem" }}>
                Mini Instagram
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {isRegister ? "Sign up to see photos from your friends." : "Log in to see photos from your friends."}
              </Typography>
            </Box>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <TextField
                label="Username"
                variant="outlined"
                fullWidth
                size="small"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                sx={{ backgroundColor: "#fafafa" }}
              />
              {isRegister && (
                <TextField
                  label="Full Name"
                  variant="outlined"
                  fullWidth
                  size="small"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  sx={{ backgroundColor: "#fafafa" }}
                />
              )}
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                size="small"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ backgroundColor: "#fafafa" }}
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                sx={{ textTransform: 'none', fontWeight: 'bold' }}
              >
                {isRegister ? "Sign Up" : "Log In"}
              </Button>
            </form>

            <Box textAlign="center" mt={2}>
              <Typography variant="body2">
                {isRegister ? "Have an account?" : "Don't have an account?"}
                <Button
                  onClick={() => setIsRegister(!isRegister)}
                  sx={{ textTransform: 'none', fontWeight: 'bold', ml: 1 }}
                >
                  {isRegister ? "Log in" : "Sign up"}
                </Button>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Fade>
  );
}
