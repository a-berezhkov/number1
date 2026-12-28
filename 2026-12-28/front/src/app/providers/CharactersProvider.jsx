import { useEffect, useState } from "react";
import CharactersAPI from "../../entities/characters/api/CharactersAPI";
import { CharactersContext } from "../context/CharactersContext";

function CharactersProvider({ children }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    CharactersAPI.getCharacters()
      .then((data) => {
        setCharacters(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
      });
  }, []);

  const value = {
    characters,
    setCharacters,
    loading,
    error,
  };

  return <CharactersContext value={value}>{children}</CharactersContext>;
}

export default CharactersProvider;
