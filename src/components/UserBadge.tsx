import type { Rank } from "../types/vote";

interface UserBadgeProps {
  rank?: Rank;
}

export const UserBadge = ({ rank }: UserBadgeProps) => {
  if (!rank) return null;

  return <span className="badge badge-accent">Your rank: {rank}</span>;
};

