import React from "react";

export const Badge = ({ children, color = "red", className = "" }) => {
  let bgColor = "bg-red-500 text-white";
  if (color === "green") bgColor = "bg-green-500 text-white";
  if (color === "blue") bgColor = "bg-blue-500 text-white";
  if (color === "yellow") bgColor = "bg-yellow-500 text-black";

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-semibold ${bgColor} ${className}`}
    >
      {children}
    </span>
  );
};
