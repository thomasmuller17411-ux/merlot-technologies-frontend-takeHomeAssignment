import React, { useState } from "react";
import SavingGoal from "./SavingGoal";
import Header from "./Header";
import Title from "./Title";

export default function App() {
  function renderContent() {
    return <SavingGoal />;
  }

  return (
    <div className="app">
      <Header />
      <Title />
      <div className="layout">{renderContent()}</div>
    </div>
  );
}
