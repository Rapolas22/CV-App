import { useState } from "react";
import Header from "./header";
import PersonalInfo from "./components/forms/PersonalInfoForm";
import EducationForm from "./components/forms/EducationForm";
import ExperienceForm from "./components/forms/ExperienceForm";
import LanguagesForm from "./components/forms/LanguagesForm";
import GetCorrectDateFormat from "./DateFormatting";

import "./App.css";

function App() {
  const [photoPreview, setPhotoPreview] = useState(null);
  const [languagesPreview, setLanguagesPreview] = useState([]);
  const [personData, setPersonData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    occupation: "",
    linkedIn: "",
    portfolio: "",
    about: "",
  });
  const [educationData, setEducationData] = useState([]);
  const [employmentData, setEmploymentData] = useState([]);

  return (
    <div className="flex min-h-screen gap-4 p-4 bg-gray-100">
      <div className="flex-1 bg-white rounded-xl shadow-lg overflow-y-auto ">
        <div className="mx-20 my-10">
          <Header />
          <PersonalInfo
            onPhotoChange={setPhotoPreview}
            personData={personData}
            setPersonData={setPersonData}
          />
          <EducationForm data={educationData} setData={setEducationData} />
          <ExperienceForm data={employmentData} setData={setEmploymentData} />
          <LanguagesForm
            langPreview={languagesPreview}
            setLangPrev={setLanguagesPreview}
          />
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-lg overflow-hidden flex">
        <div className="bg-slate-700 text-white w-1/3 p-6 flex flex-col">
          <div
            id="image"
            className="bg-gray-50 w-60 h-60 rounded-full items-center mb-8 overflow-hidden"
          >
            {photoPreview && (
              <img
                src={photoPreview}
                alt="profile"
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div>
            <div className="flex flex-col border-b-2 pb-2 mb-4">
              <h2 className="text-xl font-bold">Contacts</h2>
            </div>
            <div id="contactInfo">
              <h4 className="font-bold">Address</h4>
              <p className="text-[12px]">
                {personData.address !== "" ? personData.address : ""}
              </p>
              <h4 className="font-bold">Phone</h4>
              <p className="text-[12px]">
                {personData.phone !== "" ? personData.phone : ""}
              </p>
              <h4 className="font-bold">Email</h4>
              <p className="text-[12px]">
                {personData.email !== "" ? personData.email : ""}
              </p>
              <h4 className="font-bold">LinkedIn</h4>
              <p className="text-[12px]">
                {personData.linkedin !== "" ? personData.linkedin : ""}
              </p>
              <h4 className="font-bold">Portfolio</h4>
              <p className="text-[12px]">
                {personData.portfolio !== "" ? personData.portfolio : ""}
              </p>
            </div>
          </div>

          <div>
            <div className="flex flex-col border-b-2 pb-2 mb-4">
              <h2 className="text-xl font-bold">Languages</h2>
            </div>
            <div id="languagesInfo">
              {languagesPreview.map((lang, index) => (
                <p key={index}>{lang.language}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Right side section */}
        <div id="rightSide" className="w-full overflow-clip ">
          <div className="p-6">
            <h1 className="font-bold text-5xl tracking-tight mb-3">
              {personData.firstName + " " + personData.lastName}
            </h1>
            <h4 className="text-[20px] tracking-wider mb-3">
              {personData.occupation}
            </h4>
            <p>{personData.about}</p>

            <div className="flex flex-col">
              <div className="flex flex-col border-b-2 pb-2 mb-4">
                <h2 className="text-xl font-bold">Education</h2>
              </div>
              <div id="educationInfo" className="flex flex-col gap-2">
                {educationData.map((edu, index) => (
                  <div key={index}>
                    <div className="flex justify-between">
                      <h1 className="font-bold">{edu.school}</h1>
                      <h6>{GetCorrectDateFormat(edu)}</h6>
                    </div>
                    <h4>{edu.city}</h4>
                    <p className="text-sm text-gray-600">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-col border-b-2 pb-2 mb-4">
                <h2 className="text-xl font-bold">Employment</h2>
              </div>
              <div id="employmentInfo">
                {employmentData.map((emp, index) => (
                  <div key={index}>
                    <div className="flex justify-between">
                      <h1 className="font-bold">{emp.role}</h1>
                      <h6>{GetCorrectDateFormat(emp)}</h6>
                    </div>
                    <h4>{emp.employer}</h4>
                    <p className="text-sm text-gray-600">{emp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
