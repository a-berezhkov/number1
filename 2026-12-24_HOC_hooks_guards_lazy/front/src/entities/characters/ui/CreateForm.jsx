import { useForm } from "react-hook-form";
import CharactersAPI from "../api/CharactersAPI";
import { useContext } from "react";
import { CharactersContext } from "../../../app/context/CharactersContext";
import { useNavigate } from "react-router";

function CreateForm() {
  const { setCharacters } = useContext(CharactersContext);

  const navigate = useNavigate();

  const {
    register, //register() - поля и валидация
    handleSubmit, // - обработчик отправки формы
    formState: { errors }, // состояния ( в наше случае ошибки )
    reset,
  } = useForm({
    defaultValues: { name: "" }, // email = ""
  });

  console.log(errors);

  const onSubmit = async (data) => {
    const result = await CharactersAPI.createCharacters(data);
    setCharacters((prev) => [...prev, result]);
    reset();
    navigate("/characters");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        aria-invalid={errors.name ? "true" : "false"}
        {...register("name", { required: "Name is required" })}
      />
      {errors.name && <p role="alert">{errors.name.message}</p>}

      <label htmlFor="home">Home</label>
      <input
        id="home"
        type="text"
        aria-invalid={errors.home ? "true" : "false"}
        {...register("home", { required: "Home is required" })}
      />
      {errors.home && <p role="alert">{errors.home.message}</p>}

      <label htmlFor="hobby">Hobby</label>
      <input
        id="hobby"
        type="text"
        aria-invalid={errors.hobby ? "true" : "false"}
        {...register("hobby", { required: "Home is required" })}
      />
      {errors.hobby && <p role="alert">{errors.hobby.message}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}

export default CreateForm;
