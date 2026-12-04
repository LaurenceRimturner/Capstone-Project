import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import { app } from "../app";
import { auth } from "../auth";
import { entryModel } from "../models/Entry";

// Replace the real auth, so no real database or provider is needed
vi.mock("../auth", () => ({
  auth: { api: { getSession: vi.fn() } },
}));

let memoryServer: MongoMemoryServer;

beforeAll(async () => {
  memoryServer = await MongoMemoryServer.create();
  await mongoose.connect(memoryServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await memoryServer.stop();
});

beforeEach(async () => {
  await entryModel.deleteMany({});
});

function signInAs(userId: string) {
  vi.mocked(auth.api.getSession).mockResolvedValue({
    user: { id: userId },
  } as never);
}

test("returns 403 and no data when user A requests an entry of user B", async () => {
  const entryOfB = await entryModel.create({
    owner: "user-b",
    category: "mood",
    title: "Invented entry of B",
  });
  signInAs("user-a");

  const response = await request(app).get(`/api/entries/${entryOfB.id}`);

  expect(response.status).toBe(403);
  expect(JSON.stringify(response.body)).not.toContain("Invented entry of B");
});

test("returns the entry when the owner requests it", async () => {
  const entryOfA = await entryModel.create({
    owner: "user-a",
    category: "milestone",
    title: "Invented entry of A",
  });
  signInAs("user-a");

  const response = await request(app).get(`/api/entries/${entryOfA.id}`);

  expect(response.status).toBe(200);
  expect(response.body.title).toBe("Invented entry of A");
});

test("the list only contains the entries of the signed in user", async () => {
  await entryModel.create({ owner: "user-a", category: "mood", title: "A1" });
  await entryModel.create({ owner: "user-b", category: "mood", title: "B1" });
  signInAs("user-a");

  const response = await request(app).get("/api/entries");

  expect(response.status).toBe(200);
  expect(response.body).toHaveLength(1);
  expect(response.body[0].title).toBe("A1");
});

test("returns 401 when nobody is signed in", async () => {
  vi.mocked(auth.api.getSession).mockResolvedValue(null as never);

  const response = await request(app).get("/api/entries");

  expect(response.status).toBe(401);
});
