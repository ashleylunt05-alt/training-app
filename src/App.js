import { useState, useEffect, useRef } from "react";

const AFFIRMATIONS = [
  { emoji: "🌸", text: "Nice work today. You showed up for yourself." },
  { emoji: "🤍", text: "Another day done. That consistency is adding up." },
  { emoji: "☀️", text: "Solid session. Go refuel and rest well." },
  { emoji: "🌿", text: "You did what you set out to do today." },
  { emoji: "✨", text: "That's a wrap — well earned." },
  { emoji: "🍵", text: "Done for today. Proud of you for finishing." },
  { emoji: "🎀", text: "Session complete. Small steps, real progress." },
  { emoji: "🌙", text: "That's everything for today. Rest easy." },
];

const WEEK = [
  {
    id: "mon", label: "Mon", fullLabel: "Monday",
    type: "workout", tag: "Push + Core",
    tagColor: "#8A5FBF", tagSoft: "#C9A9E9", wash: ["#F6EEFC", "#FDF9FF"],
    icon: "💪",
    sections: [
      {
        title: "Core",
        color: "#C16A46",
        exercises: [
          { id: "mo1", name: "Dead Bug", sets: "3 sets", reps: "10 reps/side", rest: "30s", weight: "Bodyweight", cue: "Press lower back into floor the entire time. Move opposite arm & leg slowly.", why: "Deep core stability — no bulk, just tightness." },
          { id: "mo2", name: "Hollow Body Hold", sets: "3 sets", reps: "20–30 sec", rest: "30s", weight: "Bodyweight", cue: "Squeeze everything. Lower back stays pressed down. Legs as low as you can without arching.", why: "The most effective exercise for a flat, tight midsection." },
          { id: "mo3", name: "Plank", sets: "3 sets", reps: "30–45 sec", rest: "30s", weight: "Bodyweight", cue: "Squeeze glutes, abs, and quads. Don't let hips sag or pike up.", why: "Full core brace without side muscle growth." },
        ],
      },
      {
        title: "Push — Chest · Shoulders · Triceps",
        color: "#8A5FBF",
        exercises: [
          { id: "mo4", name: "Barbell Bench Press", sets: "3 sets", reps: "10–12 reps", rest: "60s", weight: "Empty bar to start, add slowly", cue: "Grip just outside shoulders. Lower bar to mid-chest with control, press up without locking out hard.", why: "The most efficient chest builder — full equipment means you can finally load this properly." },
          { id: "mo5", name: "Incline DB Press", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "10–15 lbs", cue: "Bench at 30–45°. Lower slowly to chest level, press up and slightly inward.", why: "Targets upper chest for a lifted, toned look." },
          { id: "mo6", name: "Lateral Raise", sets: "3 sets", reps: "12–15 reps", rest: "30s", weight: "5–8 lbs", cue: "Lead with elbows, not hands. Stop at shoulder height. Slow and controlled.", why: "Wider shoulders = visually slimmer waist. Best bang for your buck." },
          { id: "mo7", name: "Overhead DB Press", sets: "3 sets", reps: "10–12 reps", rest: "45s", weight: "8–12 lbs", cue: "Core braced, don't arch lower back. Press straight up.", why: "Lean shoulder tone without adding size." },
          { id: "mo8", name: "Cable Tricep Pushdown", sets: "3 sets", reps: "12–15 reps", rest: "30s", weight: "Light–moderate cable", cue: "Elbows pinned to sides. Push down until arms fully extend, control the way back up.", why: "Isolates the tricep for lean arm definition — an easy machine to learn." },
        ],
      },
      {
        title: "Cardio Finisher",
        color: "#C15D50",
        exercises: [
          { id: "mo9", name: "Incline Treadmill Walk or Bike", sets: "1 set", reps: "10 min", rest: "—", weight: "Incline 8–12%, brisk pace", cue: "Keep it steady — you should be able to talk but breathing harder than normal.", why: "Adds extra calorie burn post-lift without adding fatigue that eats into next session." },
        ],
      },
    ],
  },
  {
    id: "tue", label: "Tue", fullLabel: "Tuesday",
    type: "workout", tag: "Legs — Quad/Hamstring",
    tagColor: "#4C9268", tagSoft: "#92CBAA", wash: ["#EAF6EE", "#F9FDFA"],
    icon: "🦵",
    sections: [
      {
        title: "Legs — Quads · Hamstrings",
        color: "#4C9268",
        exercises: [
          { id: "tu1", name: "Barbell Back Squat", sets: "3 sets", reps: "10 reps", rest: "90s", weight: "Empty bar to start, add slowly", cue: "Feet shoulder-width, bar on upper back. Sit back and down, chest up, knees track over toes.", why: "The best overall leg toner now that you have a rack — builds strength that shows up everywhere." },
          { id: "tu2", name: "Leg Press", sets: "3 sets", reps: "12 reps", rest: "60s", weight: "Light–moderate", cue: "Feet mid-platform, shoulder-width. Lower until knees hit ~90°, press through heels.", why: "Fully guided machine — great way to load your legs without worrying about balance or form." },
          { id: "tu3", name: "Romanian Deadlift", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "Barbell or 15–25 lb DBs", cue: "Hinge at hips, soft bend in knees. Feel the stretch in your hamstrings. Keep back flat.", why: "The #1 hamstring + glute toner." },
          { id: "tu4", name: "Leg Extension Machine", sets: "3 sets", reps: "15 reps", rest: "30s", weight: "Light–moderate", cue: "Sit back fully, extend until legs are straight, squeeze quads at the top, lower slow.", why: "Isolates the quad for definition — simple seated machine, easy to learn." },
          { id: "tu5", name: "Walking Lunge", sets: "3 sets", reps: "10 reps/side", rest: "45s", weight: "Bodyweight or light DBs", cue: "Step forward, lower rear knee toward floor, front shin stays vertical, push through front heel.", why: "Builds quad and glute balance while keeping legs lean, not bulky." },
        ],
      },
      {
        title: "Cardio Finisher",
        color: "#C15D50",
        exercises: [
          { id: "tu6", name: "Stairmaster", sets: "1 set", reps: "10 min", rest: "—", weight: "Moderate steady pace", cue: "Keep a consistent step rate — don't lean on the handles, let your legs do the work.", why: "Hits glutes and quads again while burning extra calories right after your leg work." },
        ],
      },
    ],
  },
  {
    id: "wed", label: "Wed", fullLabel: "Wednesday",
    type: "run", tag: "Easy Run",
    tagColor: "#3E7CA6", tagSoft: "#8EC0E4", wash: ["#EAF3FA", "#F9FCFE"],
    description: "Easy, conversational pace — whatever distance feels good. This is just for enjoyment now, no need to chase pace or mileage.",
    duration: "20–40 min", icon: "🏃‍♀️",
  },
  {
    id: "thu", label: "Thu", fullLabel: "Thursday",
    type: "workout", tag: "Pull + Core",
    tagColor: "#2E8C82", tagSoft: "#7FCFC7", wash: ["#E6F7F5", "#F8FDFC"],
    icon: "🏋️‍♀️",
    sections: [
      {
        title: "Core",
        color: "#C16A46",
        exercises: [
          { id: "th1", name: "Bird Dog", sets: "3 sets", reps: "10 reps/side", rest: "30s", weight: "Bodyweight", cue: "Hips stay square to the floor. Move slowly — no swinging.", why: "Builds core control from every angle." },
          { id: "th2", name: "Pallof Press", sets: "3 sets", reps: "10 reps/side", rest: "30s", weight: "Light cable", cue: "Resist the pull. Core braced the whole time. No rotating.", why: "Anti-rotation = a tighter waist, not a wider one." },
          { id: "th3", name: "Hollow Body Hold", sets: "3 sets", reps: "20–30 sec", rest: "30s", weight: "Bodyweight", cue: "Lower back pressed down. Squeeze everything. Breathe shallow.", why: "Reinforces the flat, tight midsection from every angle." },
        ],
      },
      {
        title: "Pull — Back · Biceps · Rear Delts",
        color: "#2E8C82",
        exercises: [
          { id: "th4", name: "Lat Pulldown Machine", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "Light–moderate", cue: "Grip slightly wider than shoulders. Pull bar to upper chest, squeeze shoulder blades, control the release.", why: "Builds the back taper that creates an hourglass silhouette — fully guided, easy to learn." },
          { id: "th5", name: "Seated Cable Row", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "Light–moderate", cue: "Chest up, pull handle to your torso, squeeze shoulder blades together at the end.", why: "Balances out pressing work and tones the mid-back for better posture." },
          { id: "th6", name: "Rear Delt Fly", sets: "3 sets", reps: "12–15 reps", rest: "30s", weight: "5–8 lbs", cue: "Hinge 45° forward. Arms slightly bent, open like a reverse hug. Squeeze shoulder blades.", why: "Defines the back of shoulders and improves posture." },
          { id: "th7", name: "Hammer Curl", sets: "3 sets", reps: "12 reps", rest: "30s", weight: "8–15 lbs", cue: "Neutral grip (palms facing each other). Elbows pinned to sides.", why: "Tones bicep + forearm without the 'ball' look." },
          { id: "th8", name: "DB Bicep Curl", sets: "3 sets", reps: "12 reps", rest: "30s", weight: "8–12 lbs", cue: "Full range — all the way down, all the way up. No swinging.", why: "Classic toning move. Light weight + full ROM = long, lean look." },
        ],
      },
      {
        title: "Cardio Finisher",
        color: "#C15D50",
        exercises: [
          { id: "th9", name: "Rower or Bike", sets: "1 set", reps: "10 min", rest: "—", weight: "Moderate steady pace", cue: "Keep a smooth, consistent pace the whole 10 minutes.", why: "Extra calorie burn that doesn't beat up your legs before Friday's session." },
        ],
      },
    ],
  },
  {
    id: "fri", label: "Fri", fullLabel: "Friday",
    type: "workout", tag: "Legs/Glutes 2",
    tagColor: "#C15F7F", tagSoft: "#EFB0C3", wash: ["#FCEEF2", "#FEF8FA"],
    icon: "🍑",
    sections: [
      {
        title: "Legs — Glute Focus",
        color: "#C15F7F",
        exercises: [
          { id: "fr1", name: "Hip Thrust", sets: "3 sets", reps: "12 reps", rest: "60s", weight: "Barbell or bodyweight to start", cue: "Upper back on bench, feet planted. Drive hips up, squeeze glutes hard at the top, lower with control.", why: "The single best glute builder — and now you've got a bench + barbell for it." },
          { id: "fr2", name: "Dumbbell Romanian Deadlift", sets: "3 sets", reps: "12 reps", rest: "45s", weight: "15–25 lbs", cue: "Hinge at hips, soft bend in knees. Feel the stretch in your hamstrings. Keep back flat — don't round.", why: "A move you already know cold — hits glutes and hamstrings hard." },
          { id: "fr3", name: "Bulgarian Split Squat", sets: "3 sets", reps: "10 reps/side", rest: "45s", weight: "Bodyweight or light DBs", cue: "Rear foot elevated on a bench. Lower straight down, front knee tracks over toes, drive through front heel.", why: "Unilateral work that evens out imbalances and really lights up the glute." },
          { id: "fr4", name: "Dumbbell Sumo Squat", sets: "3 sets", reps: "15 reps", rest: "45s", weight: "15–25 lbs (1 DB)", cue: "Wide stance, toes out. Hold one DB between legs. Sit back and down, keep chest up.", why: "Another familiar move — targets inner thighs and glutes." },
          { id: "fr5", name: "Hip Abduction Machine", sets: "3 sets", reps: "15 reps", rest: "30s", weight: "Light–moderate", cue: "Sit fully back, press knees outward against the pads, control the return.", why: "Isolates the outer glute for shape — simple seated machine, nothing to overthink." },
        ],
      },
      {
        title: "Cardio Finisher",
        color: "#C15D50",
        exercises: [
          { id: "fr6", name: "Stairmaster", sets: "1 set", reps: "15 min", rest: "—", weight: "Moderate steady pace", cue: "Keep your posture tall, avoid leaning on the rails.", why: "Extra glute + calorie burn to close out your last lifting day of the week." },
        ],
      },
    ],
  },
  {
    id: "sat", label: "Sat", fullLabel: "Saturday",
    type: "rest", tag: "Rest or Optional Run",
    tagColor: "#6670C4", tagSoft: "#B3BCEE", wash: ["#EFF0FB", "#FAFAFE"],
    description: "Full rest, or an easy short run if you're feeling it — totally optional. Your body needs at least one true recovery day this week.",
    duration: "0–30 min", icon: "😌",
  },
  {
    id: "sun", label: "Sun", fullLabel: "Sunday",
    type: "mobility", tag: "Stretch & Mobility",
    tagColor: "#B98A2E", tagSoft: "#F0CE84", wash: ["#FBF3DF", "#FEFBF1"],
    icon: "🧘‍♀️",
    description: "Do this after your Saturday long run legs have had a night to rest. Hold each stretch for the full time — don't rush it.",
    duration: "20–30 min",
    sections: [
      {
        title: "Runner's Recovery Stretches",
        color: "#B98A2E",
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
    const colors = ["#C9A9E9", "#92CBAA", "#8EC0E4", "#7FCFC7", "#EFB0C3", "#B3BCEE", "#F0CE84"];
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
  const tagColor = day.tagColor || "#8a7f82";
  const tagSoft = day.tagSoft || "#e6dede";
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
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(180deg, ${day.wash[0]} 0%, ${day.wash[1]} 30%, #FFFBF8 62%)`,
      fontFamily: "'Nunito', 'Segoe UI', sans-serif",
      paddingBottom: "60px", maxWidth: "480px", margin: "0 auto",
      transition: "background 0.5s ease",
    }}>

      <Confetti active={confetti} />

      {/* Celebration overlay */}
      {showCelebration && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(255,251,247,0.97)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          padding: "32px",
        }}>
          <div style={{ fontSize: "68px", marginBottom: "18px", animation: "bounce 0.6s ease" }}>{affirmation.emoji}</div>
          <h2 style={{ fontFamily: "'Fredoka', sans-serif", color: "#5B4B4F", fontSize: "26px", fontWeight: "700", textAlign: "center", margin: "0 0 12px", letterSpacing: "-0.01em" }}>
            Day Complete
          </h2>
          <p style={{ color: "#8a7a7e", fontSize: "16px", textAlign: "center", margin: "0 0 28px", lineHeight: "1.5", maxWidth: "280px" }}>
            {affirmation.text}
          </p>
          {streak > 0 && (
            <div style={{ background: "#FFFFFF", boxShadow: "0 2px 10px rgba(200,170,140,0.18)", borderRadius: "12px", padding: "12px 20px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px" }}>🔥</span>
              <span style={{ color: "#B98A2E", fontWeight: "700", fontSize: "14px" }}>{streak} week streak</span>
            </div>
          )}
          <button
            onClick={() => setShowCelebration(false)}
            style={{
              background: tagColor, color: "#fff", border: "none",
              borderRadius: "14px", padding: "14px 32px",
              fontSize: "15px", fontWeight: "700", cursor: "pointer",
              marginBottom: "12px", width: "100%", maxWidth: "280px",
              boxShadow: `0 4px 14px ${tagColor}40`,
            }}
          >
            Keep going 💪
          </button>
          <button
            onClick={() => {
              setShowCelebration(false);
              // Uncheck the last exercise to undo
              const lastId = allExercises[allExercises.length - 1].id;
              setCompleted(prev => ({ ...prev, [lastId]: false }));
            }}
            style={{
              background: "transparent", color: "#a89a9d", border: "1px solid #ECDFDA",
              borderRadius: "14px", padding: "12px 32px",
              fontSize: "13px", cursor: "pointer", width: "100%", maxWidth: "280px",
            }}
          >
            ← Oops, undo last check
          </button>
        </div>
      )}

      {/* Header */}
      <div style={{ padding: "52px 20px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ margin: "0 0 3px", fontSize: "11px", letterSpacing: "0.18em", color: "#B7A6A6", textTransform: "uppercase", fontWeight: "700" }}>Lean & Strong Training</p>
            <h1 style={{ fontFamily: "'Fredoka', sans-serif", margin: 0, fontSize: "27px", fontWeight: "600", color: "#5B4B4F", letterSpacing: "-0.01em" }}>Weekly Plan</h1>
          </div>
          {streak > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "5px", background: "#FFFFFF", boxShadow: "0 2px 8px rgba(200,170,140,0.15)", borderRadius: "10px", padding: "7px 11px" }}>
              <span style={{ fontSize: "14px" }}>🔥</span>
              <span style={{ fontSize: "12px", color: "#B98A2E", fontWeight: "700" }}>{streak}w</span>
            </div>
          )}
        </div>
      </div>

      {/* Day selector */}
      <div style={{ display: "flex", padding: "0 12px 0", gap: "6px", overflowX: "auto", scrollbarWidth: "none" }}>
        {WEEK.map((d, i) => {
          const isSelected = selectedDay === i;
          const isToday = i === (dayMap[todayIndex] ?? -1);
          const dayExs = d.sections?.flatMap(s => s.exercises) ?? [];
          const dayDone = dayExs.filter(ex => completed[ex.id]).length;
          const allDone = dayExs.length > 0 && dayDone === dayExs.length;
          return (
            <button key={d.id} onClick={() => { setSelectedDay(i); setOpenExercise(null); }}
              style={{ flexShrink: 0, width: "54px", padding: "10px 0", borderRadius: "16px", border: isSelected ? `1.5px solid ${d.tagSoft}` : "1.5px solid #F1E7E2", background: isSelected ? `${d.tagSoft}30` : "#FFFFFF", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", transition: "all 0.2s", position: "relative", boxShadow: isSelected ? `0 3px 10px ${d.tagSoft}40` : "0 1px 4px rgba(200,170,140,0.08)" }}>
              {isToday && <div style={{ position: "absolute", top: "5px", right: "5px", width: "5px", height: "5px", borderRadius: "50%", background: d.tagColor }} />}
              <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.08em", color: isSelected ? d.tagColor : "#B7A6A6", fontWeight: "700" }}>{d.label}</span>
              <span style={{ fontSize: "18px" }}>{d.icon}</span>
              {allDone && <span style={{ fontSize: "9px", color: "#4C9268" }}>✓</span>}
              {!allDone && dayExs.length > 0 && dayDone > 0 && <span style={{ fontSize: "9px", color: "#B7A6A6" }}>{dayDone}/{dayExs.length}</span>}
            </button>
          );
        })}
      </div>

      {/* Day header */}
      <div style={{ margin: "20px 16px 0", background: `linear-gradient(135deg, ${tagSoft}35 0%, #FFFFFF 75%)`, border: `1px solid ${tagSoft}55`, borderRadius: "20px", padding: "20px", position: "relative", overflow: "hidden", boxShadow: "0 4px 16px rgba(200,170,140,0.10)" }}>
        <div style={{ position: "absolute", top: "-24px", right: "-24px", width: "90px", height: "90px", borderRadius: "50%", background: `${tagSoft}45`, filter: "blur(2px)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
          <div>
            <p style={{ margin: "0 0 4px", fontSize: "12px", color: tagColor, fontWeight: "700", letterSpacing: "0.04em" }}>{day.fullLabel}</p>
            <h2 style={{ fontFamily: "'Fredoka', sans-serif", margin: "0 0 4px", fontSize: "21px", fontWeight: "600", color: "#5B4B4F", letterSpacing: "-0.01em" }}>{day.tag}</h2>
            {day.duration && <p style={{ margin: 0, fontSize: "12px", color: "#A8999C" }}>{day.duration}</p>}
          </div>
          <div style={{ width: "54px", height: "54px", borderRadius: "50%", background: `${tagSoft}40`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: "28px" }}>{isDayComplete ? "✅" : day.icon}</span>
          </div>
        </div>
        {day.description && <p style={{ margin: "14px 0 0", fontSize: "13px", color: "#8a7a7e", lineHeight: "1.6", position: "relative" }}>{day.description}</p>}
        {allExercises.length > 0 && (
          <div style={{ marginTop: "16px", position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "11px", color: "#A8999C" }}>Progress</span>
              <span style={{ fontSize: "11px", color: tagColor, fontWeight: "700" }}>{doneCount}/{allExercises.length} exercises</span>
            </div>
            <div style={{ height: "6px", background: "#F1E7E2", borderRadius: "3px", overflow: "hidden" }}>
              <div style={{ width: `${progress * 100}%`, height: "100%", background: tagSoft, borderRadius: "3px", transition: "width 0.4s ease" }} />
            </div>
          </div>
        )}
      </div>

      {/* Workout sections */}
      {day.sections?.map(section => (
        <div key={section.title} style={{ margin: "20px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div style={{ width: "8px", height: "8px", background: section.color, borderRadius: "50%" }} />
            <p style={{ margin: 0, fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: section.color }}>{section.title}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {section.exercises.map(ex => {
              const isOpen = openExercise === ex.id;
              const isDone = completed[ex.id];
              return (
                <div key={ex.id} onClick={() => setOpenExercise(isOpen ? null : ex.id)}
                  style={{ background: isDone ? "#FAF5F1" : "#FFFFFF", border: `1px solid ${isOpen ? section.color + "55" : isDone ? "#F1E7E2" : "#F1E7E2"}`, borderRadius: "16px", overflow: "hidden", cursor: "pointer", transition: "all 0.2s", opacity: isDone ? 0.6 : 1, boxShadow: isOpen ? `0 4px 14px ${section.color}22` : "0 1px 4px rgba(200,170,140,0.08)" }}>
                  <div style={{ display: "flex", alignItems: "center", padding: "14px", gap: "12px" }}>
                    <button onClick={e => toggleComplete(e, ex.id)}
                      style={{ width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0, border: `2px solid ${isDone ? section.color : "#E8DAD5"}`, background: isDone ? section.color : "transparent", color: isDone ? "#fff" : "transparent", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>✓</button>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "14px", fontWeight: "700", color: isDone ? "#B7A6A6" : "#5B4B4F", textDecoration: isDone ? "line-through" : "none" }}>{ex.name}</div>
                      <div style={{ fontSize: "11px", color: "#B7A6A6", marginTop: "2px" }}>{ex.sets} · {ex.reps} · {ex.rest} rest</div>
                    </div>
                    <span style={{ fontSize: "10px", color: "#D8C9C4" }}>{isOpen ? "▲" : "▼"}</span>
                  </div>
                  {isOpen && (
                    <div style={{ borderTop: `1px solid ${section.color}22`, padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div style={{ display: "flex", gap: "8px", background: "#FBF6F3", borderRadius: "12px", padding: "10px 12px", alignItems: "center" }}>
                        <span style={{ fontSize: "16px" }}>🏷️</span>
                        <div>
                          <div style={{ fontSize: "10px", color: "#B7A6A6", textTransform: "uppercase", letterSpacing: "0.1em" }}>Weight</div>
                          <div style={{ fontSize: "13px", color: section.color, fontWeight: "700", marginTop: "2px" }}>{ex.weight}</div>
                        </div>
                      </div>
                      <div style={{ background: "#FBF6F3", borderRadius: "12px", padding: "12px" }}>
                        <div style={{ fontSize: "10px", color: "#B7A6A6", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Form Cue</div>
                        <div style={{ fontSize: "13px", color: "#6b5d60", lineHeight: "1.65" }}>{ex.cue}</div>
                      </div>
                      <div style={{ background: `${section.color}12`, borderLeft: `2px solid ${section.color}`, borderRadius: "0 10px 10px 0", padding: "10px 12px" }}>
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
