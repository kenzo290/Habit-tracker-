import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Check
} from "lucide-react";

export default function HabitTracker() {
  const [lang, setLang] = useState("en");
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 0, 1));

  const [showAddHabit, setShowAddHabit] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const [newHabit, setNewHabit] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("✨");

  /* FIX BARU: goals add pakai input nyata */
  const [openGoalAdd, setOpenGoalAdd] = useState(null);
  const [newGoalText, setNewGoalText] = useState("");

  const [habits, setHabits] = useState([
    { id: 1, name: "Wake up at 6", icon: "🌅", completed: {} },
    { id: 2, name: "Cold shower", icon: "❄️", completed: {} },
    { id: 3, name: "Study", icon: "📚", completed: {} },
    { id: 4, name: "Work", icon: "💼", completed: {} },
    { id: 5, name: "Exercise", icon: "🏋️", completed: {} }
  ]);

  const [goals, setGoals] = useState([
    {
      id: 1,
      titleEN: "Weekly Goals",
      titleID: "Target Mingguan",
      items: [
        { text: "Read 10 books", done: false },
        { text: "Run marathon", done: false }
      ]
    },
    {
      id: 2,
      titleEN: "Monthly Goals",
      titleID: "Target Bulanan",
      items: [
        { text: "Make $10k", done: false },
        { text: "Lose 10lbs", done: false }
      ]
    },
    {
      id: 3,
      titleEN: "Annual Goals",
      titleID: "Target Tahunan",
      items: [
        { text: "Buy parents a car", done: false }
      ]
    }
  ]);

  const emojis = [
    "🌅","❄️","📚","💼","🏋️",
    "🚀","💪","🎯","🎵","📱",
    "🧠","🔥","✨","💎","⚡"
  ];

  const txt = {
    en: {
      title: "Monthly Habit Tracker",
      sub: "Track your daily progress and build better habits",
      habits: "My Habits",
      addHabit: "Add new habit...",
      addGoal: "Add new goal...",
      overall: "Overall Completion",
      footer: "Keep building better habits. Small progress is still progress.",
      add: "Add"
    },
    id: {
      title: "Pelacak Habit Bulanan",
      sub: "Pantau progres harian dan bangun kebiasaan lebih baik",
      habits: "Habit Saya",
      addHabit: "Tambah habit baru...",
      addGoal: "Tambah target baru...",
      overall: "Total Progress",
      footer: "Terus bangun kebiasaan baik. Progres kecil tetap progres.",
      add: "Tambah"
    }
  };

  const t = txt[lang];

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getMonthName = () =>
    currentMonth.toLocaleDateString(
      lang === "en" ? "en-US" : "id-ID",
      { month: "long", year: "numeric" }
    );

  const toggleHabit = (habitId, day) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id === habitId) {
          const key = `${currentMonth.getMonth()}-${day}`;
          return {
            ...habit,
            completed: {
              ...habit.completed,
              [key]: !habit.completed[key]
            }
          };
        }
        return habit;
      })
    );
  };

  const addHabit = () => {
    if (!newHabit.trim()) return;

    setHabits([
      ...habits,
      {
        id: Date.now(),
        name: newHabit,
        icon: selectedEmoji,
        completed: {}
      }
    ]);

    setNewHabit("");
    setSelectedEmoji("✨");
    setShowAddHabit(false);
    setShowEmojiPicker(false);
  };

  const toggleGoal = (goalId, index) => {
    setGoals(
      goals.map((goal) => {
        if (goal.id === goalId) {
          const items = [...goal.items];
          items[index].done = !items[index].done;
          return { ...goal, items };
        }
        return goal;
      })
    );
  };

  /* FIX UTAMA */
  const addGoal = (goalId) => {
    if (!newGoalText.trim()) return;

    setGoals(
      goals.map((goal) => {
        if (goal.id === goalId) {
          return {
            ...goal,
            items: [
              ...goal.items,
              { text: newGoalText, done: false }
            ]
          };
        }
        return goal;
      })
    );

    setNewGoalText("");
    setOpenGoalAdd(null);
  };

  const getHabitPercent = (habit) => {
    let done = 0;

    Object.keys(habit.completed).forEach((key) => {
      if (
        key.startsWith(`${currentMonth.getMonth()}-`) &&
        habit.completed[key]
      ) done++;
    });

    return Math.round((done / daysInMonth) * 100);
  };

  const getOverallPercent = () => {
    const total = habits.length * daysInMonth;
    let done = 0;

    habits.forEach((habit) => {
      Object.values(habit.completed).forEach((v) => {
        if (v) done++;
      });
    });

    return total === 0 ? 0 : Math.round((done / total) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-start gap-4 mb-8">
          <div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {t.title}
            </h1>
            <p className="text-slate-400 mt-2">{t.sub}</p>
          </div>

          <button
            onClick={() => setLang(lang === "en" ? "id" : "en")}
            className="bg-yellow-400 text-black font-bold px-4 py-3 rounded-xl"
          >
            {lang === "en" ? "ID" : "EN"}
          </button>
        </div>

        {/* MONTH */}
        <div className="flex items-center justify-between mb-8 bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50">
          <button
            onClick={() =>
              setCurrentMonth(
                new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth() - 1
                )
              )
            }
          >
            <ChevronLeft />
          </button>

          <h2 className="text-3xl font-bold">{getMonthName()}</h2>

          <button
            onClick={() =>
              setCurrentMonth(
                new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth() + 1
                )
              )
            }
          >
            <ChevronRight />
          </button>
        </div>

        {/* OVERALL */}
        <div className="mb-8 bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400">{t.overall}</p>
          <p className="text-5xl font-black text-green-400">
            {getOverallPercent()}%
          </p>
        </div>

        {/* HABITS */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-3xl font-bold">{t.habits}</h3>

            <button
              onClick={() => setShowAddHabit(!showAddHabit)}
              className="bg-blue-500 px-4 py-3 rounded-xl"
            >
              <Plus />
            </button>
          </div>

          {showAddHabit && (
            <div className="mb-6 bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50">
              <div className="flex gap-3 items-center">
                <button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="bg-slate-700 px-4 py-3 rounded-xl text-2xl"
                >
                  {showEmojiPicker ? "^" : selectedEmoji}
                </button>

                <input
                  value={newHabit}
                  onChange={(e) => setNewHabit(e.target.value)}
                  placeholder={t.addHabit}
                  className="flex-1 bg-slate-700 px-4 py-3 rounded-xl"
                />

                <button
                  onClick={addHabit}
                  className="bg-green-500 px-5 py-3 rounded-xl font-bold"
                >
                  {t.add}
                </button>
              </div>

              {showEmojiPicker && (
                <div className="mt-4 flex gap-2 flex-wrap">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => {
                        setSelectedEmoji(emoji);
                        setShowEmojiPicker(false);
                      }}
                      className="bg-slate-700 px-3 py-2 rounded-lg text-2xl"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="overflow-x-auto">
            <div className="flex gap-2 mb-3">
              <div className="w-44"></div>

              {days.map((day) => (
                <div
                  key={day}
                  className="w-8 text-center text-xs text-slate-400"
                >
                  {day}
                </div>
              ))}
            </div>

            {habits.map((habit) => (
              <div
                key={habit.id}
                className="flex gap-2 mb-3 items-center"
              >
                <div className="w-44">
                  <div className="flex gap-2 items-center">
                    <span>{habit.icon}</span>
                    <span>{habit.name}</span>
                  </div>

                  <p className="text-xs text-slate-400 mt-1">
                    {getHabitPercent(habit)}%
                  </p>
                </div>

                {days.map((day) => {
                  const key = `${currentMonth.getMonth()}-${day}`;
                  const done = habit.completed[key];

                  return (
                    <button
                      key={day}
                      onClick={() => toggleHabit(habit.id, day)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        done ? "bg-cyan-500" : "bg-slate-700/50"
                      }`}
                    >
                      {done && <Check size={14} />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* GOALS FIX */}
        <div className="grid md:grid-cols-3 gap-6">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-2xl font-bold">
                  🔥 {lang === "en" ? goal.titleEN : goal.titleID}
                </h4>

                <button
                  onClick={() =>
                    setOpenGoalAdd(
                      openGoalAdd === goal.id ? null : goal.id
                    )
                  }
                  className="bg-blue-500 p-2 rounded-lg"
                >
                  <Plus size={18} />
                </button>
              </div>

              {openGoalAdd === goal.id && (
                <div className="mb-4 flex gap-2">
                  <input
                    value={newGoalText}
                    onChange={(e) => setNewGoalText(e.target.value)}
                    placeholder={t.addGoal}
                    className="flex-1 bg-slate-700 px-4 py-2 rounded-xl"
                  />

                  <button
                    onClick={() => addGoal(goal.id)}
                    className="bg-green-500 px-4 rounded-xl font-bold"
                  >
                    {t.add}
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {goal.items.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => toggleGoal(goal.id, index)}
                    className={`w-full text-left px-4 py-3 rounded-xl ${
                      item.done
                        ? "bg-green-500"
                        : "bg-slate-700/40"
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-slate-400">
          {t.footer} 💪
        </div>
      </div>
    </div>
  );
}