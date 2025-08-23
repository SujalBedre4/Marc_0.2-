import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Fetch data or initialize with sample data
    setData([
      { id: 1, name: "Item 1", value: "Value 1" },
      { id: 2, name: "Item 2", value: "Value 2" },
      { id: 3, name: "Item 3", value: "Value 3" },
    ]);
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>
      <div className="dashboard-content">
        {data.map((item) => (
          <div key={item.id} className="dashboard-item">
            <h2>{item.name}</h2>
            <p>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
