import { useReducer } from "react";
import "./Button.css";

const initialState = { coin: 0, level: 1, bonus: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "COLLECT_COIN":
      return { ...state, coin: state.coin + 1 };
    case "LOST_COIN":
      return { ...state, coin: state.coin - 1 };
    case "COLLECT_5_COIN":
      return { ...state, coin: state.coin + 5 };
    case "BONUS_10_COIN":
      return { ...state, bonus: state.bonus + 10 };
    case "LEVEL_UP":
      if (state.coin + state.bonus >= 50) {
        state = { ...state, coin: state.coin + state.bonus, bonus: 0 };
        return { ...state, level: state.level + 1, coin: state.coin - 50 };
      }

    default:
      return state;
  }
}

const GameCoin = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleLevelUp() {
    const totalCoins = state.coins + state.bonus;
    if (totalCoins >= 50) {
      dispatch({ type: "LEVEL_UP" });
    }
  }

  return (
    <div style={{ height: "50vh" }}>
      <h3>Game Coin Collector</h3>
      <div className="d-flex">
        <h2>COIN : {state.coin}</h2>
        <h2>LEVEL : {state.level}</h2>
        <h2>BONUS : {state.bonus}</h2>
      </div>
      <button
        className="btnDemo"
        onClick={() => dispatch({ type: "COLLECT_COIN" })}
      >
        +1 Coin
      </button>
      <button
        className="btnDemo"
        onClick={() => dispatch({ type: "LOST_COIN" })}
      >
        -1 Coin
      </button>
      <button
        className="btnDemo"
        onClick={() => dispatch({ type: "COLLECT_5_COIN" })}
      >
        +5 Coins
      </button>
      <button
        className="btnDemo"
        onClick={() => dispatch({ type: "BONUS_10_COIN" })}
      >
        +10 Bonus
      </button>
      <button
        className="btnDemo"
        onClick={() => dispatch({ type: "LEVEL_UP" })}
      >
        Level Up
      </button>
    </div>
  );
};

export default GameCoin;
