import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const [name, setName] = useState("");
  const router = useRouter();
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.1;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const handleStart = () => {
    if (name.trim() === "") return;
    if (audioRef.current) audioRef.current.pause();
    localStorage.setItem("netrun-name", name.trim());
    router.push("/quiz");
  };

  return (
    <div className="container">
      <audio ref={audioRef} src="/audio/background.mp3" loop />
      <button className="mute-btn" onClick={() => setMuted(!muted)}>
        {muted ? "🔇" : "🔊"}
      </button>
      <div className="card">
        <img src="/netrun-logo.svg" alt="Netrun Logo" className="logo" />
        <h1>Netrun Onboarding Quiz</h1>
        <p className="subtitle">
          Test your knowledge about Netrun — the programmable non-fungible metaprotocol built on Solana.
        </p>
        <input
          type="text"
          placeholder="Enter your name to begin"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleStart()}
          className="input"
        />
        <button onClick={handleStart} className="btn">
          Start Quiz →
        </button>
</div>
      <span className="credit">crafted by polaaok</span>
    </div>
  );
}