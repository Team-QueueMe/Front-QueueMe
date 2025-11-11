import React from "react";

import LoginScreen from "./screen/LoginScreen";
import CommunityScreen from "./screen/CommunityScreen";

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
      <CommunityScreen />
    </div>
  );
}

export default App;
