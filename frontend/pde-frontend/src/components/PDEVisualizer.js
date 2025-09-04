import React, { useState } from 'react';
import { solvePDE } from '../api/solverApi';
import './PDEVisualizer.css';

function PDEVisualizer() {
  const [alpha, setAlpha] = useState(0.01);
  const [xMax, setXMax] = useState(1.0);
  const [dt, setDt] = useState(0.01);
  const [nx, setNx] = useState(20);
  const [nt, setNt] = useState(100);
  const [speed, setSpeed] = useState(300); // ms/frame

  const [solution, setSolution] = useState([]);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  const runSimulation = async () => {
    const params = { alpha, x_max: xMax, dt, nx, nt, solver: "FDM-IMPLICIT" };
    const result = await solvePDE(params);
    setSolution(result);
    setCurrentFrame(0);

    if (intervalId) clearInterval(intervalId);
    const id = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % result.length);
    }, speed);
    setIntervalId(id);
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="heading">1D Heat Equation Simulator</h2>

        <div className="form-grid">
          <label className="label-group">
            α (Thermal Diffusivity)
            <input type="number" step="0.001" value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} className="input-field" />
          </label>
          <label className="label-group">
            x_max
            <input type="number" step="0.1" value={xMax} onChange={(e) => setXMax(parseFloat(e.target.value))} className="input-field" />
          </label>
          <label className="label-group">
            Δt (Time Step)
            <input type="number" step="0.001" value={dt} onChange={(e) => setDt(parseFloat(e.target.value))} className="input-field" />
          </label>
          <label className="label-group">
            nx (Spatial Steps)
            <input type="number" value={nx} onChange={(e) => setNx(parseInt(e.target.value))} className="input-field" />
          </label>
          <label className="label-group">
            nt (Time Steps)
            <input type="number" value={nt} onChange={(e) => setNt(parseInt(e.target.value))} className="input-field" />
          </label>
          <label className="label-group">
            Speed (ms/frame)
            <input type="number" step="50" min="50" value={speed} onChange={(e) => setSpeed(parseInt(e.target.value))} className="input-field" />
          </label>
        </div>

        <div className="text-center">
          <button onClick={runSimulation} className="button">
            Run Simulation
          </button>
        </div>

        {solution.length > 0 && (
          <div className="chart-container">
            <p className="time-step-label">Time Step: {currentFrame}</p>
            <div className="graph-box">
              <svg width="100%" height="200" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid meet">
                {/* Horizontal grid lines */}
                {[...Array(5)].map((_, i) => {
                  const y = (i / 4) * 200;
                  return <line key={`h-${i}`} x1="0" y1={y} x2="600" y2={y} stroke="#e5e7eb" strokeWidth="1" />;
                })}

                {/* Vertical grid lines */}
                {solution[currentFrame]?.map((_, i) => {
                  const x = (i / solution[currentFrame].length) * 600;
                  return <line key={`v-${i}`} x1={x} y1="0" x2={x} y2="200" stroke="#f3f4f6" strokeWidth="0.5" />;
                })}

                {/* Line plot */}
                {solution[currentFrame] && (
                  <path
                    d={
                      solution[currentFrame].map((val, i) => {
                        const x = (i / (solution[currentFrame].length - 1)) * 600;
                        const y = 100 - val * 100;
                        return `${i === 0 ? 'M' : 'L'}${x},${y}`;
                      }).join(' ')
                    }
                    stroke="#ef4444"
                    strokeWidth="2"
                    fill="none"
                  />
                )}
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PDEVisualizer;
