import React, { useState } from "react";
import SavingGoal from "./SavingGoal";

export default function App() {

  function renderContent() {
    return <SavingGoal />;
  }

  return (
    <div className="app">
      <div className="">{renderContent()}</div>
    </div>
  );
}
