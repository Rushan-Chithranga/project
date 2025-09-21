import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const TaskSummary = () => {
  const { date } = useParams();
  const [tasks, setTasks] = useState([]);

  const today = new Date();
  const selectedDate = new Date(date);
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);

  const allowEdit = selectedDate <= today; // ✅ allow editing only for today or past dates

  useEffect(() => {
    axios
      .get(`http://localhost:5000/tasks/date/${date}`)
      .then((res) => setTasks(res.data.tasks || []))
      .catch(() => setTasks([]));
  }, [date]);

  const toggleComplete = async (taskId, currentStatus) => {
    if (!allowEdit) return; // prevent update on future dates

    try {
      await axios.put(`http://localhost:5000/tasks/${taskId}`, {
        isCompleted: !currentStatus,
      });
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, isCompleted: !currentStatus } : task
        )
      );
    } catch (err) {
      console.error("Failed to update task status", err);
    }
  };

  const completedCount = tasks.filter((task) => task.isCompleted).length;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-green-700">
        Task Summary for {date}
      </h2>

      {tasks.length === 0 ? (
        <p>No tasks found for this date.</p>
      ) : (
        <>
          <ul className="space-y-3 mb-4">
            {tasks.map((task) => (
              <li
                key={task._id}
                className={`p-3 rounded border flex items-center justify-between ${
                  task.isCompleted
                    ? "bg-green-100 border-green-300"
                    : "bg-red-100 border-red-300"
                }`}
              >
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => toggleComplete(task._id, task.isCompleted)}
                    disabled={!allowEdit} // ❌ disable if future date
                    className="mr-3"
                  />
                  <span>
                    <strong>{task.taskName}</strong> ({task.taskType}) —{" "}
                    {task.isCompleted ? "✅ Completed" : "❌ Pending"}
                  </span>
                </label>
              </li>
            ))}
          </ul>

          <p className="font-medium mb-2">
            ✅ Completed: {completedCount} / {tasks.length}
          </p>

          {!allowEdit && (
            <p className="text-sm text-gray-500 italic">
              You can only tick tasks for today or previous days.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default TaskSummary;
