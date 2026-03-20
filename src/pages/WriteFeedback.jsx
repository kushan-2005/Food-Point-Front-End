import React, { useState } from "react";
import axios from "axios";
import { Box, Typography, Rating, TextField, Button, Paper } from "@mui/material";

export default function WriteFeedback() {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (feedback.trim() === "") {
      alert("Please enter feedback");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("mytoken");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      await axios.post("http://localhost:9000/feedback/submit", {
        message: feedback,
        rating: rating
      }, { headers });

      alert("Thank you for your feedback!");
      setFeedback("");
      setRating(5);
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert("Failed to submit feedback to server. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Paper 
        elevation={0}
        sx={{ 
          maxWidth: "550px", 
          margin: "0 auto", 
          padding: { xs: "30px 20px", sm: "40px" }, 
          borderRadius: "24px", 
          backgroundColor: "#ffffff", 
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.05)",
          textAlign: "center",
          border: "1px solid #f0f0f0"
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800, color: "#2d3436", mb: 1, fontSize: { xs: "24px", sm: "32px" } }}>
          How was your meal? 🍕
        </Typography>
        <Typography variant="body1" sx={{ color: "#636e72", mb: 4 }}>
          Your feedback helps us improve our flavors!
        </Typography>

        <Box sx={{ mb: 4 }}>
          <Typography component="legend" sx={{ fontWeight: 600, color: "#2d3436", mb: 1, fontSize: "15px" }}>
            Overall Rating
          </Typography>
          <Rating
            name="feedback-rating"
            value={rating}
            onChange={(event, newValue) => {
              setRating(newValue);
            }}
            size="large"
            sx={{ 
              color: "#ff5733",
              fontSize: "40px",
              "& .MuiRating-iconEmpty": {
                color: "#ffddd5"
              }
            }}
          />
        </Box>

        <TextField
          fullWidth
          multiline
          rows={4}
          placeholder="Share your experience (e.g., The pizza was hot and crispy!)"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "16px",
              backgroundColor: "#f8fafc",
              "& fieldset": {
                borderColor: "#e2e8f0",
                borderWidth: "2px",
              },
              "&:hover fieldset": {
                borderColor: "#ff5733",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#ff5733",
              },
            },
          }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={loading}
          sx={{
            mt: 3,
            py: 1.8,
            borderRadius: "16px",
            backgroundColor: "#ff5733",
            fontSize: "16px",
            fontWeight: 700,
            textTransform: "none",
            boxShadow: "0 10px 20px rgba(255, 87, 51, 0.2)",
            "&:hover": {
              backgroundColor: "#e04e2c",
              transform: "translateY(-2px)",
              boxShadow: "0 15px 25px rgba(255, 87, 51, 0.3)",
            },
            transition: "all 0.3s ease",
          }}
        >
          {loading ? "Submitting..." : "Submit Review"}
        </Button>
      </Paper>
    </Box>
  );
}
