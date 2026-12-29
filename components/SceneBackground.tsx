"use client";
import { Entering } from "./Entrance";
import { useContext, useState } from "react";
import Helmet from "./Helmet";
import Particles from "./Particles";
import NeutronStar from "./NeutronStar";
const modes = [
  { label: "Particles", Scene: Particles },
  { label: "Neutron star", Scene: NeutronStar },
  { label: "Helmet", Scene: Helmet },
];
export default function SceneBackground() {
  const [active, setActive] = useState(modes[0]!);
  const [paused, setPaused] = useState(false);
  const entering = useContext(Entering);
  const Scene = active.Scene;
  return (
    <div className="art">
      <Scene paused={paused || entering} />
      <div className="scene-options" role="group" aria-label="Hero animation">
        {modes.map((mode) => (
          <button
            key={mode.label}
            aria-pressed={active === mode}
            onClick={() => setActive(mode)}
          >
            {mode.label}
          </button>
        ))}
        <button
          className="pause"
          aria-pressed={paused}
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
    </div>
  );
}
