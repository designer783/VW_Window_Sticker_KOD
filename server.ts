import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/lookup", (req, res) => {
    const { query, type } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Please provide a valid VIN, license plate, or model." });
    }
    res.json({
      success: true,
      data: {
        vin: query.length === 17 ? query.toUpperCase() : "3vw4t7au6hm025512",
        model: "2025 Volkswagen Golf GTI Autobahn 2.0L TSI",
        baseMSRP: "$34,895",
        options: [
          { name: "DCC Adaptive Chassis Control", price: "Included" },
          { name: "Panoramic Power Tilting/Sliding Sunroof", price: "$1,050" },
          { name: "Harman Kardon Premium 480W Audio System", price: "$875" },
          { name: "19-inch Diamond-Turned Alloy Wheels", price: "$495" },
          { name: "Destination & Delivery Charge", price: "$1,150" }
        ],
        totalMSRP: "$38,465",
        exteriorColor: "Kings Red Metallic",
        interiorColor: "Titan Black Leather with Red Accents",
        engine: "2.0L TSI 16-Valve DOHC Turbocharged 4-Cylinder (241 hp)",
        drivetrain: "Front-Wheel Drive (FWD) with 7-Speed DSG Automatic",
        fuelEconomy: "24 City / 34 Highway MPG",
        safetyRatings: "5-Star NHTSA Overall Safety Rating",
        warranty: "4-Year/50,000-Mile New Vehicle Limited Warranty"
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
