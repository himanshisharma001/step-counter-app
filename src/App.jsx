import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(0);

  return (
    <>
       <div className="counter-container">
      <h1>Step Counter App</h1>
      <p className="count">{count}</p>

      <div className="controls">
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
      </div>

      <div className="step-control">
        <label>Step Size:</label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
      </div>

      <button className="reset" onClick={reset}>Reset</button>
    </div>
    </>
  )
}

export default App
