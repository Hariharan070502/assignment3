const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const logger = require("./middleware/logger");

const app = express();

app.use(cors());
app.use(express.json());

// Custom Middleware
app.use(logger);

// Routes
app.use("/students", studentRoutes);

const PORT = 3200;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});