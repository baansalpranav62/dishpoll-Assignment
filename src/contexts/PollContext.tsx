import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode
} from "react";
import type { Dish } from "../types/dish";
import type { Rank, UserVote } from "../types/vote";
import { fetchDishes } from "../services/dishesApi";

interface RankedDish extends Dish {
  points: number;
  currentUserRank?: Rank;
}

interface PollContextValue {
  dishes: Dish[];
  votes: UserVote[];
  loading: boolean;
  error: string | null;
  setUserRank: (userId: number, dishId: number, rank: Rank | null) => void;
  getUserVotes: (userId: number) => UserVote[];
  getRankedDishesForUser: (userId: number) => RankedDish[];
  refreshDishes: () => Promise<void>;
}

const POINTS_BY_RANK: Record<Rank, number> = {
  1: 30,
  2: 20,
  3: 10
};

const PollContext = createContext<PollContextValue | undefined>(undefined);

export const PollProvider = ({ children }: { children: ReactNode }) => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [votes, setVotes] = useState<UserVote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDishes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDishes();
      setDishes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDishes();
  }, [loadDishes]);

  const setUserRank = useCallback(
    (userId: number, dishId: number, rank: Rank | null) => {
      setVotes((prev) => {
        const withoutUserRankConflict = prev.filter(
          (vote) =>
            !(
              vote.userId === userId &&
              ((rank !== null && vote.rank === rank) || vote.dishId === dishId)
            )
        );

        if (rank === null) {
          return withoutUserRankConflict;
        }

        return [...withoutUserRankConflict, { userId, dishId, rank }];
      });
    },
    []
  );

  const getUserVotes = useCallback(
    (userId: number): UserVote[] => votes.filter((v) => v.userId === userId),
    [votes]
  );

  const getRankedDishesForUser = useCallback(
    (userId: number): RankedDish[] => {
      const pointsByDish: Record<number, number> = {};
      const currentUserVotes = getUserVotes(userId);

      for (const vote of votes) {
        const points = POINTS_BY_RANK[vote.rank];
        pointsByDish[vote.dishId] = (pointsByDish[vote.dishId] || 0) + points;
      }

      const currentUserVotesByDish: Record<number, Rank> = {};
      for (const vote of currentUserVotes) {
        currentUserVotesByDish[vote.dishId] = vote.rank;
      }

      const ranked: RankedDish[] = dishes.map((dish) => ({
        ...dish,
        points: pointsByDish[dish.id] ?? 0,
        currentUserRank: currentUserVotesByDish[dish.id]
      }));

      ranked.sort((a, b) => b.points - a.points || a.dishName.localeCompare(b.dishName));

      return ranked;
    },
    [dishes, votes, getUserVotes]
  );

  const value: PollContextValue = useMemo(
    () => ({
      dishes,
      votes,
      loading,
      error,
      setUserRank,
      getUserVotes,
      getRankedDishesForUser,
      refreshDishes: loadDishes
    }),
    [
      dishes,
      votes,
      loading,
      error,
      setUserRank,
      getUserVotes,
      getRankedDishesForUser,
      loadDishes
    ]
  );

  return <PollContext.Provider value={value}>{children}</PollContext.Provider>;
};

export const usePoll = (): PollContextValue => {
  const ctx = useContext(PollContext);
  if (!ctx) {
    throw new Error("usePoll must be used within a PollProvider");
  }
  return ctx;
};

