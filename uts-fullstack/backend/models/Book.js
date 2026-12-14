const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    year: { type: Number },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);