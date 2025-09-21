import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const AddTask = () => {
  const { date } = useParams();
  const [tasks, setTasks] = useState([]);
  const [taskData, setTaskData] = useState({
    taskName: '',
    dueDate: date,
    expectedCompletionDate: date,
    isCompleted: false,
    taskType: 'Irrigation'
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/tasks/date/${date}`)
      .then(res => setTasks(res.data.tasks || []))
      .catch(() => setTasks([]));
  }, [date]);

  const handleChange = (e) => {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/tasks', taskData);
      setTaskData(prev => ({ ...prev, taskName: '' }));
      const res = await axios.get(`http://localhost:5000/tasks/date/${date}`);
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error("Failed to add task", err);
    }
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-lg font-bold mb-4">Add Task for {date}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="taskName"
          placeholder="Task name"
          value={taskData.taskName}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3 rounded"
        />
        <select
          name="taskType"
          value={taskData.taskType}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        >
          <option value="Irrigation">Irrigation</option>
          <option value="Fertilizing">Fertilizing</option>
          <option value="Harvesting">Harvesting</option>
          <option value="Planting">Planting</option>
        </select>
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
