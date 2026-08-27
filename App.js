import React, { useState } from "react";
import HomeScreen from "./src/screens/HomeScreen";
import CameraScreen from "./src/screens/CameraScreen";
import PreviewScreen from "./src/screens/PreviewScreen";

export default function App() {
  const [tela, setTela] = useState("home"); // "home" | "camera" | "preview"
  const [photo, setPhoto] = useState(null);
  const [coords, setCoords] = useState(null);

  function handleCaptured(pic, loc) {
    setPhoto(pic);
    setCoords(loc);
    setTela("preview");
  }

  if (tela === "home") {
    return <HomeScreen onStart={() => setTela("camera")} />;
  }

  if (tela === "camera") {
    return <CameraScreen onCaptured={handleCaptured} />;
  }

  return (
    <PreviewScreen
      photo={photo}
      coords={coords}
      onRetake={() => setTela("camera")}
      onHome={() => setTela("home")}
    />
  );
}