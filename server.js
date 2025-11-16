import express from "express";

const app = express();

// Sample API route
app.get("/", (req, res) => {
  res.send("Hello from Node on Azure using import!");
});

// Another sample API
app.get("/api/data", (req, res) => {
  res.json({ message: "This is sample data using ES Modules" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
