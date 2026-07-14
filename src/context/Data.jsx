import { createContext, useReducer } from "react";
const Data= createContext();


const initialData = { theme: "light" };
const reducer = (firstState, action) => {
  switch (action.type){
    case "CHANGE_THEME":
      return { ...firstState, theme: action.newValue};
      default:
        return firstState;
  }
};


export function DataProvider({ children }) {
const [firstState, dispatch] = useReducer(reducer, initialData);


const changeTheme = (newTheme) => {
dispatch({ type: "CHANGE_THEME", newValue: newTheme });
};
return (
<Data.Provider value={{ ...firstState, changeTheme}}>
{children}
</Data.Provider>
);
}
export default Data;