import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { entryModel, toEntry } from "../models/Entry";

export const entriesRouter = Router();

entriesRouter.use(requireAuth);

entriesRouter.get("/", async (_request, response) => {
  const owner = response.locals.userId as string;
  const filter = { owner };

  const entries = await entryModel.find(filter);
  response.json(entries.map(toEntry));
});
