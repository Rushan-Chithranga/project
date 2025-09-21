import React, { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import './TaskCalendar.css'; // Your custom CSS
import { useNavigate } from "react-router-dom";

const TaskCalendar = () => {
  const navigate = useNavigate();
  const [date] = useState(new Date());

  const handleDateClick = (selectedDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    const formattedDate = selectedDate.toISOString().split("T")[0];

    if (selectedDate < today) {
      alert("Showing summary for past date.");
      navigate(`/task-summary/${formattedDate}`);
    } else {
      navigate(`/add-task/${formattedDate}`);
    }
  };

  // Add class for past days
  const tileClassName = ({ date: tileDate, view }) => {
    if (view === "month") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      tileDate.setHours(0, 0, 0, 0);
      if (tileDate < today) {
        return 'past-day';  // CSS class for gray background
      }
    }
    return null;
  };

  return (
    <div className="calendar-container">
      <h2 className="calendar-title">📅 Select a Date</h2>
      <Calendar
        onClickDay={handleDateClick}
        value={date}
        className="calendar"
        tileClassName={tileClassName}
      />
    </div>
  );
};

export default TaskCalendar;
