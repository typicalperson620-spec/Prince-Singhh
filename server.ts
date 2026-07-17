import express from "express";
import cors from "cors";
import path from "path";
import multer from "multer";
import { createServer as createViteServer } from "vite";
import { db } from "./src/db/index.ts";
import { settings, pages, slideshow, gallery, rteStudents, studentResults } from "./src/db/schema.ts";
import { requireAdmin } from "./src/middleware/auth.ts";
import { eq, desc, asc } from "drizzle-orm";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: "50mb" })); // Increase limit for base64 images

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB limit

// --- Seed initial data ---
async function seedData() {
  try {
    const existingAdmin = await db.select().from(settings).where(eq(settings.key, "admin_password"));
    if (existingAdmin.length === 0) {
      await db.insert(settings).values([
        { key: "admin_password", value: "admin123" },
        { key: "email", value: "info@resapn.com" },
        { key: "phone", value: "098354 86950" },
        { key: "address", value: "Bihta, Mahadeopur Phulari, Bihar 801103" },
        { key: "logo", value: "" },
      ]);
      await db.insert(pages).values([
        { id: "rte", content: "Right to Education information goes here." },
        { id: "result", content: "School results information goes here." },
      ]);
    }
  } catch (error) {
    console.error("Failed to seed data:", error);
  }
}

seedData();

// --- API Routes ---

// Public Data Routes
app.get("/api/data", async (req, res) => {
  try {
    const settingsRows = await db.select().from(settings);
    const settingsObj = settingsRows.reduce((acc: any, row) => ({ ...acc, [row.key]: row.value }), {});
    delete settingsObj.admin_password;

    const pagesRows = await db.select().from(pages);
    const pagesObj = pagesRows.reduce((acc: any, row) => ({ ...acc, [row.id]: row.content }), {});

    const slideshowRows = await db.select().from(slideshow).orderBy(asc(slideshow.orderIndex));
    const galleryRows = await db.select().from(gallery).orderBy(asc(gallery.orderIndex));
    
    // Using orderBy inside drizzle
    const rteStudentsRows = await db.select().from(rteStudents).orderBy(desc(rteStudents.year), asc(rteStudents.className), asc(rteStudents.studentName));
    const studentResultsRows = await db.select().from(studentResults).orderBy(desc(studentResults.year), asc(studentResults.className), desc(studentResults.percentage));

    res.json({
      settings: settingsObj,
      pages: pagesObj,
      slideshow: slideshowRows.map(row => ({ id: row.id, image_data: row.imageData, order_index: row.orderIndex })),
      gallery: galleryRows.map(row => ({ id: row.id, image_data: row.imageData, order_index: row.orderIndex })),
      rte_students: rteStudentsRows.map(row => ({ id: row.id, student_name: row.studentName, father_name: row.fatherName, class_name: row.className, year: row.year })),
      student_results: studentResultsRows.map(row => ({ id: row.id, student_name: row.studentName, class_name: row.className, percentage: row.percentage, year: row.year })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { password } = req.body;
    const adminPasswordRows = await db.select().from(settings).where(eq(settings.key, "admin_password"));
    const adminPassword = adminPasswordRows[0];
    
    if (adminPassword && password === adminPassword.value) {
      res.json({ success: true, token: password });
    } else {
      res.status(401).json({ success: false, error: "Invalid password" });
    }
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/password", requireAdmin, async (req, res) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword) return res.status(400).json({ error: "New password required" });
    
    await db.update(settings).set({ value: newPassword }).where(eq(settings.key, "admin_password"));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/settings", requireAdmin, async (req, res) => {
  try {
    const { email, phone, address, logo } = req.body;
    
    // In Drizzle, doing insert OR replace for Postgres needs to use onConflictDoUpdate
    const updateSetting = async (key: string, value: string) => {
      await db.insert(settings).values({ key, value })
        .onConflictDoUpdate({ target: settings.key, set: { value } });
    };

    if (email !== undefined) await updateSetting("email", email);
    if (phone !== undefined) await updateSetting("phone", phone);
    if (address !== undefined) await updateSetting("address", address);
    if (logo !== undefined) await updateSetting("logo", logo);
    
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/pages", requireAdmin, async (req, res) => {
  try {
    const { rte, result } = req.body;
    if (rte !== undefined) {
      await db.update(pages).set({ content: rte }).where(eq(pages.id, "rte"));
    }
    if (result !== undefined) {
      await db.update(pages).set({ content: result }).where(eq(pages.id, "result"));
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/slideshow", requireAdmin, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    
    const result = await db.insert(slideshow).values({ imageData: base64Image }).returning();
    res.json({ success: true, id: result[0].id, image_data: base64Image });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.delete("/api/admin/slideshow/:id", requireAdmin, async (req, res) => {
  try {
    await db.delete(slideshow).where(eq(slideshow.id, Number(req.params.id)));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/gallery", requireAdmin, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    
    const result = await db.insert(gallery).values({ imageData: base64Image }).returning();
    res.json({ success: true, id: result[0].id, image_data: base64Image });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.delete("/api/admin/gallery/:id", requireAdmin, async (req, res) => {
  try {
    await db.delete(gallery).where(eq(gallery.id, Number(req.params.id)));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/rte_students", requireAdmin, async (req, res) => {
  try {
    const { student_name, father_name, class_name, year } = req.body;
    if (!student_name || !father_name) return res.status(400).json({ error: "Student name and father name are required" });
    
    const result = await db.insert(rteStudents).values({
      studentName: student_name,
      fatherName: father_name,
      className: class_name || "",
      year: year || ""
    }).returning();
    
    res.json({ success: true, id: result[0].id });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.put("/api/admin/rte_students/:id", requireAdmin, async (req, res) => {
  try {
    const { student_name, father_name, class_name, year } = req.body;
    if (!student_name || !father_name) return res.status(400).json({ error: "Student name and father name are required" });
    
    await db.update(rteStudents).set({
      studentName: student_name,
      fatherName: father_name,
      className: class_name || "",
      year: year || ""
    }).where(eq(rteStudents.id, Number(req.params.id)));
    
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.delete("/api/admin/rte_students/:id", requireAdmin, async (req, res) => {
  try {
    await db.delete(rteStudents).where(eq(rteStudents.id, Number(req.params.id)));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admin/student_results", requireAdmin, async (req, res) => {
  try {
    const { student_name, class_name, percentage, year } = req.body;
    if (!student_name) return res.status(400).json({ error: "Student name is required" });
    
    const result = await db.insert(studentResults).values({
      studentName: student_name,
      className: class_name || "",
      percentage: percentage || "",
      year: year || ""
    }).returning();
    
    res.json({ success: true, id: result[0].id });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.put("/api/admin/student_results/:id", requireAdmin, async (req, res) => {
  try {
    const { student_name, class_name, percentage, year } = req.body;
    if (!student_name) return res.status(400).json({ error: "Student name is required" });
    
    await db.update(studentResults).set({
      studentName: student_name,
      className: class_name || "",
      percentage: percentage || "",
      year: year || ""
    }).where(eq(studentResults.id, Number(req.params.id)));
    
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.delete("/api/admin/student_results/:id", requireAdmin, async (req, res) => {
  try {
    await db.delete(studentResults).where(eq(studentResults.id, Number(req.params.id)));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
