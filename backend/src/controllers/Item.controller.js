import Item from "../models/Item.model.js";

export async function getItems(req, res) {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load items" });
  }
}
