import React from "react";

export function Tabs({ children }) {
  return <div className="tabs">{children}</div>;
}

export function TabsList({ children }) {
  return <div className="tabs-list flex border-b">{children}</div>;
}

export function TabsTrigger({ children, ...props }) {
  return (
    <button {...props} className="tabs-trigger px-4 py-2 -mb-px border-b-2 border-transparent hover:border-blue-500">
      {children}
    </button>
  );
}

export function TabsContent({ children }) {
  return <div className="tabs-content p-4">{children}</div>;
}
