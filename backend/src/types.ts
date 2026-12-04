export type EntryCategory = "mood" | "medical" | "legal" | "milestone";

// How an entry looks in the database
export type EntryDoc = {
  owner: string;
  category: EntryCategory;
  title: string;
  text: string;
  date: Date;
};

// How an entry looks in the API response
export type Entry = {
  id: string;
  category: EntryCategory;
  title: string;
  text: string;
  date: string;
};
