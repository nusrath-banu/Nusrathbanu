import React from "react";

interface WorkspaceLayoutProps {
  primary: React.ReactNode;
  secondary: React.ReactNode;
}

const WorkspaceLayout = ({ primary, secondary }: WorkspaceLayoutProps) => {
  return (
    <div className="flex flex-1 gap-3 p-3">
      <main className="flex-[7] min-w-0">{primary}</main>
      <aside className="flex-[3] min-w-0">{secondary}</aside>
    </div>
  );
};

export default WorkspaceLayout;
