const mongoose = require("mongoose");
const usersSchema = new mongoose.Schema({
    name: String,
    phone : String,
    email : String,
    country : String
});

module.exports = mongoose.model("users",usersSchema);