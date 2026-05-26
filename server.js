// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // 🔹 Store latest sensor data
// let latestData = {
//   mode: "Squat",
//   reps: 0,
//   angle: 0,
//   temp: 0,
//   humidity: 0,
//   risk: "LOW",
//   status: "Ready",
//   advice: "Start",
//   recommendedReps: 0,
//   recommendedSets: 0,
//   completedSets: 0,
//   hydration: "Hydrated",
//   repWarning: "Normal"
// };

// // 📥 ESP32 sends data here
// app.post("/data", (req, res) => {
//   latestData = req.body;

//   console.log("📡 Received from ESP32:");
//   console.log(latestData);

//   res.send({ message: "Data received" });
// });

// // 📤 React fetches data
// app.get("/data", (req, res) => {
//   res.json(latestData);
// });

// // ▶️ Start server
// app.listen(3000, "0.0.0.0", () => {
//   console.log("🚀 Server running on port 3000");
// });

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let latestData = {
  mode: "Squat",
  reps: 0,
  angle: 0,
  temp: 0,
  humidity: 0,
  risk: "LOW",
  status: "Ready",
  advice: "Start",
  recommendedReps: 0,
  recommendedSets: 0,
  completedSets: 0,
  hydration: "Hydrated",
  repWarning: "Normal"
};

app.post("/data", (req, res) => {

  latestData = req.body;

  console.log("📡 Received from ESP32:");
  console.log(latestData);

  res.status(200).json({
    message: "Data received"
  });
});

app.get("/data", (req, res) => {

  res.status(200).json(latestData);
});

app.listen(3000, "0.0.0.0", () => {

  console.log("🚀 Server running on port 3000");
});