import type { Dish } from "../types/dish";
import type { Rank } from "../types/vote";

interface DishCardProps {
  dish: Dish;
  currentRank?: Rank;
  onChangeRank: (rank: Rank | null) => void;
}

export const DishCard = ({ dish, currentRank, onChangeRank }: DishCardProps) => {
  return (
    <article className="card">
      <div className="card-image-wrapper">
        <img src={dish.image} alt={dish.dishName} className="card-image" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{dish.dishName}</h3>
        <p className="card-description">{dish.description}</p>
        <div className="card-footer">
          <div className="card-rank-label">
            {currentRank ? `Your rank: ${currentRank}` : "Not ranked yet"}
          </div>
          <div className="card-rank-buttons">
            {[1, 2, 3].map((rank) => (
              <button
                key={rank}
                type="button"
                className={`btn btn-outline btn-sm ${
                  currentRank === rank ? "btn-filled" : ""
                }`}
                onClick={() =>
                  onChangeRank(currentRank === rank ? null : (rank as Rank))
                }
              >
                Rank {rank}
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

