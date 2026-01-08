import React from "react";
import Navbar from "./components/Navbar";
import Feed from "./components/Feed";
import { Container } from "@mui/material";

export default function App() {
  return (
    <>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 3 }}>
        <Feed />
      </Container>
    </>
  );
}
