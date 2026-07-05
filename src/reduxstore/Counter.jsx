import { useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from '../reduxstore/counterSlice';
import './Counter.css';

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [pulse, setPulse] = useState(false);

  const triggerPulse = () => {
    setPulse(true);
    setTimeout(() => setPulse(false), 200);
  };

  return (
    <div className="glow-wrapper">
      <div className="glow-card">
        <span className="glow-label">Counter</span>

        <div className="glow-ring-wrap">
          <div className={`glow-ring ${pulse ? 'glow-ring-pulse' : ''}`}>
            <span className="glow-value">{count}</span>
          </div>
        </div>

        <div className="glow-controls">
          <button
            className="glow-btn"
            aria-label="Subtract one"
            onClick={() => { dispatch(decrement()); triggerPulse(); }}
          >
            −
          </button>
          <button
            className="glow-btn glow-btn-reset"
            aria-label="Reset"
            onClick={() => { dispatch(reset()); triggerPulse(); }}
          >
            ↻
          </button>
          <button
            className="glow-btn glow-btn-add"
            aria-label="Add one"
            onClick={() => { dispatch(increment()); triggerPulse(); }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;