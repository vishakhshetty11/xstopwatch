import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    else {
      clearInterval(intervalId);
    }
    return () => clearInterval(intervalId);
  }, [isRunning])

  const handleStartStop = () => {
    setIsRunning(prev => !prev);
  }

  const handleRest = () => {
    setIsRunning(false);
    setTime(0);
  }
  const formatTime = (seconds) => {
    if (seconds === 0) {
      return "0:00";
    }
    else {
      const min = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${min}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
    }
  }
  return (
    <div>
      <h1>Stopwatch</h1>
      <p>Time: {formatTime(time)}</p>
      <button style={{ marginRight: "10px" }} onClick={handleStartStop}>{isRunning ? "Stop" : "Start"}</button>
      <button onClick={handleRest}>Reset</button>
    </div>
  )
}

export default App
