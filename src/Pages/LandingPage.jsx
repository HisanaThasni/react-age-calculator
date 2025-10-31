import React from "react";
import { Container, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <Container
      maxWidth="sm"
      sx={{
        textAlign: "center",
        mt: 20,
    
      }}
    >
      <Typography variant="h3" gutterBottom color="#d92525ff" fontWeight="bold">
        Welcome to Age Calculator
      </Typography>
      <Typography variant="h6" color="#d92525ff" gutterBottom>
        Calculate your exact age and next birthday in just one click.
      </Typography>

      <Box mt={4}>
        <Button
          component={Link}
          to="/age"
          variant="contained"
          size="large"
          sx={{ backgroundColor: "#d92525ff" }}>Let's Check</Button>
      </Box>
    </Container>
  );
};

export default LandingPage
