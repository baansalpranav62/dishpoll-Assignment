import { useAuth } from "../contexts/AuthContext";
import { usePoll } from "../contexts/PollContext";
import { UserBadge } from "../components/UserBadge";

export const ResultsTab = () => {
  const { currentUser } = useAuth();
  const { getRankedDishesForUser, loading, error } = usePoll();

  if (!currentUser) {
    return null;
  }

  const rankedDishes = getRankedDishesForUser(currentUser.id);

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Poll results</h2>
        <p className="page-subtitle">
          See how each dish is performing overall, and where your top picks stand in the
          rankings.
        </p>
      </header>
      {loading && <p className="status-text">Loading results...</p>}
      {error && <p className="status-text status-error">{error}</p>}
      {!loading && !error && (
        <ol className="results-list">
          {rankedDishes.map((dish, index) => (
            <li key={dish.id} className="results-item">
              <div className="results-rank">#{index + 1}</div>
              <div className="results-main">
                <div className="results-title-row">
                  <h3 className="results-title">{dish.dishName}</h3>
                  <UserBadge rank={dish.currentUserRank} />
                </div>
                <p className="results-description">{dish.description}</p>
              </div>
              <div className="results-points">
                <span className="results-points-value">{dish.points}</span>
                <span className="results-points-label">points</span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};

