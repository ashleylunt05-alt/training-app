import { useState, useEffect, useRef } from "react";

const AFFIRMATIONS = [
  { emoji: "🔥", text: "You absolute beast. That's a wrap!" },
  { emoji: "💅", text: "Workout girlie behavior. Iconic." },
  { emoji: "✨", text: "She ate and left no crumbs." },
  { emoji: "👑", text: "That's a whole queen behavior right there." },
  { emoji: "🏆", text: "Another one down. You're unstoppable." },
  { emoji: "💪", text: "Your future self is literally obsessed with you." },
  { emoji: "🌟", text: "That workout? Cooked. You? Thriving." },
  { emoji: "🎉", text: "Done and DONE. Go hydrate, legend." },
];

const WEEK = [
  {
    id: "mon", label: "Mon", fullLabel: "Monday",
    type: "run", tag: "Easy Run", tagColor: "#3b82f6",
    description: "Easy conversational pace. Keep heart rate low — this is base building, not racing.",
    duration: "30–45 min", icon: "🏃‍♀️",
  },
  {
    id: "tue", label: "Tue", fullLabel: "Tuesday",
    type: "workout", tag: "Push + Core", tagColor: "#a855f7",
    icon: "💪",
    sections: [
      {
        title: "Core",
        color: "#f97316",
        exercises: [
          { id: "t1", name: "Dead Bug", sets: "3 sets", reps: "10 reps/side", rest: "30s", weight: "Bodyweight", cue: "Press lower back into floor the entire time. Move opposite arm & leg slowly.", why: "Deep core stability — no bulk, just tightness." },
          { id: "t2", name: "Hollow Body Hold", sets: "3 sets", reps: "20–30 sec", rest: "30s", weight: "Bodyweight", cue: "Squeeze everything. Lower back stays pressed down. Legs as low as you can without arching.", why: "The most effective exercise for a flat, tight midsection." },
          { id: "t3", name: "Plank", sets: "3 sets", reps: "30–45 sec", rest: "30s", weight: "Bodyweight", cue: "Squeeze glutes, abs, and quads. Don't let hips sag or pike up.", why: "Full core brace without side muscle growth." },
        ],
      },
      {
        title: "Push — Chest · Shoulders · Triceps",
        color: "#a855f7",
        exercises: [
          { id: "t4", name: "DB Chest Press", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "8–15 lbs", cue: "Lower slowly to chest, press up and slightly inward. Don't flare elbows wide.", why: "Tones chest without bulk — light weight, higher reps is key." },
          { id: "t5", name: "Lateral Raise", sets: "3 sets", reps: "12–15 reps", rest: "30s", weight: "5–8 lbs", cue: "Lead with elbows, not hands. Stop at shoulder height. Slow and controlled.", why: "Wider shoulders = visually slimmer waist. Best bang for your buck." },
          { id: "t6", name: "Overhead DB Press", sets: "3 sets", reps: "10–12 reps", rest: "45s", weight: "8–12 lbs", cue: "Core braced, don't arch lower back. Press straight up.", why: "Lean shoulder tone without adding size." },
          { id: "t7", name: "Tricep Overhead Extension", sets: "3 sets", reps: "12–15 reps", rest: "30s", weight: "8–12 lbs (1 DB)", cue: "Keep elbows close to your head. Only forearms move.", why: "Tones the back of the arm — uses the full long head of the tricep." },
          { id: "t8", name: "Tricep Kickback", sets: "3 sets", reps: "12 reps", rest: "30s", weight: "5–10 lbs", cue: "Hinge forward slightly. Upper arm parallel to floor. Extend fully at the elbow.", why: "Isolates the tricep for that lean arm definition." },
        ],
      },
    ],
  },
  {
    id: "wed", label: "Wed", fullLabel: "Wednesday",
    type: "run", tag: "Tempo Run", tagColor: "#3b82f6",
    description: "Comfortably hard pace — you can speak a word but not a sentence. 20–30 min at tempo effort.",
    duration: "35–45 min", icon: "🏃‍♀️",
  },
  {
    id: "thu", label: "Thu", fullLabel: "Thursday",
    type: "workout", tag: "Leg Day", tagColor: "#10b981",
    icon: "🦵",
    sections: [
      {
        title: "Legs — Glutes · Quads · Hamstrings",
        color: "#10b981",
        exercises: [
          { id: "h1", name: "Dumbbell Romanian Deadlift", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "15–25 lbs", cue: "Hinge at hips, soft bend in knees. Feel the stretch in your hamstrings. Keep back flat — don't round.", why: "The #1 hamstring + glute toner. Huge benefit for running power." },
          { id: "h2", name: "Dumbbell Sumo Squat", sets: "3 sets", reps: "15 reps", rest: "45s", weight: "15–25 lbs (1 DB)", cue: "Wide stance, toes out. Hold one DB between legs. Sit back and down, keep chest up.", why: "Targets inner thighs and glutes — lean legs without bulk." },
          { id: "h3", name: "Cable Kickback", sets: "3 sets", reps: "15 reps/side", rest: "30s", weight: "Light cable", cue: "Attach ankle strap. Slight forward lean, kick leg straight back. Squeeze glute at top. Don't swing.", why: "Directly isolates the glute — the cable keeps tension the whole time." },
          { id: "h4", name: "Cable Pull-Through", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "Light–moderate cable", cue: "Face away from cable. Hinge forward, rope between legs. Drive hips forward to stand — it's a hip hinge, not a squat.", why: "Teaches the hip hinge pattern, fires glutes and hamstrings safely." },
          { id: "h5", name: "Dumbbell Reverse Lunge", sets: "3 sets", reps: "10 reps/side", rest: "45s", weight: "8–15 lbs each hand", cue: "Step back, lower rear knee toward floor. Front shin stays vertical. Push through front heel to return.", why: "Easier on knees than forward lunges — great for runners. Builds quad and glute balance." },
          { id: "h6", name: "Glute Bridge", sets: "3 sets", reps: "15 reps", rest: "30s", weight: "Bodyweight or DB on hips", cue: "Squeeze glutes hard at top. Hold 1 second. Don't hyperextend your lower back.", why: "Activates glutes and supports lower back — essential for running efficiency." },
        ],
      },
    ],
  },
  {
    id: "fri", label: "Fri", fullLabel: "Friday",
    type: "workout", tag: "Pull + Core", tagColor: "#06b6d4",
    icon: "🏋️‍♀️",
    sections: [
      {
        title: "Core",
        color: "#f97316",
        exercises: [
          { id: "f1", name: "Bird Dog", sets: "3 sets", reps: "10 reps/side", rest: "30s", weight: "Bodyweight", cue: "Hips stay square to the floor. Move slowly — no swinging.", why: "Running-specific core control and balance." },
          { id: "f2", name: "Pallof Press", sets: "3 sets", reps: "10 reps/side", rest: "30s", weight: "Light cable", cue: "Resist the pull. Core braced the whole time. No rotating.", why: "Anti-rotation = a tighter waist, not a wider one. Use the cable machine." },
          { id: "f3", name: "Hollow Body Hold", sets: "3 sets", reps: "20–30 sec", rest: "30s", weight: "Bodyweight", cue: "Lower back pressed down. Squeeze everything. Breathe shallow.", why: "Reinforces the flat, tight midsection from every angle." },
        ],
      },
      {
        title: "Pull — Back · Biceps · Rear Delts",
        color: "#06b6d4",
        exercises: [
          { id: "f4", name: "Single Arm DB Row", sets: "3 sets", reps: "12 reps/side", rest: "45s", weight: "12–20 lbs", cue: "Plant one hand on bench. Pull elbow back toward your hip — not out to the side.", why: "Builds upper back taper that creates an hourglass silhouette." },
          { id: "f5", name: "Rear Delt Fly", sets: "3 sets", reps: "12–15 reps", rest: "30s", weight: "5–8 lbs", cue: "Hinge 45° forward. Arms slightly bent, open like a reverse hug. Squeeze shoulder blades.", why: "Defines the back of shoulders — also fixes posture for better running form." },
          { id: "f6", name: "Hammer Curl", sets: "3 sets", reps: "12 reps", rest: "30s", weight: "8–15 lbs", cue: "Neutral grip (palms facing each other). Elbows pinned to sides.", why: "Tones bicep + forearm without the 'ball' look." },
          { id: "f7", name: "DB Bicep Curl", sets: "3 sets", reps: "12 reps", rest: "30s", weight: "8–12 lbs", cue: "Full range — all the way down, all the way up. No swinging.", why: "Classic toning move. Light weight + full ROM = long, lean look." },
          { id: "f8", name: "DB Pullover", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "10–15 lbs (1 DB)", cue: "Lie on bench. Arms above chest, lower DB back over head in an arc, return.", why: "Opens chest and works lats — great for posture and a long, lean torso." },
        ],
      },
    ],
  },
  {
    id: "sat", label: "Sat", fullLabel: "Saturday",
    type: "run", tag: "Long Run", tagColor: "#3b82f6",
    description: "Your longest run of the week. Easy conversational pace the whole time — this builds your aerobic base. Add 10% distance each week.",
    duration: "45–75 min", icon: "🏃‍♀️",
  },
  {
    id: "sun", label: "Sun", fullLabel: "Sunday",
    type: "mobility", tag: "Stretch & Mobility", tagColor: "#f59e0b",
    icon: "🧘‍♀️",
    description: "Do this after your Saturday long run legs have had a night to rest. Hold each stretch for the full time — don't rush it.",
    duration: "20–30 min",
    sections: [
      {
        title: "Runner's Recovery Stretches",
        color: "#f59e0b",
        exercises: [
          { id: "s1", name: "Figure Four Hip Stretch", sets: "2 sets", reps: "60 sec/side", rest: "none", weight: "Bodyweight", cue: "Lie on back. Cross one ankle over opposite knee. Pull both legs toward chest. Breathe into the hip.", why: "Opens the piriformis and hip rotators — extremely tight in runners. Prevents IT band issues." },
          { id: "s2", name: "Kneeling Hip Flexor Stretch", sets: "2 sets", reps: "45 sec/side", rest: "none", weight: "Bodyweight", cue: "One knee on floor, other foot forward. Tuck your pelvis slightly and lean forward until you feel a stretch in the front of the rear hip.", why: "Runners have chronically tight hip flexors. Loosening these improves stride length and reduces lower back pain." },
          { id: "s3", name: "Standing Hamstring Stretch", sets: "2 sets", reps: "45 sec/side", rest: "none", weight: "Bodyweight", cue: "Foot on bench or step. Hinge forward from hips (not waist). Keep back flat. Feel the stretch behind the knee.", why: "Tight hamstrings are the #1 cause of running-related lower back pain." },
          { id: "s4", name: "Seated Butterfly Stretch", sets: "2 sets", reps: "60 sec", rest: "none", weight: "Bodyweight", cue: "Sit tall, soles of feet together. Gently press knees toward floor with elbows. Hinge forward slightly.", why: "Opens inner thighs and groin — areas that tighten from all the forward running motion." },
          { id: "s5", name: "Child's Pose", sets: "2 sets", reps: "60 sec", rest: "none", weight: "Bodyweight", cue: "Knees wide, toes together, arms extended forward. Let your chest melt toward the floor. Breathe deeply.", why: "Decompresses the lower back and stretches the lats — both get hammered during long runs." },
          { id: "s6", name: "Lying Quad Stretch", sets: "2 sets", reps: "45 sec/side", rest: "none", weight: "Bodyweight", cue: "Lie on your side. Bend top knee, hold ankle, gently pull heel toward glute. Keep knees together.", why: "Releases quad tightness that builds up from the repetitive push-off in running." },
          { id: "s7", name: "Calf Stretch (wall)", sets: "2 sets", reps: "45 sec/side", rest: "none", weight: "Bodyweight", cue: "Hands on wall. One foot back, heel pressed into floor. Straight leg for gastrocnemius, then slight knee bend for soleus.", why: "Tight calves are a major cause of plantar fasciitis and Achilles issues in runners." },
        ],
      },
    ],
  },
];

// ── Confetti ─────────────────────────────────────────────────────────────────
function Confetti({ active }) {
  const canvasRef = useRef(null);
  const pieces = useRef([]);
  const raf = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#a855f7","#10b981","#3b82f6","#f59e0b","#f97316","#ec4899","#06b6d4"];
    pieces.current = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      w: 6 + Math.random() * 8,
      h: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: 2 + Math.random() * 4,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 6,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.current.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      pieces.current = pieces.current.filter(p => p.y < canvas.height + 20);
      if (pieces.current.length > 0) raf.current = requestAnimationFrame(draw);
    };
    raf.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf.current); ctx.clearRect(0, 0, canvas.width, canvas.height); };
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 999 }} />;
}

// ── Get week number ───────────────────────────────────────────────────────────
function getWeekKey() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const week = Math.ceil(((now - start) / 86400000 + start.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${week}`;
}

export default function App() {
  const todayIndex = new Date().getDay();
  const dayMap = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 };
  const [selectedDay, setSelectedDay] = useState(dayMap[todayIndex] ?? 0);
  const [openExercise, setOpenExercise] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [affirmation] = useState(() => AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
  const [streak, setStreak] = useState(() => {
    try { return parseInt(localStorage.getItem("workoutStreak") || "0"); } catch { return 0; }
  });

  const [completed, setCompleted] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("trainingCompleted") || "{}");
      const savedWeek = localStorage.getItem("trainingWeek");
      const currentWeek = getWeekKey();
      if (savedWeek !== currentWeek) {
        // New week — check if last week was fully completed for streak
        localStorage.setItem("trainingWeek", currentWeek);
        return {};
      }
      return saved;
    } catch { return {}; }
  });

  // Auto-reset on Sunday night (day 0) at midnight
  useEffect(() => {
    const checkReset = () => {
      const currentWeek = getWeekKey();
      const savedWeek = localStorage.getItem("trainingWeek");
      if (savedWeek !== currentWeek) {
        localStorage.setItem("trainingWeek", currentWeek);
        setCompleted({});
      }
    };
    const interval = setInterval(checkReset, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    try { localStorage.setItem("trainingCompleted", JSON.stringify(completed)); } catch {}
  }, [completed]);

  const day = WEEK[selectedDay];
  const allExercises = day.sections?.flatMap(s => s.exercises) ?? [];
  const doneCount = allExercises.filter(ex => completed[ex.id]).length;
  const progress = allExercises.length > 0 ? doneCount / allExercises.length : 0;
  const tagColor = day.tagColor || "#6b7280";
  const isDayComplete = allExercises.length > 0 && doneCount === allExercises.length;

  const toggleComplete = (e, id) => {
    e.stopPropagation();
    const newCompleted = { ...completed, [id]: !completed[id] };
    setCompleted(newCompleted);

    // Check if day just became complete
    const dayExIds = allExercises.map(ex => ex.id);
    const nowDone = dayExIds.every(eid => eid === id ? !completed[id] : newCompleted[eid]);
    if (nowDone && !completed[id]) {
      setTimeout(() => {
        setConfetti(true);
        setShowCelebration(true);
        setTimeout(() => setConfetti(false), 3500);
      }, 300);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080810", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", paddingBottom: "60px", maxWidth: "480px", margin: "0 auto" }}>

      <Confetti active={confetti} />

      {/* Celebration overlay */}
      {showCelebration && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(8,8,16,0.92)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          padding: "32px",
        }}>
          <div style={{ fontSize: "72px", marginBottom: "20px", animation: "bounce 0.6s ease" }}>{affirmation.emoji}</div>
          <h2 style={{ color: "#f9fafb", fontSize: "28px", fontWeight: "800", textAlign: "center", margin: "0 0 12px", letterSpacing: "-0.02em" }}>
            Day Complete!
          </h2>
          <p style={{ color: "#9ca3af", fontSize: "18px", textAlign: "center", margin: "0 0 32px", lineHeight: "1.5" }}>
            {affirmation.text}
          </p>
          {streak > 0 && (
            <div style={{ background: "#1f2937", borderRadius: "12px", padding: "12px 20px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "20px" }}>🔥</span>
              <span style={{ color: "#f59e0b", fontWeight: "700", fontSize: "15px" }}>{streak} week streak!</span>
            </div>
          )}
          <button
            onClick={() => setShowCelebration(false)}
            style={{
              background: tagColor, color: "#fff", border: "none",
              borderRadius: "14px", padding: "14px 32px",
              fontSize: "15px", fontWeight: "700", cursor: "pointer",
              marginBottom: "12px", width: "100%", maxWidth: "280px",
            }}
          >
            Let's go! 💪
          </button>
          <button
            onClick={() => {
              setShowCelebration(false);
              // Uncheck the last exercise to undo
              const lastId = allExercises[allExercises.length - 1].id;
              setCompleted(prev => ({ ...prev, [lastId]: false }));
            }}
            style={{
              background: "transparent", color: "#4b5563", border: "1px solid #1f2937",
              borderRadius: "14px", padding: "12px 32px",
              fontSize: "13px", cursor: "pointer", width: "100%", maxWidth: "280px",
            }}
          >
            ← Oops, undo last check
          </button>
        </div>
      )}

      {/* Header */}
      <div style={{ padding: "52px 20px 20px", background: "linear-gradient(180deg, #0f0f1a 0%, #080810 100%)", borderBottom: "1px solid #ffffff08" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ margin: "0 0 2px", fontSize: "11px", letterSpacing: "0.2em", color: "#4b5563", textTransform: "uppercase" }}>Half Marathon Training</p>
            <h1 style={{ margin: 0, fontSize: "26px", fontWeight: "800", color: "#f9fafb", letterSpacing: "-0.03em" }}>Weekly Plan</h1>
          </div>
          {streak > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "5px", background: "#1f2937", borderRadius: "10px", padding: "6px 10px" }}>
              <span style={{ fontSize: "14px" }}>🔥</span>
              <span style={{ fontSize: "12px", color: "#f59e0b", fontWeight: "700" }}>{streak}w</span>
            </div>
          )}
        </div>
      </div>

      {/* Day selector */}
      <div style={{ display: "flex", padding: "16px 12px 0", gap: "6px", overflowX: "auto", scrollbarWidth: "none" }}>
        {WEEK.map((d, i) => {
          const isSelected = selectedDay === i;
          const isToday = i === (dayMap[todayIndex] ?? -1);
          const dayExs = d.sections?.flatMap(s => s.exercises) ?? [];
          const dayDone = dayExs.filter(ex => completed[ex.id]).length;
          const allDone = dayExs.length > 0 && dayDone === dayExs.length;
          return (
            <button key={d.id} onClick={() => { setSelectedDay(i); setOpenExercise(null); }}
              style={{ flexShrink: 0, width: "52px", padding: "10px 0", borderRadius: "14px", border: isSelected ? `1.5px solid ${d.tagColor}` : "1.5px solid #1f2937", background: isSelected ? `${d.tagColor}18` : "#0f0f1a", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", transition: "all 0.2s", position: "relative" }}>
              {isToday && <div style={{ position: "absolute", top: "5px", right: "5px", width: "5px", height: "5px", borderRadius: "50%", background: d.tagColor }} />}
              <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.08em", color: isSelected ? d.tagColor : "#4b5563", fontWeight: "700" }}>{d.label}</span>
              <span style={{ fontSize: "18px" }}>{d.icon}</span>
              {allDone && <span style={{ fontSize: "9px", color: "#10b981" }}>✓</span>}
              {!allDone && dayExs.length > 0 && dayDone > 0 && <span style={{ fontSize: "9px", color: "#6b7280" }}>{dayDone}/{dayExs.length}</span>}
            </button>
          );
        })}
      </div>

      {/* Day header */}
      <div style={{ margin: "20px 16px 0", background: `linear-gradient(135deg, ${tagColor}22 0%, #0f0f1a 70%)`, border: `1px solid ${tagColor}33`, borderRadius: "18px", padding: "20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "100px", height: "100px", borderRadius: "50%", background: `${tagColor}15`, filter: "blur(30px)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ margin: "0 0 4px", fontSize: "12px", color: tagColor, fontWeight: "700", letterSpacing: "0.05em" }}>{day.fullLabel}</p>
            <h2 style={{ margin: "0 0 4px", fontSize: "22px", fontWeight: "800", color: "#f9fafb", letterSpacing: "-0.02em" }}>{day.tag}</h2>
            {day.duration && <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>{day.duration}</p>}
          </div>
          <span style={{ fontSize: "36px" }}>{isDayComplete ? "✅" : day.icon}</span>
        </div>
        {day.description && <p style={{ margin: "14px 0 0", fontSize: "13px", color: "#9ca3af", lineHeight: "1.6" }}>{day.description}</p>}
        {allExercises.length > 0 && (
          <div style={{ marginTop: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "11px", color: "#6b7280" }}>Progress</span>
              <span style={{ fontSize: "11px", color: tagColor }}>{doneCount}/{allExercises.length} exercises</span>
            </div>
            <div style={{ height: "4px", background: "#1f2937", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{ width: `${progress * 100}%`, height: "100%", background: tagColor, borderRadius: "2px", transition: "width 0.4s ease" }} />
            </div>
          </div>
        )}
      </div>

      {/* Workout sections */}
      {day.sections?.map(section => (
        <div key={section.title} style={{ margin: "20px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div style={{ width: "3px", height: "16px", background: section.color, borderRadius: "2px" }} />
            <p style={{ margin: 0, fontSize: "11px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: section.color }}>{section.title}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {section.exercises.map(ex => {
              const isOpen = openExercise === ex.id;
              const isDone = completed[ex.id];
              return (
                <div key={ex.id} onClick={() => setOpenExercise(isOpen ? null : ex.id)}
                  style={{ background: isDone ? "#0d0d16" : "#0f0f1a", border: `1px solid ${isOpen ? section.color : isDone ? "#1a1a2a" : "#1f2937"}`, borderRadius: "14px", overflow: "hidden", cursor: "pointer", transition: "all 0.2s", opacity: isDone ? 0.5 : 1, boxShadow: isOpen ? `0 0 16px ${section.color}22` : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", padding: "14px", gap: "12px" }}>
                    <button onClick={e => toggleComplete(e, ex.id)}
                      style={{ width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0, border: `2px solid ${isDone ? section.color : "#374151"}`, background: isDone ? section.color : "transparent", color: isDone ? "#fff" : "transparent", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>✓</button>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "14px", fontWeight: "600", color: isDone ? "#374151" : "#e5e7eb", textDecoration: isDone ? "line-through" : "none" }}>{ex.name}</div>
                      <div style={{ fontSize: "11px", color: "#4b5563", marginTop: "2px" }}>{ex.sets} · {ex.reps} · {ex.rest} rest</div>
                    </div>
                    <span style={{ fontSize: "10px", color: "#374151" }}>{isOpen ? "▲" : "▼"}</span>
                  </div>
                  {isOpen && (
                    <div style={{ borderTop: `1px solid ${section.color}22`, padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div style={{ display: "flex", gap: "8px", background: "#13131f", borderRadius: "10px", padding: "10px 12px", alignItems: "center" }}>
                        <span style={{ fontSize: "16px" }}>🏷️</span>
                        <div>
                          <div style={{ fontSize: "10px", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.1em" }}>Weight</div>
                          <div style={{ fontSize: "13px", color: section.color, fontWeight: "600", marginTop: "2px" }}>{ex.weight}</div>
                        </div>
                      </div>
                      <div style={{ background: "#13131f", borderRadius: "10px", padding: "12px" }}>
                        <div style={{ fontSize: "10px", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Form Cue</div>
                        <div style={{ fontSize: "13px", color: "#d1d5db", lineHeight: "1.65" }}>{ex.cue}</div>
                      </div>
                      <div style={{ background: `${section.color}12`, borderLeft: `2px solid ${section.color}`, borderRadius: "0 8px 8px 0", padding: "10px 12px" }}>
                        <div style={{ fontSize: "12px", color: section.color, fontStyle: "italic", lineHeight: "1.5" }}>✦ {ex.why}</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
