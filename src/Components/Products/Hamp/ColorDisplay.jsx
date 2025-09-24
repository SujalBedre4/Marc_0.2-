
import React from "react";

const ColorDisplay = ({ colors }) => {
 
  const getColorValue = (colorName) => {
    const colorMap = {
      red: "#ef4444",
      blue: "#3b82f6",
      green: "#10b981",
      yellow: "#f59e0b",
      purple: "#8b5cf6",
      orange: "#f97316",
      pink: "#ec4899",
      black: "#000000",
      white: "#ffffff",
      gray: "#6b7280",
      grey: "#6b7280",
      brown: "#92400e",
      navy: "#1e40af",
      teal: "#0d9488",
      cyan: "#06b6d4",
      lime: "#65a30d",
      emerald: "#059669",
      rose: "#f43f5e",
      fuchsia: "#d946ef",
      violet: "#7c3aed",
      indigo: "#6366f1",
      sky: "#0ea5e9",
      amber: "#f59e0b",
      stone: "#78716c",
      neutral: "#737373",
      zinc: "#71717a",
      slate: "#64748b",
    };

    return colorMap[colorName.toLowerCase()] || colorName;
  };

  return (
    <div className="flex flex-wrap gap-3">
      {colors.map((color, index) => (
        <div
          key={color}
          className="flex items-center space-x-2 text-sm text-gray-700 px-3 py-2 bg-gray-50 rounded-full border hover:bg-gray-100 transition-colors cursor-pointer"
        >
          {/* Color circle indicator */}
          <div
            className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0"
            style={{
              backgroundColor: getColorValue(color),
              borderColor:
                color.toLowerCase() === "white" ? "#d1d5db" : "transparent",
            }}
          ></div>

          {/* Color name */}
          <span className="capitalize font-medium">{color}</span>
        </div>
      ))}
    </div>
  );
};

export default ColorDisplay;
