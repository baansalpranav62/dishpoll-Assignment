import { useAuth } from "../contexts/AuthContext";
import { usePoll } from "../contexts/PollContext";
import { DishCard } from "../components/DishCard";

export const VoteTab = () => {
  const { currentUser } = useAuth();
  const { dishes, getUserVotes, setUserRank, loading, error } = usePoll();

  if (!currentUser) {
    return null;
  }

  const userVotes = getUserVotes(currentUser.id);
  const rankByDishId: Record<number, number> = {};
  for (const vote of userVotes) {
    rankByDishId[vote.dishId] = vote.rank;
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Vote for your top 3 dishes</h2>
        <p className="page-subtitle">
          Assign each dish a unique rank from 1 to 3. Rank 1 gets 30 points, Rank 2 gets
          20, and Rank 3 gets 10.
        </p>
      </header>
      {loading && <p className="status-text">Loading dishes...</p>}
      {error && <p className="status-text status-error">{error}</p>}
      {!loading && !error && (
        <>
          <div className="hint">
            You can change your choices anytime. Selecting a rank that&apos;s already
            used will move it from the previous dish.
          </div>
          <div className="dish-grid">
            {dishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                currentRank={rankByDishId[dish.id]}
                onChangeRank={(rank) =>
                  setUserRank(currentUser.id, dish.id, rank === null ? null : rank)
                }
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

