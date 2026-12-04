import "dotenv/config";
import { app } from "./app";
import { connectToDatabase } from "./db";

const port = process.env.PORT || 3001;

await connectToDatabase();

app.listen(port, () => console.log(`API on http://localhost:${port}`));
