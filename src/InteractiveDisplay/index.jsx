import { useState } from "react";
import "./InteractiveDisplay.css";

export default function InterativeBoxDisplay() {
  const [nInput, setNInput] = useState("");
  const [n, setN] = useState(0);
  const [boxes, setBoxes] = useState([]);
  const [order, setOrder] = useState([]);
  const [animating, setAnimating] = useState(false);

  const MIN = 5,
    MAX = 25;

  const generate = () => {
    const num = Number(nInput);
    if (!Number.isInteger(num) || num < MIN || num > MAX) {
      alert(`Enter a number between ${MIN} and ${MAX}`);
      return;
    }
    setN(num);
    setBoxes(Array(num).fill(false));
    setOrder([]);
    setAnimating(false);
  };

  const revert = (boxes) => {
    setAnimating(true);
    [...boxes].reverse().forEach((idx, step) => {
      setTimeout(() => {
        setBoxes((prev) => {
          const cp = [...prev];
          cp[idx] = false;
          return cp;
        });
        if (step === boxes.length - 1) {
          setOrder([]);
          setAnimating(false);
        }
      }, 500 * (step + 1));
    });
  };

  const handleClick = (i) => {
    if (animating || boxes[i]) return;
    const cp = [...boxes];
    cp[i] = true;
    setBoxes(cp);

    const newOrder = [...order, i];
    setOrder(newOrder);
    if (newOrder.length === boxes.length) revert(newOrder);
  };

  const topCount = n > 0 ? Math.ceil(n / 3) : 0;
  const middleCount = n > 0 ? n - 2 * topCount : 0;

  return (
    <div className="wrapper">
      <h2>C-Shape Boxes</h2>

      <input
        type="number"
        placeholder="5–25"
        value={nInput}
        onChange={(e) => setNInput(e.target.value)}
      />
      <button onClick={generate}>Generate</button>

      {n > 0 && (
        <div className="c-shape">
          <div className="row">
            {Array.from({ length: topCount }, (_, i) => (
              <Box key={i} idx={i} state={boxes[i]} onClick={handleClick} />
            ))}
          </div>

          {Array.from({ length: middleCount }, (_, i) => {
            const idx = topCount + i;
            return (
              <div className="row" key={idx}>
                <Box idx={idx} state={boxes[idx]} onClick={handleClick} />
              </div>
            );
          })}

          <div className="row">
            {Array.from({ length: topCount }, (_, i) => {
              const idx = topCount + middleCount + i;
              return idx < n ? (
                <Box
                  key={idx}
                  idx={idx}
                  state={boxes[idx]}
                  onClick={handleClick}
                />
              ) : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const Box = ({ idx, state, onClick }) => {
  return (
    <div
      className={`box ${state ? "green" : "red"}`}
      onClick={() => onClick(idx)}
    />
  );
};
