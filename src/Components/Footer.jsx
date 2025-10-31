import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        mt: 5,
        py: 2,
        textAlign: "center",
        backgroundColor: "#d92525ff",
        borderTop: "1px solid #ddd",
        
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Age Calculator | Built by Hisana Thasni
      </Typography>
    </Box>
  );
};

export default Footer