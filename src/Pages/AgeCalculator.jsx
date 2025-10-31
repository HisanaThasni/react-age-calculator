import React, { useState } from "react";
import {Container, Typography, TextField, Button, Box, Card,CardContent,} from "@mui/material";
import { Link } from "react-router-dom";

const AgeCalculator = () => {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState("");

  const calculateAge = () => {
    if (!dob) {
      setResult("⚠ Please select your birth date.");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today) nextBirthday.setFullYear(today.getFullYear() + 1);
    const diff = nextBirthday - today;
    const daysLeft = Math.floor(diff / (1000 * 60 * 60 * 24));

    setResult(
       `You are ${years} years, ${months} months, and ${days} days old. Your next birthday is in ${daysLeft} days!`
    );
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Card sx={{ width: "100%", boxShadow: 3, p: 3 }}>
        <CardContent>
          <Typography
            variant="h4"
            gutterBottom
            align="center"
            fontWeight="bold"
            color="#d92525ff"
          >
             Age Calculator
          </Typography>

          <TextField
            fullWidth
            type="date"
            label="Select Date of Birth"
            InputLabelProps={{ shrink: true }}
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Button
            variant="contained"
            color="error"
            fullWidth
            onClick={calculateAge}
          >
            Calculate Age
          </Button>

          {result && (
            <Box mt={3}>
              <Typography align="center" color="text.primary">
                {result}
              </Typography>
            </Box>
          )}

          <Box mt={3} textAlign="center">
            <Button component={Link} to="/" variant="text" color="secondary">
              ← Back to Home
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default AgeCalculator;
