import { useState, useEffect } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Goals() {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  

const [goals, setGoals] = useState([]);

  const createGoal = async (e) => {
    e.preventDefault();
    console.log("Create Goal Clicked");

    try {
      const token = localStorage.getItem("token");
      console.log({
  title,
  targetAmount,
});

      await API.post(
        "/goals",
        {
          title,
          targetAmount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

     toast.success("Goal Created 🎯");
      fetchGoals();
      setTitle("");
      setTargetAmount("");
    } catch (error) {
      console.log(error);
    }
  };
  const fetchGoals = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.get("/goals", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setGoals(res.data);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchGoals();
}, []);

  return (
     <div className="flex min-h-screen bg-slate-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="p-8">

    
      <h1 className="text-3xl font-bold mb-4">
        Savings Goals
      </h1>

      <form
        onSubmit={createGoal}
        className="flex flex-col gap-4 max-w-md"
      >
        <div className="grid md:grid-cols-2 gap-6 mt-8">

  {goals.map((goal) => {

    const progress = 25; // Temporary until savedAmount is added

    return (

      <div
        key={goal._id}
        className="bg-white rounded-xl shadow p-6"
      >

        <h2 className="text-xl font-bold">
          {goal.title}
        </h2>

        <p className="text-gray-500 mt-2">
          Target: ₹{goal.targetAmount}
        </p>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-4">

          <div
            className="bg-green-600 h-3 rounded-full"
            style={{
              width: `${progress}%`,
            }}
          ></div>

        </div>

        <p className="mt-2 text-sm">
          {progress}% Completed
        </p>

      </div>

    );

  })}

</div>
        <input
          className="border p-2"
          placeholder="Goal Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Target Amount"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
        />

        <button
          className="bg-green-600 text-white p-2 rounded"
          type="submit"
        >
          Create Goal
        </button>
      </form>
    </div>
    </div>
    </div>
  );
}

export default Goals;