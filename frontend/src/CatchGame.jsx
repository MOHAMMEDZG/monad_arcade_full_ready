import React, { useState } from "react";
import { playCatch } from "../services/CatchService";

export default function CatchGamePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function handlePlay(choice) {
    try {
      setLoading(true);
      const tx = await playCatch(choice);
      console.log("✅ Tx confirmed:", tx);
      setResult("Le jeu a été soumis avec succès !");
    } catch (err) {
      console.error(err);
      setResult("⚠️ error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4">
      <h2>🎲 Catch Game</h2>
      <button disabled={loading} onClick={() => handlePlay(true)}>Play Heads</button>
      <button disabled={loading} onClick={() => handlePlay(false)}>Play Tails</button>
      <p>{result}</p>
    </div>
  );
}
