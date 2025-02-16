const express = require("express");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const app = express();
const cors = require('cors');
const swaggerDocument = YAML.load("./swagger.yaml");
const session = require('express-session');
const db = require('./db');

app.use(cors());

app.use(session({
  secret: '260345',
  resave: false,
  saveUninitialized: true
}));

app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// RUN SERVER
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/api-docs`);
});

// USERs ROUTEs
const userRoutes = require("./Routes/userRoutes");
app.use('/api', userRoutes);

// PETs ROUTEs
const petRoutes = require('./Routes/petRoutes');
app.use('/api', petRoutes);

// COMMUNITY ROUTEs
const communityRoutes = require('./Routes/communityRoutes');
app.use('/api', communityRoutes)

// BOOKING ROUTEs
const bookingRoutes = require('./Routes/bookingRoutes');
app.use('/api', bookingRoutes)