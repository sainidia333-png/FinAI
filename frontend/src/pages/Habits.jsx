import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Habits() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    fetchHabits();

  }, []);

  const fetchHabits = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/habits", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setHabits(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const completeHabit = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.patch(
        `/habits/${id}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchHabits();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="p-8">
      

      <h1 className="text-3xl font-bold mb-6">
        🔥 Habits
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {habits.map((habit) => (
          <div
            key={habit._id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-xl font-bold">
              {habit.name}
            </h2>

            <p className="text-gray-500">
              Frequency: {habit.frequency}
            </p>

            <p className="mt-2">
              🔥 Streak: {habit.streak}
            </p>

            <button
              onClick={() => completeHabit(habit._id)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
              Complete Today
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
    </div>
  );
}

export default Habits;