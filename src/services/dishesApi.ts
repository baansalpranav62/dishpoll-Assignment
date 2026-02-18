import type { Dish } from "../types/dish";

const DISHES_URL =
  "https://raw.githubusercontent.com/syook/react-dishpoll/main/db.json";

export const fetchDishes = async (): Promise<Dish[]> => {
  const response = await fetch(DISHES_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch dishes. Please try again.");
  }

  const data = (await response.json()) as Dish[];
  return data;
};

