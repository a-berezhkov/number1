import { useContext} from "react";
const  CharactersList = lazy(() => import("../../entities/characters/ui/CharactersList"));
import { CharactersContext } from "../../app/context/CharactersContext";
import { useOptimistic } from "react";
import { lazy } from "react";

function CharactersPage() {
  const { characters, error, loading, setCharacters} = useContext(CharactersContext);

  const [optimisticCharacters, addOptimistic] = useOptimistic(
    characters,
    (list, draft)  => [ ...list, {...draft, id: "temp", sending: true }])
 


  if (!characters) return <div>Не данных</div>;
  if (error) return <div>{error} </div>;

  return (
    <div>
      {loading ? (
        <h2>Loading....</h2>
      ) : (
        <CharactersList characters={optimisticCharacters} setCharacters={setCharacters} />
      )}
    </div>
  );
}

export default CharactersPage;
