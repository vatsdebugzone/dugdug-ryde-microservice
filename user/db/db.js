const mongoose = require("mongoose");
function connect() {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("user Service Connected to Mongo DB");
    })
    .catch({});
}

module.exports = connect;
