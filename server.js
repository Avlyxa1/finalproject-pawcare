require("dotenv").config();
const db = require("./src/config/db");
const app = require("./src/app");

const PORT = process.env.PORT || 3000;

db.connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal menghubungkan database:", err.message);
    process.exit(1);
  });
