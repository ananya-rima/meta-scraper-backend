// const express = require("express");
// const axios = require("axios");
// const cheerio = require("cheerio");
// const cors = require("cors");

// const app = express();
// app.use(cors());

// app.get("/", (req, res) => {
//   res.send("Backend is working ✅");
// });


// app.get("/scrape", async (req, res) => {
//   const { url } = req.query;

//   if (!url) {
//     return res.status(400).json({ error: "URL is required" });
//   }

//   try {
//     const { data } = await axios.get(url);

//     const $ = cheerio.load(data);

//     const title = $("title").text() || "";
//     const description =
//       $('meta[name="description"]').attr("content") || "";
//     const keywords =
//       $('meta[name="keywords"]').attr("content") || "";
//     const image =
//       $('meta[property="og:image"]').attr("content") || "";

//     res.json({
//       title,
//       description,
//       keywords,
//       image,
//     });

//   } catch (error) {
//     res.status(500).json({ error: "Failed to scrape website" });
//   }
// });

// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });


const express = require("express");
const cors = require("cors");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();

// Middleware
app.use(cors()); // Enable CORS for all origins
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Scrape route
app.get("/scrape", async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    const response = await axios.get(url);
    const html = response.data;

    const $ = cheerio.load(html);

    // Example: get page title
    const title = $("title").text();

    // Example: get meta description
    const description = $('meta[name="description"]').attr("content");

    res.json({
      title,
      description,
    });

  } catch (error) {
    res.status(500).json({
      error: "Failed to scrape the website",
      details: error.message,
    });
  }
});

// IMPORTANT: Use 5001 (not 5000)
const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
