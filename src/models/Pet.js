const mongoose = require("mongoose");

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    species: {
      type: String,
      required: true,
      enum: ["kucing", "anjing", "kelinci", "burung", "lainnya"],
    },
    breed: { type: String },
    age: { type: Number, min: 0 },
    gender: { type: String, enum: ["jantan", "betina"] },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "Owner", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pet", petSchema);
