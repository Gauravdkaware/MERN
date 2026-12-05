import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";

const App = () => {
  return (
    <>
      <BrowserRouter>
        {/* <NavBar /> */}
        <Routes>
          <Route path="/" element={<ProjectList />}></Route>
          <Route path="/projects/add" element={<ProjectForm />}></Route>
          <Route path="/projects/edit/:id" element={<ProjectForm />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
