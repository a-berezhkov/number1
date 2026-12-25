import { useContext} from "react";
import CharactersList from "../../entities/characters/ui/CharactersList";
import { CharactersContext } from "../../app/context/CharactersContext";

function CharactersPage() {
  const { characters, error, loading, setCharacters} = useContext(CharactersContext);

  if (!characters) return <div>Не данных</div>;
  if (error) return <div>{error} </div>;

  return (
    <div>
      {loading ? (
        <h2>Loading....</h2>
      ) : (
        <CharactersList characters={characters} setCharacters={setCharacters} />
      )}
    </div>
  );
}

export default CharactersPage;
