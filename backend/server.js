import app from "./app.js";

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`MediTrack server running on http://localhost:${PORT}`);
});