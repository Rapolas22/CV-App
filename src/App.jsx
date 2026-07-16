import { useState } from "react";
import Header from "./header";
import PersonalInfo from "./components/forms/PersonalInfoForm";
import EducationForm from "./components/forms/EducationForm";
import ExperienceForm from "./components/forms/ExperienceForm";

import "./App.css";

function App() {
  return (
    <div className="flex min-h-screen gap-4 p-4 bg-gray-100">
      <div className="flex-1 bg-white rounded-xl shadow-lg overflow-y-auto">
        <div className="mx-20 my-10">
          <Header />
          <PersonalInfo />
          <EducationForm />
          <ExperienceForm />
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-lg overflow-hidden flex">
        <div className="bg-slate-700 text-white w-1/3 p-6">
          <h3>Contact</h3>
        </div>
        <div className="p-6">
          <h1>Lukas Meyerhoffer</h1>
        </div>
      </div>
    </div>
  );
}

export default App;
