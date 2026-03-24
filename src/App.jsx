import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { useState, useEffect, useRef } from "react";

// Confetti piece component
const ConfettiPiece = ({ delay, color, x, y, size }) => (
  <motion.div
    className="absolute rounded-sm pointer-events-none"
    style={{
      width: size,
      height: size * 0.4,
      background: color,
      top: "50%",
      left: "50%",
      originX: 0.5,
      originY: 0.5,
    }}
    initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0 }}
    animate={{
      x,
      y,
      opacity: [1, 1, 0],
      rotate: Math.random() * 720 - 360,
      scale: [0, 1.2, 0.8],
    }}
    transition={{ duration: 2.5 + Math.random(), delay, ease: "easeOut" }}
  />
);

const CONFETTI_COLORS = [
  "#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1",
  "#96CEB4", "#FFEAA7", "#DDA0DD", "#98D8C8",
  "#F7DC6F", "#BB8FCE", "#F1948A", "#82E0AA",
];

const STAR_POSITIONS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 3,
  duration: Math.random() * 2 + 2,
}));

const FLOATING_EMOJIS = ["✨", "🌟", "💫", "⭐", "🎊", "🎀", "💝", "🌈"];

export default function BirthdayUI() {
  const [phase, setPhase] = useState("idle"); // idle → shaking → opening → revealed
  const [confetti, setConfetti] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [floatingEmojis, setFloatingEmojis] = useState([]);
  const [ribbonCut, setRibbonCut] = useState(false);
  const controls = useAnimation();

  const triggerConfetti = () => {
    const pieces = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      delay: Math.random() * 0.8,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      x: (Math.random() - 0.5) * 600,
      y: (Math.random() - 0.5) * 500 - 100,
      size: Math.random() * 10 + 6,
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 4000);
  };

  const handleGiftClick = async () => {
    if (phase !== "idle") return;
    setPhase("shaking");
    await controls.start({
      rotate: [0, -8, 8, -6, 6, -4, 4, 0],
      transition: { duration: 0.8, ease: "easeInOut" },
    });
    setPhase("opening");
    setRibbonCut(true);
    setTimeout(() => {
      setPhase("revealed");
      triggerConfetti();
      const emojis = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        emoji: FLOATING_EMOJIS[i % FLOATING_EMOJIS.length],
        x: (Math.random() - 0.5) * 400,
        startLeft: Math.random() * 80 + 10,
      }));
      setFloatingEmojis(emojis);
    }, 600);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a0015 0%, #1a0030 30%, #0d001a 60%, #020010 100%)",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Starfield */}
      {STAR_POSITIONS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.3, 1] }}
          transition={{ duration: star.duration, delay: star.delay, repeat: Infinity }}
        />
      ))}

      {/* Nebula glow orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", width: 500, height: 500,
          borderRadius: "50%", top: "10%", left: "5%",
          background: "radial-gradient(circle, rgba(180,0,255,0.08) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", width: 400, height: 400,
          borderRadius: "50%", bottom: "5%", right: "5%",
          background: "radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", width: 300, height: 300,
          borderRadius: "50%", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(255,100,200,0.05) 0%, transparent 70%)",
        }} />
      </div>

      {/* Confetti burst */}
      {confetti.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}

      {/* Floating emojis post-reveal */}
      <AnimatePresence>
        {phase === "revealed" && floatingEmojis.map((e) => (
          <motion.div
            key={e.id}
            className="absolute text-3xl pointer-events-none select-none"
            style={{ bottom: -60, left: `${e.startLeft}%` }}
            initial={{ y: 0, opacity: 0, scale: 0 }}
            animate={{ y: -window.innerHeight - 100, opacity: [0, 1, 1, 0], scale: [0, 1.2, 1] }}
            transition={{ duration: 4 + Math.random() * 3, delay: Math.random() * 1.5, ease: "easeOut" }}
          >
            {e.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Card */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 80 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="relative z-10"
        style={{ maxWidth: 480, width: "90%", perspective: 1000 }}
      >
        {/* Card glow effect */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          animate={{
            boxShadow: phase === "revealed"
              ? ["0 0 60px rgba(255,100,200,0.4)", "0 0 100px rgba(180,0,255,0.5)", "0 0 60px rgba(255,100,200,0.4)"]
              : ["0 0 30px rgba(180,0,255,0.2)", "0 0 50px rgba(100,0,200,0.3)", "0 0 30px rgba(180,0,255,0.2)"],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ borderRadius: 24 }}
        />

        <div
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.04) 100%)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 24,
            padding: "2.5rem 2rem",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Inner shimmer overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6, repeat: Infinity }}
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)",
              backgroundSize: "200% 100%",
              borderRadius: 24,
            }}
          />

          <AnimatePresence mode="wait">
            {phase !== "revealed" ? (
              <motion.div key="gift" exit={{ scale: 0, opacity: 0, rotateY: 90 }} transition={{ duration: 0.5 }}>
                {/* Header */}
                <motion.p
                  className="text-sm font-semibold tracking-[0.3em] uppercase mb-6"
                  style={{ color: "rgba(255,200,255,0.7)" }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✦ A Gift Awaits ✦
                </motion.p>

                {/* Gift Box */}
                <motion.div
                  animate={controls}
                  onClick={handleGiftClick}
                  whileHover={phase === "idle" ? { scale: 1.06, y: -4 } : {}}
                  whileTap={phase === "idle" ? { scale: 0.95 } : {}}
                  className="cursor-pointer mx-auto"
                  style={{ width: 160, height: 160, position: "relative" }}
                >
                  {/* Box shadow glow */}
                  <motion.div
                    className="absolute inset-0"
                    animate={{ opacity: [0.4, 0.9, 0.4] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{
                      borderRadius: 20,
                      background: "radial-gradient(circle at center, rgba(255,100,200,0.5), transparent 70%)",
                      filter: "blur(20px)",
                      transform: "translateY(10px) scale(0.9)",
                    }}
                  />

                  {/* Gift box body */}
                  <div style={{
                    width: "100%", height: "100%", borderRadius: 16, position: "relative",
                    background: "linear-gradient(145deg, #e63970, #c0175c)",
                    boxShadow: "inset 0 2px 8px rgba(255,255,255,0.25), 0 8px 30px rgba(0,0,0,0.4)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    overflow: "hidden",
                  }}>
                    {/* Box lid */}
                    <motion.div
                      style={{
                        position: "absolute", top: 0, left: 0, right: 0, height: "38%",
                        background: "linear-gradient(145deg, #ff6ba8, #e63970)",
                        borderRadius: "16px 16px 0 0",
                        boxShadow: "inset 0 2px 6px rgba(255,255,255,0.3)",
                      }}
                      animate={phase === "opening" ? { y: -80, opacity: 0 } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {/* Bow center */}
                      <div style={{
                        position: "absolute", top: "50%", left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 28, height: 28, borderRadius: "50%",
                        background: "linear-gradient(135deg, #FFD700, #FFA500)",
                        boxShadow: "0 2px 8px rgba(255,165,0,0.6)",
                      }} />
                    </motion.div>

                    {/* Vertical ribbon */}
                    <div style={{
                      position: "absolute", top: 0, bottom: 0,
                      left: "50%", transform: "translateX(-50%)",
                      width: 10,
                      background: "linear-gradient(90deg, rgba(255,215,0,0.9), rgba(255,165,0,0.9))",
                    }} />

                    {/* Horizontal ribbon */}
                    <div style={{
                      position: "absolute", left: 0, right: 0,
                      top: "38%", height: 10,
                      background: "linear-gradient(180deg, rgba(255,215,0,0.9), rgba(255,165,0,0.9))",
                    }} />

                    {/* Gift emoji */}
                    <motion.div
                      style={{ fontSize: 52, position: "relative", zIndex: 1, marginTop: 16 }}
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      🎁
                    </motion.div>
                  </div>
                </motion.div>

                <motion.p
                  className="mt-8 text-base"
                  style={{ color: "rgba(255,220,255,0.8)", letterSpacing: "0.05em" }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Tap the gift to reveal your surprise
                </motion.p>

                {/* Pulse ring */}
                <motion.div
                  className="mx-auto mt-4"
                  style={{
                    width: 40, height: 40, borderRadius: "50%",
                    border: "2px solid rgba(255,100,200,0.6)",
                  }}
                  animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, type: "spring" }}
              >
                {/* Birthday title with shimmer */}
                <motion.div className="mb-2" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                  <p style={{ color: "rgba(255,200,255,0.7)", fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: 8 }}>
                    ✦ Today Is Your Day ✦
                  </p>
                  <h1 style={{
                    fontSize: 38, fontWeight: 900, lineHeight: 1.1,
                    background: "linear-gradient(135deg, #FFD700 0%, #FF6BA8 40%, #BF5FFF 70%, #4EC9FF 100%)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 2px 12px rgba(255,200,100,0.4))",
                  }}>
                    Happy Birthday pooju.....!
                  </h1>
                </motion.div>

                {/* Animated cake scene */}
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                  style={{ fontSize: 72, margin: "1rem 0", position: "relative", display: "inline-block" }}
                >
                  🎂
                  {/* Flame sparkles */}
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      style={{
                        position: "absolute",
                        top: -10 + i * 5,
                        left: 10 + i * 10,
                        fontSize: 12,
                      }}
                      animate={{ y: [-4, -12, -4], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.2 + i * 0.2, repeat: Infinity, delay: i * 0.2 }}
                    >
                      ✨
                    </motion.span>
                  ))}
                </motion.div>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 16,
                    padding: "1rem 1.25rem",
                    margin: "1rem 0",
                  }}
                >
                  <p style={{ color: "rgba(255,230,255,0.9)", fontSize: 15, lineHeight: 1.7, fontStyle: "italic" }}>
                    "May this year bring you boundless joy, remarkable adventures, and every dream you've dared to dream. 
                    You deserve all the magic the universe has to offer."
                  </p>
                </motion.div>

                {/* Balloons row */}
                <div style={{ display: "flex", justifyContent: "center", gap: 16, margin: "1rem 0" }}>
                  {["🎈", "🎀", "🎈", "💝", "🎈"].map((emoji, i) => (
                    <motion.span
                      key={i}
                      style={{ fontSize: i === 2 ? 32 : 26 }}
                      animate={{
                        y: [0, -12 - i * 2, 0],
                        rotate: [0, i % 2 === 0 ? 8 : -8, 0],
                      }}
                      transition={{ duration: 1.8 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </div>

                {/* Stats / fun facts row */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  style={{ display: "flex", gap: 10, marginTop: 8 }}
                >
                  {[
                    { icon: "🌟", label: "Stars Aligned" },
                    { icon: "💫", label: "Wishes Sent" },
                    { icon: "🎊", label: "Celebrations" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      style={{
                        flex: 1,
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 12,
                        padding: "10px 6px",
                        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                      }}
                      whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.1)" }}
                    >
                      <span style={{ fontSize: 22 }}>{item.icon}</span>
                      <span style={{ fontSize: 10, color: "rgba(255,200,255,0.7)", letterSpacing: "0.05em" }}>{item.label}</span>
                      <motion.span
                        style={{ fontSize: 16, fontWeight: 700, color: "#FFD700" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 + i * 0.2 }}
                      >
                        <motion.span
                          initial={{ textContent: 0 }}
                          animate={{ textContent: [0, Math.floor(Math.random() * 900 + 100)] }}
                        >
                          ∞
                        </motion.span>
                      </motion.span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Replay button */}
                <motion.button
                  onClick={() => { setPhase("idle"); setRibbonCut(false); setFloatingEmojis([]); }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    marginTop: 20,
                    padding: "10px 28px",
                    background: "linear-gradient(135deg, rgba(255,100,200,0.2), rgba(180,0,255,0.2))",
                    border: "1px solid rgba(255,100,200,0.4)",
                    borderRadius: 50,
                    color: "rgba(255,200,255,0.9)",
                    fontSize: 13,
                    letterSpacing: "0.1em",
                    cursor: "pointer",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  🔄 Relive the Magic
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Corner decorations */}
      {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos} text-2xl`}
          animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 8 + i, repeat: Infinity, ease: "linear" }}
          style={{ opacity: 0.4 }}
        >
          ✦
        </motion.div>
      ))}
    </div>
  );
}