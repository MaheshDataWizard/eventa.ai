import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./components/Login";
import CreateEvent from "./dashboard/CreateEvent";
import UploadPhotos from "./dashboard/UploadPhotos";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/upload-photos" element={<UploadPhotos />} />
      </Routes>
    </div>
  );
};

export default App;
