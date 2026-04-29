import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";

export default function Mark() {
  const router = useRouter();
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#111111");
  const [size, setSize] = useState(4);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDraw = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  const stopDraw = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setSaved(false);
  };

  const handleDone = () => {
    setSaved(true);
    setTimeout(() => router.push("/"), 1500);
  };

  const colors = ["#111111", "#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6", "#ffffff"];

  return (
    <div className="mark-container">
      <div className="mark-header">
        <img src="/netrun-logo.svg" alt="Netrun" className="mark-logo" />
        <h2>Leave Your Mark</h2>
        <p>You've completed the Netrun quiz. Sign your name, draw something, or just leave a trace. This is your moment. ✍️</p>
      </div>

      <div className="mark-toolbar">
        <div className="color-picks">
          {colors.map((c) => (
            <button
              key={c}
              className={`color-dot ${color === c ? "active-color" : ""}`}
              style={{ background: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
        <div className="size-picker">
          <label>Size: {size}px</label>
          <input
            type="range"
            min="1"
            max="20"
            value={size}
            onChange={(e) => setSize(parseInt(e.target.value))}
          />
        </div>
        <button className="clear-btn" onClick={clearCanvas}>Clear</button>
      </div>

      <canvas
        ref={canvasRef}
        className="mark-canvas"
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={stopDraw}
        onMouseLeave={stopDraw}
        onTouchStart={startDraw}
        onTouchMove={draw}
        onTouchEnd={stopDraw}
      />

      {saved ? (
        <p className="saved-msg">✅ Mark saved! Heading home...</p>
      ) : (
        <button className="btn mark-done-btn" onClick={handleDone}>
          Done — Go Home
        </button>
      )}
    </div>
  );
}