/* Simple Courses API server for local development */
const express = require("express");
const cors = require("cors");
const { z } = require("zod");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Zod schema mirrors frontend validation
const courseInputSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  author: z.string().min(2),
  price: z.number().nonnegative(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  tags: z.array(z.string()).default([]),
  durationUnit: z.enum(["hours", "minutes"]),
  durationValue: z.number().positive(),
});

// In-memory store with sample data similar to mock
let courses = [
  {
    id: "1",
    title: "Intro to JavaScript",
    description:
      "Learn JS fundamentals: variables, functions, arrays, and DOM.",
    author: "Alice Johnson",
    price: 49.99,
    difficulty: "beginner",
    tags: ["javascript", "web", "basics"],
    duration: "4h",
    durationUnit: "hours",
    durationValue: 4,
  },
  {
    id: "2",
    title: "React Advanced Patterns",
    description: "Hooks, context, performance tuning, and component patterns.",
    author: "Bob Smith",
    price: 99.0,
    difficulty: "advanced",
    tags: ["react", "hooks", "performance"],
    duration: "6h",
    durationUnit: "hours",
    durationValue: 6,
  },
];

// Helpers
function deriveDuration(unit, value) {
  if (unit === "hours") return `${value}h`;
  if (unit === "minutes") return `${value}m`;
  return `${value}`;
}

// Routes
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// List courses
app.get("/courses", (req, res) => {
  // Optional search/filter query params
  const { q, difficulty, tag } = req.query;
  let result = [...courses];

  if (q) {
    const ql = String(q).toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(ql) ||
        c.description.toLowerCase().includes(ql) ||
        c.author.toLowerCase().includes(ql)
    );
  }
  if (
    difficulty &&
    ["beginner", "intermediate", "advanced"].includes(String(difficulty))
  ) {
    result = result.filter((c) => c.difficulty === difficulty);
  }
  if (tag) {
    result = result.filter((c) => c.tags.includes(String(tag)));
  }

  res.json(result);
});

// Get one course
app.get("/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
});

// Create course
app.post("/courses", (req, res) => {
  const parse = courseInputSchema.safeParse(req.body);
  if (!parse.success) {
    return res
      .status(400)
      .json({ message: "Validation failed", issues: parse.error.issues });
  }
  const data = parse.data;
  const id = String(Date.now());
  const duration = deriveDuration(data.durationUnit, data.durationValue);
  const course = { id, ...data, duration };
  courses.push(course);
  res.status(201).json(course);
});

// Update course
app.put("/courses/:id", (req, res) => {
  const idx = courses.findIndex((c) => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Course not found" });

  const parse = courseInputSchema.partial().safeParse(req.body);
  if (!parse.success) {
    return res
      .status(400)
      .json({ message: "Validation failed", issues: parse.error.issues });
  }
  const updates = parse.data;
  const current = courses[idx];
  const merged = { ...current, ...updates };
  // Recompute duration if unit/value provided
  const unit = updates.durationUnit ?? current.durationUnit;
  const val = updates.durationValue ?? current.durationValue;
  merged.duration = deriveDuration(unit, val);

  courses[idx] = merged;
  res.json(merged);
});

// Delete course
app.delete("/courses/:id", (req, res) => {
  const idx = courses.findIndex((c) => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Course not found" });
  const [deleted] = courses.splice(idx, 1);
  res.json({ success: true, course: deleted });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
