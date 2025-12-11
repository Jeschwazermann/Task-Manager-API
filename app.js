const http = require("http");
const express = require("express");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();

const taskRoutes = require("./routes/task.route");
const mongoConnect = require("./services/mongo");
const swaggerSpec = require("./swagger");

const app = express();
const PORT = process.env.PORT || 7000;

app.use(express.static("./public"));
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/hello", (req, res) => {
  res.send("Task Manager API");
});

app.use("/api/v1/tasks", taskRoutes);

const server = http.createServer(app);

async function startServer() {
  await mongoConnect();

  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
