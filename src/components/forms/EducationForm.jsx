import { useState } from "react";

const stylingForTheInputs =
  "rounded-sm bg-gray-100 border border-gray-300 px-2 py-1 focus:outline-blue-400";

class Card {
  constructor(school, degree, startDate, endDate, city, description) {
    this.school = school;
    this.degree = degree;
    this.startDate = startDate;
    this.endDate = endDate;
    this.city = city;
    this.description = description;
  }
}

function AddCardToWeb({ card, onRemove, onEdit }) {
  const month = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const start = new Date(card.startDate);
  const startMonth = month[start.getMonth()];
  const startYear = start.getFullYear();

  const end = new Date(card.endDate);
  const endMonth = month[end.getMonth()];
  const endYear = end.getFullYear();

  return (
    <div className="flex flex-row items-center justify-between p-6 rounded-sm bg-gray-100 border border-gray-300 mb-5">
      <div className="flex flex-col">
        <h1 className="text-[32px] font-bold tracking-tight">{card.school}</h1>
        <div className="flex flex-row">
          {startMonth} {startYear} - {endMonth} {endYear}
        </div>
      </div>

      <div className="flex flex-col items-center gap-5">
        <button
          type="button"
          className="bg-transparent border-0"
          onClick={onRemove}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-7 hover:fill-red-500"
          >
            <path
              fillRule="evenodd"
              d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        <button
          type="button"
          className="bg-transparent border-0"
          onClick={onEdit}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-7 hover:fill-blue-500"
          >
            <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
            <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

const CreateEducationCard = ({ onSave, onCancel, existingCard }) => {
  const [inputData, setInputData] = useState(
    existingCard || {
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      city: "",
      description: "",
    },
  );

  function handleChange(event) {
    setInputData({ ...inputData, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newCard = new Card(
      inputData.school,
      inputData.degree,
      inputData.startDate,
      inputData.endDate,
      inputData.city,
      inputData.description,
    );

    onSave(newCard);
  }

  return (
    <div className="flex flex-col">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="school">School / University:</label>
            <input
              type="text"
              id="school"
              name="school"
              value={inputData.school}
              onChange={handleChange}
              className={stylingForTheInputs}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="degree">Degree:</label>
            <input
              type="text"
              id="degree"
              name="degree"
              value={inputData.degree}
              onChange={handleChange}
              className={stylingForTheInputs}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col">
            <label htmlFor="startDate">Start Date:</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={inputData.startDate}
              onChange={handleChange}
              className={stylingForTheInputs}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="endDate">End Date:</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={inputData.endDate}
              onChange={handleChange}
              className={stylingForTheInputs}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="city">City:</label>
            <input
              type="text"
              id="city"
              name="city"
              value={inputData.city}
              onChange={handleChange}
              className={stylingForTheInputs}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="description">Description:</label>
          <input
            type="text"
            id="description"
            name="description"
            value={inputData.description}
            onChange={handleChange}
            className={stylingForTheInputs}
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            id="save"
            className="bg-green-600 p-2 rounded-lg text-white font-medium w-25 mt-1.5 hover:bg-green-700"
          >
            Save
          </button>
          <button
            type="button"
            id="cancel"
            onClick={onCancel}
            className="bg-red-600 p-2 rounded-lg text-white font-medium w-25 mt-1.5 hover:bg-red-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

function EducationForm({ data, setData }) {
  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  function handleRemove(index) {
    const newList = data.filter((card, i) => i !== index);
    setData(newList);
  }

  function handleEdit(index) {
    setEditingIndex(index);
    setShowForm(true);
  }

  function handleSave(newCard) {
    if (editingIndex !== null) {
      const updatedCards = data.map((card, i) =>
        i === editingIndex ? newCard : card,
      );
      setData(updatedCards);
      setEditingIndex(null);
    } else {
      setData([...data, newCard]);
    }
    setShowForm(false);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingIndex(null);
  }

  return (
    <div className="flex flex-col mb-10">
      <div className="flex flex-col border-b-2 pb-2 mb-4">
        <h2 className="text-xl font-bold">Education</h2>
      </div>

      <div id="content">
        {data.map((card, index) => (
          <AddCardToWeb
            key={index}
            card={card}
            onRemove={() => handleRemove(index)}
            onEdit={() => handleEdit(index)}
          />
        ))}

        {showForm && (
          <CreateEducationCard
            key={editingIndex !== null ? editingIndex : "new"}
            onSave={handleSave}
            onCancel={handleCancel}
            existingCard={
              editingIndex !== null ? data[editingIndex] : undefined
            }
          />
        )}
      </div>

      <div className="flex flex-col items-center">
        <button
          id="addEducation"
          onClick={() => setShowForm(true)}
          className="bg-slate-700 p-2 rounded-lg text-white font-medium w-25 mt-1.5 hover:bg-slate-900 justify-center"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default EducationForm;
