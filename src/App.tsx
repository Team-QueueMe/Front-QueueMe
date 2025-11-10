import React from "react";

import LoginScreen from "./screen/LoginScreen";

import { colors } from "./styles/color";

function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: colors["gray-800"],
        boxSizing: "border-box",
      }}
    >
      <LoginScreen />
    </div>
  );
}

export default App;
