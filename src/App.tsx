import React from "react";

import LoginScreen from "./screen/LoginScreen";
import CommunityScreen from "./screen/CommunityScreen";
import SettingScreen from "./screen/SettingScreen";

function App() {
  return (
    <div
      style={{
        maxWidth: "var(--default-width)",
        height: "100vh",
        backgroundColor: "var(--gray-800)",
        margin: "0 auto",
      }}
    >
      <SettingScreen />
    </div>
  );
}

export default App;
