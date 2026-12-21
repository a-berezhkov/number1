import CharactersAPI from "../api/CharactersAPI";

function Character({ character, setCharacters }) {
  const onDeleteHandler = async () => {
    if (confirm("Are you shure?")) {
      // 1. Удалить на беке
      const data = await CharactersAPI.deleteCharacters(character.id);
      if (data.id) {
        // 2. Удалить из состояния
        setCharacters((prev) => prev.filter((el) => el.id !== character.id));
      }
    }
  };

  return (
    <>
      <h2>{character.name}</h2>
      <button onClick={onDeleteHandler}>Delete</button>
    </>
  );
}

export default Character;
