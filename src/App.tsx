import React from "react";

import LoginScreen from "./screen/Login/LoginScreen";
import CommunityScreen from "./screen/Community/CommunityScreen";
import SettingScreen from "./screen/Setting/SettingScreen";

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
