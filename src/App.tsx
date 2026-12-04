import { use, useState } from 'react';
import './App.css';


function CharacterForm() {
  const [characterFormData, setFormData] = useState({
    characterName: "",
    characterRace: "",
    characterClass: "",
    level: "",
    characterDesc: "",
    publicChar: true
  });

  const [submittedCharacter, setSubmittedCharacter] = useState<any>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const {name, value} = event.target;
    console.log(event.target.value);
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }
    console.log("Formularz został wysłany!");
    console.log(characterFormData);

    setSubmittedCharacter(characterFormData);
  }

  function validateForm() {
    if (characterFormData.characterName.trim().length < 3 || characterFormData.characterName.trim().length > 20) {
      return false;
    }
    if (characterFormData.characterRace == "" || characterFormData.characterClass == "") {
      return false;
    }
    if (characterFormData.characterDesc.length > 200) {
      return false;
    }
    const level = Number(characterFormData.level);
    if (!Number.isInteger(level) || level < 1 || level > 100 || characterFormData.level === "") {
      return false;
    }
    return true;
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <label htmlFor="characterName">Character Name: </label>
      <input type="text" name="characterName" id="characterName" maxLength={20} 
        value={characterFormData.characterName} onChange={handleChange}/><br/>

      <label htmlFor="characterRace">Character Race: </label>
      <select name="characterRace" id="characterRace" value={characterFormData.characterRace} onChange={handleChange}>
        <option hidden value="">Choose the Race</option>
        <option value="human">Human</option>
        <option value="elf">Elf</option>
        <option value="dwarf">Dwarf</option>
        <option value="orc">Orc</option>
      </select><br />

      <label htmlFor="characterClass">Character Class: </label>
      <select name="characterClass" id="characterClass" value={characterFormData.characterClass} onChange={handleChange}>
        <option hidden value="">Choose the Class</option>
        <option value="warrior">Warrior</option>
        <option value="mage">Mage</option>
        <option value="archer">Archer</option>
      </select><br />

      <label htmlFor="level">Level: </label>
      <input type="number" name="level" id="level" min="1" max="100" value={characterFormData.level} onChange={handleChange}/><br />

      <label htmlFor="descriptionField">Description: </label>
      <textarea id="descriptionField" name="characterDesc" rows={5} maxLength={200} value={characterFormData.characterDesc} onChange={handleChange}/><br />

      <label htmlFor="public">Public Character: </label>
      <input type="checkbox" name="public" id="public" defaultChecked checked={characterFormData.publicChar}/><br />

      <button type="submit">Create Character</button>
    </form>


    {submittedCharacter && (
      <CharacterDisplay characterFormData={submittedCharacter} />
    )}
    </>
  )
  function CharacterDisplay({characterFormData }: any) {
    return (
      <div>
        <h2>{characterFormData.characterName}</h2>
        <h2>{characterFormData.characterRace}</h2>
        <h2>{characterFormData.characterClass}</h2>
        <h2>{characterFormData.level}</h2>
        <h2>{characterFormData.characterDesc}</h2>
        <h2>{characterFormData.publicChar}</h2>
    </div>
    )
  }
}

function App() {
  return (
    <div>
       <CharacterForm />
    </div>
  );
}

export default App
