const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const AWS_API = "https://w2uzbqd10j.execute-api.us-east-1.amazonaws.com/prod/sensor";

app.get("/", (req, res) => {
  res.send("Server Running 🚀");
});

app.post('/sensor', async (req, res) => {
  try {
    console.log("Received:", req.body);

    const response = await axios.post(AWS_API, req.body);

    res.json({
      message: "Forwarded to AWS",
      awsResponse: response.data
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log("Server running on port " + PORT);
});
