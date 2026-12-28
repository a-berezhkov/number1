import Character from "./Character";

function CharactersList({ characters, setCharacters }) {
  return (
    <div>
      {characters.map((character) => (
        <div key={character.id}>
          <Character character={character} setCharacters={setCharacters} />
        </div>
      ))}
    </div>
  );
}

export default CharactersList;
