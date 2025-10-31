import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <AppBar position="static" color="error" elevation={2}>
      <Toolbar>
        <img src="https://png.pngtree.com/png-vector/20190215/ourmid/pngtree-vector-calculator-icon-png-image_532951.jpg" alt="" height={"40px"} width={'40px'} className="me-3"/>
     <Typography
     variant="h6"
    component="div"
    sx={{ flexGrow: 1, fontWeight: "bold", position: "ms-auto" }}> Age Calculator</Typography>

        <Box>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{ textTransform: "none" }}
          >
            Home
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/age"
            sx={{ textTransform: "none",
                
             }}>Calculator</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header
