
const express = require("express");

const app = express();

const PORT = 8000;
app.use((req, res, next) => {
  console.log(`Your Request will be received at ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send(" Ankit's Server is running successfully ");
});


app.get("/api/info", (req, res) => {
  res.json({
    project_name: "Ankit's Localhost Server ",
    status: " Ankit's Server is Working",
    port: PORT
  });
});


app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
