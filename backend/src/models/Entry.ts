import { model, Schema } from "mongoose";
import type { HydratedDocument } from "mongoose";
import type { Entry, EntryDoc } from "../types";

export const entrySchema = new Schema<EntryDoc>({
  owner: { type: String, required: true, index: true },
  category: {
    type: String,
    enum: ["mood", "medical", "legal", "milestone"],
    required: true,
  },
  title: { type: String, required: true, trim: true },
  text: { type: String, default: "" },
  date: { type: Date, default: Date.now },
});

export const entryModel = model("Entry", entrySchema);

export const toEntry = (entry: HydratedDocument<EntryDoc>): Entry => {
  return {
    id: entry._id.toString(),
    category: entry.category,
    title: entry.title,
    text: entry.text,
    date: entry.date.toISOString(),
  };
};
