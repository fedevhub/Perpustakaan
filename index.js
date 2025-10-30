const express = require("express");
const path = require("path");
const session = require("express-session");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;

// Import routes
const authRoutes = require("./routes/authRoutes");
const bukuRoutes = require("./routes/bukuRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");
const generateLaporanRoutes = require("./routes/generateLaporanRoutes");

// Koneksi MongoDB
connectDB();

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Public folder
app.use(express.static(path.join(__dirname, "public")));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret-key-aman-banget",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 1000 * 60 * 60 },
  })
);

// User session untuk view
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.get("/", (req, res) => res.redirect("/auth/login"));
app.use("/auth", authRoutes);
app.use("/buku", bukuRoutes);
app.use("/peminjaman", peminjamanRoutes);
app.use("/generate", generateLaporanRoutes);

// Jalankan server
app.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`)
);
