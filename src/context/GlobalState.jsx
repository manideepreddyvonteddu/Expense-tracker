
import React ,{useReducer , createContext} from "react";
import AppReducer from "./AppReducer";

const intitalState = {
  transaction: [
    { id: 1, text: "Flower", amount: -20 },
    { id: 2, text: "Salary", amount: 300 },
    { id: 3, text: "Book", amount: -10 },
    { id: 4, text: "Camera", amount: 150 },
  ]
};

// create context =>
export const GlobalContext = createContext(intitalState);

export function GlobalContextProvider(props){
  const [state , dispatch] = useReducer(AppReducer , intitalState);

   function deleteTransaction(id){
    dispatch(
       { type : 'Delete_Transaction',
         payLoad : id
    }
    )
   }

   function addTrasnsection(transaction){
       
    dispatch({
      type: "Add_Transaction",
      payLoad: transaction,
    });
   }

    return(
        <GlobalContext.Provider value={
          {
            transaction : state.transaction,
            addTrasnsection,
            deleteTransaction
          }
        } >
          {props.children}
        </GlobalContext.Provider>
    )
}
