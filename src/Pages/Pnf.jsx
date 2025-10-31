import React from "react";
import { Container, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Pnf = () => {
  return (
    <Container
      sx={{
        textAlign: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}>
    
      <Typography variant="h5" gutterBottom color="text.secondary">
        <img src="https://cdn.pixabay.com/animation/2023/03/29/10/53/10-53-26-16_512.gif" alt="" />
      </Typography>

      <Box mt={3}>
        <Button
          component={Link}
          to="/"
          variant="contained"
          color="error"
          size="large"> Go Back </Button>
      </Box>
    </Container>
  );
};

export default Pnf
