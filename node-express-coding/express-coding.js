const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const session = require("express-session");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
const rateLimit = require("express-rate-limit");
const { body, validationResult } = require("express-validator");
const sanitizeHtml = require("sanitize-html");

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "replace-this-secret";

// -----------------------------------------------------------------------------------------------------------------------------
// Q1. Add Express middleware to log every request's method, URL, and timestamp, including GET and POST requests. (2, 5, 18)

function requestLogger(req, res, next) {
  console.log({
    method: req.method,
    url: req.originalUrl,
    timestamp: new Date().toISOString(),
  });

  next();
}

app.use(requestLogger);

// ============================================================
// COMMON MIDDLEWARE
// ============================================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// -----------------------------------------------------------------------------------------------------------------------------
// Q2. Build Express CRUD APIs for in-memory data, including routes to create, read, update with PUT or PATCH, and delete records or tasks. (3, 21, 26)

let users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.post("/users", (req, res) => {
  const newUser = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
  };

  users.push(newUser);

  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const index = users.findIndex((item) => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    id: users[index].id,
    name: req.body.name,
    email: req.body.email,
  };

  res.json(users[index]);
});

app.patch("/users/:id", (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  Object.assign(user, req.body);

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const initialLength = users.length;

  users = users.filter((item) => item.id !== Number(req.params.id));

  if (users.length === initialLength) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q3. Create POST routes for login and registration with input validation, including email format checks, and a form handler that returns submitted data as JSON. (6, 10, 16)

let registeredUsers = [];

app.post(
  "/register",
  [
    body("name").trim().notEmpty(),
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 6 }),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password } = req.body;

      const existingUser = registeredUsers.find((user) => user.email === email);

      if (existingUser) {
        return res.status(409).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = {
        id: Date.now(),
        name,
        email,
        password: hashedPassword,
      };

      registeredUsers.push(newUser);

      res.status(201).json({ message: "Registration successful" });
    } catch (error) {
      next(error);
    }
  },
);

app.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = registeredUsers.find((item) => item.email === email);

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful" });
  } catch (error) {
    next(error);
  }
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q4. Build an Express API that filters results using query parameters and supports pagination. (8, 17)

app.get("/products", (req, res) => {
  const { category, page = 1, limit = 5 } = req.query;

  let filteredProducts = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Phone", category: "Electronics" },
    { id: 3, name: "Chair", category: "Furniture" },
    { id: 4, name: "Table", category: "Furniture" },
    { id: 5, name: "Monitor", category: "Electronics" },
  ];

  if (category) {
    filteredProducts = filteredProducts.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase(),
    );
  }

  const pageNumber = Math.max(1, Number(page));
  const pageSize = Math.max(1, Number(limit));

  const startIndex = (pageNumber - 1) * pageSize;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + pageSize,
  );

  res.json({
    total: filteredProducts.length,
    page: pageNumber,
    limit: pageSize,
    data: paginatedProducts,
  });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q5. Implement JWT authentication in Express, verifying tokens from request headers to protect routes. (9, 25, 30)

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  jwt.verify(token, JWT_SECRET, (error, decodedUser) => {
    if (error) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = decodedUser;
    next();
  });
}

// Demonstration token endpoint.
// In production, issue tokens only after verifying credentials.
app.post("/auth/token", (req, res) => {
  const token = jwt.sign({ id: 1, email: "alice@example.com" }, JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({ token });
});

app.get("/protected", authenticateToken, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user,
  });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q6. Connect an Express application to a database such as MongoDB, MySQL, or PostgreSQL and implement CRUD operations. (11, 24)

// Configure your MongoDB connection before running this section.
// Example: mongodb://127.0.0.1:27017/express_learning

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});

const User = mongoose.model("User", userSchema);

app.post("/db/users", async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

app.get("/db/users", async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

app.get("/db/users/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

app.put("/db/users/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

app.delete("/db/users/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q7. Create Express routes that return JSON, including a response generated dynamically from route parameters. (7, 27)

app.get("/api/message", (req, res) => {
  res.json({
    message: "Welcome to Express",
    success: true,
  });
});

app.get("/api/users/:id", (req, res) => {
  res.json({
    message: "User details",
    userId: req.params.id,
  });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q8. Serve static files such as images, CSS, and JavaScript from a directory in an Express application. (4)

// Create a public folder and put index.html inside it.
app.use("/static", express.static("public"));

// -----------------------------------------------------------------------------------------------------------------------------
// Q9. Add Express error-handling middleware that returns appropriate status codes and messages, and a 404 response for unrecognized routes. (12, 28)

// 404 middleware
app.use((req, res, next) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// Centralized error-handling middleware
app.use((error, req, res, next) => {
  console.error(error);

  res.status(error.status || 500).json({
    message: error.message || "Internal server error",
  });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q10. Serve a dynamically generated HTML page from an Express application, such as a page that renders a list of users. (13)

app.get("/profile/:name", (req, res) => {
  const name = req.params.name;

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>User Profile</title>
      </head>
      <body>
        <h1>Welcome, ${name}</h1>
        <p>This page was generated dynamically.</p>
      </body>
    </html>
  `);
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q11. Add an Express route that supports file uploads using the `multer` middleware. (15)

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, "uploads/");
  },

  filename: (req, file, callback) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    callback(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  res.json({
    message: "File uploaded successfully",
    filename: req.file.filename,
  });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q12. Implement session management in Express using `express-session`. (19)

app.use(
  session({
    secret: process.env.SESSION_SECRET || "replace-this-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // Set true when using HTTPS in production
      sameSite: "lax",
    },
  }),
);

app.post("/session/login", (req, res) => {
  const { username } = req.body;

  // Demonstration only: replace with real credential verification.
  req.session.user = { username };

  res.json({ message: "Session created successfully" });
});

app.get("/session/profile", (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Please log in" });
  }

  res.json({ user: req.session.user });
});

app.post("/session/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("connect.sid");
    res.json({ message: "Logged out successfully" });
  });
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q13. Configure an Express application to handle Cross-Origin Resource Sharing (CORS) for different origins. (20)

// Configure allowed origins instead of allowing every origin in production.
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// -----------------------------------------------------------------------------------------------------------------------------
// Q14. Create an Express route that fetches data from a remote API using `axios` or `fetch`. (22)

app.get("/external-posts", async (req, res, next) => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );

    res.json(response.data);
  } catch (error) {
    next(error);
  }
});

// -----------------------------------------------------------------------------------------------------------------------------
// Q15. Sanitize route input to prevent cross-site scripting (XSS) and rate-limit requests to prevent excessive API calls. (23, 29)

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

// Input validation and sanitization
app.post("/api/comments", (req, res) => {
  const cleanComment = sanitizeHtml(String(req.body.comment || ""), {
    allowedTags: [],
    allowedAttributes: {},
  });

  res.json({
    message: "Comment received",
    comment: cleanComment,
  });
});

// ============================================================
// START SERVER
// ============================================================

async function startServer() {
  try {
    // Uncomment and configure when MongoDB is available.
    // await mongoose.connect(process.env.MONGO_URI);

    app.listen(PORT, () => {
      console.log(`Express server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
  }
}

startServer();
