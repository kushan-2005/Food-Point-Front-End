import { Box, Typography, Container, Grid, IconButton } from '@mui/material';
import { Facebook, Instagram, Twitter } from '@mui/icons-material';
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <Box 
      sx={{ 
        backgroundColor: '#2e7d32', // Food-industry green (fresh & clean)
        color: 'white',
        py: 4,
        mt: 'auto',
        borderTop: '5px solid #ff9800' // Accent orange for food/hunger
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Food-Order.com
            </Typography>
            <Typography variant="body2">
              Delivering your favorite meals hot and fresh to your doorstep.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Quick Links</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
              <Link to="/browse" style={{ color: 'white', textDecoration: 'none' }}>Categories</Link>
              <Link to="/makeorder" style={{ color: 'white', textDecoration: 'none' }}>Order Now</Link>
              <Link to="/track-order" style={{ color: 'white', textDecoration: 'none' }}>Track Order</Link>
              <Link to="/aboutus" style={{ color: 'white', textDecoration: 'none' }}>About Us</Link>
            </Box>
          </Grid>

          {/* Social Media */}
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Follow Us</Typography>
            <Box>
              <IconButton sx={{ color: 'white' }}><Facebook /></IconButton>
              <IconButton sx={{ color: 'white' }}><Instagram /></IconButton>
              <IconButton sx={{ color: 'white' }}><Twitter /></IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, opacity: 0.8 }}>
          © {new Date().getFullYear()} Food-Order.com. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}




// import {Box,Typography} from '@mui/material'
// import React from 'react'

// export default function Footer() {
//   return (
//     <div>
//         <Box sx={{border:'2px solid black',borderRadius:5,backgroundColor:'skyblue'}}>
//          <Typography sx ={{
//             textAlign:'center',
//             fontWeight:'bold',
//             padding:'10px'
//             }}>
//               Designed by Food-Order.com
//          </Typography>
    
//         </Box>
//     </div>
//   )
// }
