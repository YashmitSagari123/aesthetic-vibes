import mongoose from "mongoose";

const itemschema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, default: "" },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model("Item", itemschema);
