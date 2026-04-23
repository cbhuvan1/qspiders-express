const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const { engine } = require("express-handlebars");
const { PORT, MONGODB_URL, SESSION_SECRET } = require("./config/config");
const logger = require("./utils/Logger");
const authController = require("./controllers/authController");
const authMiddleware = require("./Middleware/authMiddleware");
const authRoutes = require("./router/authRoutes");

const app = express();

//body parse
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//static files
app.use(express.static("public"));

//session setup
app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  }),
);

// injext session into all views
app.use((req, res, next) => {
  ((res.locals.isLoggedIn = !req.session.userId),
    (res.locals.userName = req.session.userName || null),
    next());
});

//handlebars engine setup
app.engine(
  "handlebars",
  engine({
    helpers: {
      eq: (a, b) => a === b,
    },
  }),
);

app.set("view engine", "handlebars");

app.use("./auth", authRoutes);

//connecting DB
const connectDb = async () => {
  await mongoose.connect(MONGODB_URL);
  logger.info("MongoDB connected successfully");
  app.listen(PORT, () => {
    logger.info(`server runnning at http://localhost:${PORT}`);
  });
};
connectDb().catch((err) => logger.error(`DB connection failed:${err.message}`));
