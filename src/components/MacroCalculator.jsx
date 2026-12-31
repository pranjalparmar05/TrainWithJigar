import { useMemo, useState } from 'react';

const GOALS = [
  { id: 'cut', label: 'Fat Loss', calDelta: -450, proteinMult: 2.2 },
  { id: 'maintain', label: 'Recomp', calDelta: 0, proteinMult: 2.0 },
  { id: 'bulk', label: 'Lean Muscle', calDelta: 300, proteinMult: 2.0 },
];

export default function MacroCalculator() {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(27);
  const [weight, setWeight] = useState(74);
  const [height, setHeight] = useState(175);
  const [activity, setActivity] = useState(1.55);
  const [goalId, setGoalId] = useState('cut');

  const results = useMemo(() => {
    const safeWeight = Math.max(35, Number(weight) || 70);
    const safeHeight = Math.max(120, Number(height) || 170);
    const safeAge = Math.max(15, Number(age) || 25);

    const bmrBase = 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge;
    const bmr = gender === 'male' ? bmrBase + 5 : bmrBase - 161;
    const tdee = bmr * Number(activity);

    const goal = GOALS.find((g) => g.id === goalId) ?? GOALS[0];
    const targetCalories = Math.max(1200, Math.round(tdee + goal.calDelta));

    const proteinGrams = Math.round(safeWeight * goal.proteinMult);
    const fatGrams = Math.round((targetCalories * 0.25) / 9);
    const remainingCals = Math.max(0, targetCalories - proteinGrams * 4 - fatGrams * 9);
    const carbGrams = Math.round(remainingCals / 4);

    const totalMacroCals = proteinGrams * 4 + carbGrams * 4 + fatGrams * 9 || 1;
    const proteinPct = Math.round(((proteinGrams * 4) / totalMacroCals) * 100);
    const carbPct = Math.round(((carbGrams * 4) / totalMacroCals) * 100);
    const fatPct = Math.max(0, 100 - proteinPct - carbPct);

    return {
      targetCalories,
      proteinGrams,
      carbGrams,
      fatGrams,
      proteinPct,
      carbPct,
      fatPct,
    };
  }, [gender, age, weight, height, activity, goalId]);

  return (
    <section id="calculator" className="section calculator-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Precision Fueling</div>
          <h2 className="section-title">Daily Macro &amp; Calorie Estimator</h2>
          <p className="section-subtitle">
            Dial in your starting targets using Jigar&apos;s coaching formula before your first session.
          </p>
        </div>

        <div className="calculator-wrapper">
          <div className="calc-form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="calc-gender">Gender</label>
              <select
                id="calc-gender"
                className="form-select"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-age">Age (yrs)</label>
              <input
                id="calc-age"
                type="number"
                min="16"
                max="80"
                className="form-input"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-weight">Weight (kg)</label>
              <input
                id="calc-weight"
                type="number"
                min="35"
                max="200"
                className="form-input"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-height">Height (cm)</label>
              <input
                id="calc-height"
                type="number"
                min="120"
                max="230"
                className="form-input"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            <div className="form-group full">
              <label className="form-label" htmlFor="calc-activity">Weekly Training &amp; Activity</label>
              <select
                id="calc-activity"
                className="form-select"
                value={activity}
                onChange={(e) => setActivity(Number(e.target.value))}
              >
                <option value={1.2}>Sedentary (Desk job, minimal exercise)</option>
                <option value={1.375}>Lightly Active (1–2 workouts / week)</option>
                <option value={1.55}>Moderately Active (3–4 workouts / week)</option>
                <option value={1.725}>Very Active (5–6 intense sessions / week)</option>
              </select>
            </div>

            <div className="form-group full">
              <span className="form-label">Primary Goal</span>
              <div className="goal-pills">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`goal-pill ${goalId === g.id ? 'active' : ''}`}
                    onClick={() => setGoalId(g.id)}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="calc-output">
            <div className="calories-hero">
              <div className="calories-label">Recommended Daily Intake</div>
              <div className="calories-value">{results.targetCalories.toLocaleString()}</div>
              <div className="calories-label">kcal / day</div>
            </div>

            <div className="macros-grid">
              <div className="macro-box">
                <div className="macro-grams" style={{ color: 'var(--accent)' }}>
                  {results.proteinGrams}g
                </div>
                <div className="macro-name">Protein ({results.proteinPct}%)</div>
              </div>
              <div className="macro-box">
                <div className="macro-grams" style={{ color: '#38bdf8' }}>
                  {results.carbGrams}g
                </div>
                <div className="macro-name">Carbs ({results.carbPct}%)</div>
              </div>
              <div className="macro-box">
                <div className="macro-grams" style={{ color: 'var(--amber)' }}>
                  {results.fatGrams}g
                </div>
                <div className="macro-name">Fats ({results.fatPct}%)</div>
              </div>
            </div>

            <div>
              <div className="macro-bar" aria-label="Macro calorie split">
                <div className="macro-bar-p" style={{ width: `${results.proteinPct}%` }} />
                <div className="macro-bar-c" style={{ width: `${results.carbPct}%` }} />
                <div className="macro-bar-f" style={{ width: `${results.fatPct}%` }} />
              </div>
            </div>

            <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
              Get a Custom Meal Plan from Jigar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
