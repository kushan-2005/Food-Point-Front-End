import React from "react";
import { Box, Typography, Grid, Card, CardContent, Avatar, Container } from "@mui/material";
import WriteFeedback from "./WriteFeedback";

// Team member illustrations
import member1 from "../assets/member1.png";
import member2 from "../assets/member2.png";
import member3 from "../assets/member3.png";
import member4 from "../assets/member4.png";

export default function Aboutus() {
  const teamMembers = [
    { name: "Kushan Kumar", role: "Frontend Developer", avatar: member1 },
    { name: "Shamith", role: "Backend Developer", avatar: member2 },
    { name: "Koushik", role: "UI/UX Designer", avatar: member3 },
    { name: "Theekshith", role: "Project Manager", avatar: member4 },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" fontWeight="bold" gutterBottom color="#ff5733">
          About FOOD-POINT
        </Typography>
        <Typography variant="h6" color="text.secondary" maxWidth="800px" mx="auto" sx={{ lineHeight: 1.6 }}>
          Welcome to FOOD-POINT, your go-to destination for ordering delicious meals from the comfort of your home. 
          Our mission is to connect food lovers with their favorite cuisines through a seamless, fast, and user-friendly experience.
          We believe that great food brings people together, and our platform is designed to make that connection effortless.
        </Typography>
      </Box>

      <Box textAlign="center" mb={5}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Meet Our Team
        </Typography>
        <Typography variant="body1" color="text.secondary">
          We are a passionate team of four developers and designers dedicated to building the best food ordering experience.
        </Typography>
      </Box>

      <Grid container spacing={4} justifyContent="center">
        {teamMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card 
              sx={{ 
                textAlign: "center", 
                p: 3, 
                borderRadius: 4, 
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)", 
                transition: "0.4s", 
                "&:hover": { 
                  transform: "translateY(-10px)", 
                  boxShadow: "0 20px 40px rgba(255,87,51,0.15)" 
                } 
              }}
            >
              <Avatar 
                src={member.avatar} 
                sx={{ 
                  width: 140, 
                  height: 140, 
                  mx: "auto", 
                  mb: 2, 
                  border: "4px solid #ffe2d7",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }} 
              />
              <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
                <Typography variant="h6" fontWeight="bold">{member.name}</Typography>
                <Typography variant="body2" sx={{ color: "#ff5733", fontWeight: "medium", mt: 0.5 }}>{member.role}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box mt={8}>
        <WriteFeedback />
      </Box>
    </Container>
  );
}
