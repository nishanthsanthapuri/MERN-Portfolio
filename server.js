const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// dotenv configuration
dotenv.config();

// rest object
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// API routes FIRST
app.use("/api/v1/portfolio", require("./routes/portfolioRoute"));

// Serve frontend build (ONLY in production)
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "client/build")));

  app.use((req, res) => {
    res.sendFile(path.join(__dirname, "client/build", "index.html"));
  });
}

// port
const PORT = process.env.PORT || 8080;

// listen
app.listen(PORT, () => {
  console.log(`Server Running On PORT ${PORT}`);
});

// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const path = require("path");

// //dotenv configuartion
// dotenv.config();

// //rest object
// const app = express();

// //midlewares
// app.use(cors());
// app.use(express.json());

// //static file access
// app.use(express.static(path.join(__dirname, "./client/build")));
// //routes
// app.use("/api/v1/portfolio", require("./routes/portfolioRoute"));
// app.get("*", function (req, res) {
//   res.sendFile(path.join(__dirname, "./client/build/index.html"));
// });
// //port
// const PORT = process.env.PORT || 8080;

// //listen
// app.listen(PORT, () => {
//   console.log(`Server Runnning On PORT ${PORT} `);
// });
