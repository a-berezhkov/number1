import { useForm } from "react-hook-form";
import CharactersAPI from "../api/CharactersAPI";
import { useContext } from "react";
import { CharactersContext } from "../../../app/context/CharactersContext";
import { useNavigate } from "react-router";
import { useActionState } from "react";
import { useEffect } from "react";

function CreateForm() {
  const { setCharacters } = useContext(CharactersContext);

  const navigate = useNavigate();

  const createCharacterAction = async (prevState, formData) => {
    const data = {
      name: formData.get("name")?.trim(),
      home: formData.get("home")?.trim(),
      hobby: formData.get("hobby").trim(),
    };

    if (!data.name || !data.home) return;

    try {
      const result = await CharactersAPI.createCharacters(data);

      return { error: null, created: result };
    } catch (err) {
      return { error: err.response?.data?.error ?? "Что-то пошло не так" };
    }
  };

  const [state, formAction, isPending] = useActionState(createCharacterAction, {
    errors: null,
  });

  useEffect(() => {
    if (state.created) {
      setCharacters((prev) => [...prev, state.created]);
     // navigate("/characters");
    }
  }, [state.created]);

  if (isPending) return <h2>Загрузка .... </h2>;

  return (
    <form action={formAction}>
      {state.error && <p>{state.error}</p>}

      <label htmlFor="name">Name</label>
      <input name="name" id="name" type="text" />

      <label htmlFor="home">Home</label>
      <input name="home" id="home" type="text" />

      <label htmlFor="hobby">Hobby</label>
      <input name="hobby" id="hobby" type="text" />

      <button type="submit">Submit</button>
    </form>
  );
}

export default CreateForm;
