export type Rank = 1 | 2 | 3;

export interface UserVote {
  userId: number;
  dishId: number;
  rank: Rank;
}

