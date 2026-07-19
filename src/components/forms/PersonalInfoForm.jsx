import { useState } from "react";

const stylingForTheInputs =
  "w-full rounded-sm bg-gray-100 border border-gray-300 px-2 py-1 focus:outline-blue-400";

function PersonalInfo({ onPhotoChange, personData, setPersonData }) {
  function handleChange() {
    setPersonData({ ...personData, [event.target.name]: event.target.value });
  }

  function handleFileChange(event) {
    const file = event.target.files[0];
    const previewUrl = URL.createObjectURL(file);
    onPhotoChange(previewUrl);
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-col border-b-2 pb-2 mb-4">
        <h2 className="text-xl font-bold">Personal Details</h2>
      </div>

      <form className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label htmlFor="firstName">First name:</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={personData.firstName}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="lastName">Last name:</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={personData.lastName}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="phone">Phone:</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={personData.phone}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={personData.email}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="address">Address:</label>
          <input
            type="text"
            id="address"
            name="address"
            value={personData.address}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="occupation">Occupation:</label>
          <input
            type="text"
            id="occupation"
            name="occupation"
            value={personData.occupation}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="linkedin">Linkedin:</label>
          <input
            type="text"
            id="linkedin"
            name="linkedin"
            value={personData.linkedin}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="portfolio">Portfolio:</label>
          <input
            type="text"
            id="portfolio"
            name="portfolio"
            value={personData.portfolio}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>

        <div className="flex flex-col col-span-2">
          <label htmlFor="about">About:</label>
          <textarea
            id="about"
            name="about"
            rows="4"
            value={personData.about}
            onChange={handleChange}
            className="w-full rounded-sm bg-gray-100 border border-gray-300 px-2 py-1 focus:outline-blue-400"
          />
        </div>
      </form>

      <div className="flex flex-col justify-center items-center mt-5 mb-10">
        <p>Profile picture:</p>
        <label
          htmlFor="photos"
          className="bg-slate-700 p-2 rounded-lg text-white font-medium w-25 mt-1.5 hover:bg-slate-900 cursor-pointer"
        >
          Choose File
        </label>
        <input
          type="file"
          name="photo"
          id="photos"
          className="hidden"
          onChange={handleFileChange}
          accept="image/*"
        />
      </div>
    </div>
  );
}

export default PersonalInfo;
