const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to DB
mongoose.connect("mongodb://127.0.0.1:27017/ecoSnapDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Import routes
const userRoutes = require("./routes/user");
const scanRoutes = require("./routes/scan");

// Use routes
app.use("/user", userRoutes);
app.use("/scan", scanRoutes);

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
