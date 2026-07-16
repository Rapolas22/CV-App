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

function AddCardToWeb({ card }) {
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
    <div className="flex flex-col p-6 rounded-sm bg-gray-100 border border-gray-300 mb-5">
      <h1 class="mb-0 text-[32px] font-bold tracking-tight ">{card.school}</h1>
      <div>
        {startMonth} {startYear} - {endMonth} {endYear}
      </div>
    </div>
  );
}

const CreateEducationCard = ({ onSave, onCancel }) => {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const newCard = new Card(
      formData.get("schoolType"),
      formData.get("degree"),
      formData.get("startDate"),
      formData.get("endDate"),
      formData.get("city"),
      formData.get("description"),
    );

    onSave(newCard);
  }

  return (
    <div className="flex flex-col">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="schoolType">School / University:</label>
            <input
              type="text"
              id="schoolType"
              name="schoolType"
              className={stylingForTheInputs}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="degree">Degree:</label>
            <input
              type="text"
              id="degree"
              name="degree"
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
              className={stylingForTheInputs}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="endDate">End Date:</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              className={stylingForTheInputs}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="city">City:</label>
            <input
              type="text"
              id="city"
              name="city"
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

function EducationForm() {
  const [showForm, setShowForm] = useState(false);
  const [cards, setCards] = useState([]);

  function handleSave(newCard) {
    setCards([...cards, newCard]);
    setShowForm(false);
  }

  function handleCancel() {
    setShowForm(false);
  }

  return (
    <div className="flex flex-col mb-10">
      <div className="flex flex-col border-b-2 pb-2 mb-4">
        <h2 className="text-xl font-bold">Education</h2>
      </div>

      <div id="content">
        {cards.map((card, index) => (
          <AddCardToWeb key={index} card={card} />
        ))}

        {showForm && (
          <CreateEducationCard onSave={handleSave} onCancel={handleCancel} />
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
