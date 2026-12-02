// state = items = []

// action = {
//.    type: "update"  | delete, create, elephant
//     payload: { }.   | id       {}
//}

export default function reducer(state, action) {
  console.log(state, action);
  
  switch (action.type) {
    case "load":
      console.log(action.payload);
      
      return action.payload; // payload = [{}, {} ]

    case "create":
      return [...state, action.payload]; // payload = {}

    case "delete":
      return state.filter((p) => p.id !== action.payload); // payload = id
    case "update":
      return state.map((p) =>
        p.id === action.payload.id ? action.payload : p,
      ); // payload = {}
    default:
      return state;
  }
}
