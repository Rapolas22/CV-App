import { useState } from "react";

class Language {
  constructor(language) {
    this.language = language;
  }
}

function AddLanguageToWeb({ lang, remove }) {
  return (
    <div className="flex flex-row flex-wrap">
      <div>
        <button
          id="languageBtn"
          type="button"
          onClick={remove}
          className="bg-slate-700 px-5 py-2 text-center text-white font-medium rounded-sm hover:bg-red-500"
        >
          {lang.language}
        </button>
      </div>
    </div>
  );
}

function LanguagesForm({ langPreview, setLangPrev }) {
  function SetNewLanguages(language) {
    setLangPrev([...langPreview, language]);
  }

  function handleRemove(index) {
    const newList = langPreview.filter((item, i) => i !== index);
    setLangPrev(newList);
  }

  function KeyDownOperation(event) {
    if (event.keyCode === 13) {
      const language = new Language(event.target.value);
      SetNewLanguages(language);
      event.target.value = "";
    }
  }
  return (
    <div className="flex flex-col">
      <div className="flex flex-col border-b-2 pb-2 mb-4">
        <h2 className="text-xl font-bold">Languages</h2>
      </div>

      <div>
        <input
          type="text"
          className="rounded-sm bg-gray-100 border border-gray-300 focus: outline-blue-500"
          onKeyDown={KeyDownOperation}
        />
      </div>

      <div id="content" className="flex flex-row flex-wrap gap-4 mt-2.5">
        {langPreview.map((language, index) =>
          language.language !== "" ? (
            <AddLanguageToWeb
              key={index}
              lang={language}
              remove={() => handleRemove(index)}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}

export default LanguagesForm;
