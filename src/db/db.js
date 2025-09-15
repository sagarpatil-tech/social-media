const mongoose = require("mongoose");
function connectToDB(){
    mongoose.connect(process.env.MONGODB_URL)
   .then(() => {
    console.log("connected to db ✅");
  })
  .catch((err) => {
    console.error("❌ DB connection error:", err.message);
  });
}
module.exports = connectToDB;