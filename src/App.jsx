import React, { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";

const colorPalette = [
  { name: "Gold", hex: "#FFD700" },
  { name: "Red", hex: "#FF3131" },
  { name: "Green", hex: "#00FF7F" },
  { name: "Blue", hex: "#1E90FF" },
  { name: "Purple", hex: "#A020F0" },
];

// ---------- FORM COMPONENT ----------
const WelcomeForm = ({ onSubmit, name, setName, selectedColor, setSelectedColor }) => (
  <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10 text-white text-center relative z-10">
    <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 animate-pulse">
      🎆 Light Up Your Diwali 🎇
    </h1>
    <p className="text-base sm:text-lg mb-8 text-gray-300">
      Create your glowing Diwali wish below ✨
    </p>

    <form
      onSubmit={onSubmit}
      className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20 w-full max-w-sm sm:max-w-md"
    >
      <label className="block mb-2 text-left text-lg font-medium">Your Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="w-full mb-6 px-4 py-3 rounded-lg bg-white/20 border border-transparent focus:border-white text-white focus:outline-none text-base sm:text-lg"
        required
      />

      <label className="block mb-3 text-left text-lg font-medium">Pick a Glow Color:</label>
      <div className="flex justify-center flex-wrap gap-3 mb-8">
        {colorPalette.map((color) => (
          <button
            type="button"
            key={color.hex}
            onClick={() => setSelectedColor(color.hex)}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full ${
              selectedColor === color.hex ? "ring-4 ring-white" : ""
            } transition-transform hover:scale-110`}
            style={{ backgroundColor: color.hex }}
          ></button>
        ))}
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-yellow-400 text-black font-bold rounded-lg text-lg hover:bg-yellow-300 transition-transform hover:scale-105"
      >
        Create My Wish ✨
      </button>
    </form>
  </div>
);

// ---------- GREETING CARD ----------
const GreetingCard = ({ name, color }) => (
  <div className="flex items-center justify-center min-h-screen relative z-10 px-4 py-8">
    <div
      className="text-center p-6 sm:p-10 rounded-2xl shadow-2xl bg-black/70 border-4 animate-glow max-w-xs sm:max-w-md"
      style={{
        borderColor: color,
        boxShadow: `0 0 30px ${color}, inset 0 0 15px ${color}`,
      }}
    >
      <h1
        className="text-3xl sm:text-5xl font-bold mb-4 leading-snug"
        style={{ color }}
      >
        Happy Diwali, {name}! 🪔
      </h1>
      <p className="text-gray-300 text-base sm:text-lg max-w-md mx-auto mb-6 leading-relaxed">
        May your life sparkle with joy, success, and prosperity.
        Wishing you a bright and blessed Diwali!
      </p>
      <p className="text-right italic text-gray-400 text-sm sm:text-base">
        — From Pratham
      </p>
    </div>
  </div>
);

// ---------- MAIN APP ----------
function App() {
  const [init, setInit] = useState(false);
  const [name, setName] = useState("");
  const [selectedColor, setSelectedColor] = useState(colorPalette[0].hex);
  const [step, setStep] = useState("form");

  useEffect(() => {
    const init = async () => {
      await initParticlesEngine(async (engine) => {
        await loadFull(engine);
      });
      setInit(true);
    };
    init();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) setStep("card");
  };

  return (
    <main className="bg-black min-h-screen overflow-hidden relative font-sans">
      {/* --- Fireworks & Rockets --- */}
      {init && (
        <>
          <Particles
            id="fireworks"
            className="absolute inset-0"
            options={{
              fullScreen: { enable: true },
              background: { color: "#000" },
              fpsLimit: 60,
              detectRetina: true,
              emitters: [
                {
                  direction: "top",
                  life: { count: 0 },
                  rate: { delay: 0.3, quantity: 2 },
                  position: { x: 20, y: 100 },
                },
                {
                  direction: "top",
                  life: { count: 0 },
                  rate: { delay: 0.4, quantity: 2 },
                  position: { x: 80, y: 100 },
                },
              ],
              particles: {
                number: { value: 0 },
                life: { count: 1, duration: { value: 3 } },
                move: {
                  enable: true,
                  gravity: { enable: true, inverse: true },
                  speed: { min: 12, max: 22 },
                  direction: "top",
                  outModes: { default: "destroy", top: "none" },
                },
                size: { value: { min: 2, max: 4 } },
                shape: { type: "circle" },
                color: {
                  value: ["#FFD700", "#FF3131", "#00FF7F", "#1E90FF", "#A020F0", "#FFFFFF"],
                },
                opacity: { value: { min: 0.3, max: 1 } },
              },
            }}
          />

          {/* --- Confetti & Sparkles --- */}
          <Particles
            id="confetti"
            className="absolute inset-0"
            options={{
              fullScreen: { enable: true },
              particles: {
                number: { value: 80 },
                color: {
                  value: ["#FFD700", "#FF3131", "#00FF7F", "#1E90FF", "#A020F0", "#FFFFFF"],
                },
                shape: { type: ["circle", "square"] },
                opacity: {
                  value: { min: 0.3, max: 0.9 },
                  animation: { enable: true, speed: 1.2, minimumValue: 0.3 },
                },
                size: { value: { min: 2, max: 5 } },
                move: {
                  enable: true,
                  speed: { min: 0.5, max: 1.5 },
                  direction: "none",
                  random: true,
                  outModes: { default: "bounce" },
                },
              },
            }}
          />
        </>
      )}

      {/* --- Main Content --- */}
      {step === "form" ? (
        <WelcomeForm
          onSubmit={handleSubmit}
          name={name}
          setName={setName}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />
      ) : (
        <GreetingCard name={name} color={selectedColor} />
      )}
    </main>
  );
}

export default App;
