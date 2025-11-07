// src/components/ui/Alert.jsx
import React from "react";

export const Alert = ({ children, type = "info", className }) => {
  let bgColor = "bg-blue-100 text-blue-800";

  if (type === "error") bgColor = "bg-red-100 text-red-800";
  if (type === "success") bgColor = "bg-green-100 text-green-800";
  if (type === "warning") bgColor = "bg-yellow-100 text-yellow-800";

  return (
    <div className={`p-4 rounded-md ${bgColor} ${className || ""}`}>
      {children}
    </div>
  );
};

export const AlertDescription = ({ children, className }) => {
  return <p className={`text-sm ${className || ""}`}>{children}</p>;
};
