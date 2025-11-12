import React from "react";
import './styles/global.css';
import LoginScreen from "./screen/LoginScreen";

function App() {
  return (
    <div
      style={{
        maxWidth: "var(--default-width)",
        height: "100vh",
        backgroundColor: "var(--black)",
        margin: "0 auto",
      }}
    >
      <SettingScreen />
    </div>
  );
}

export default App;
