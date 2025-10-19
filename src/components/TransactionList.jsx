import React ,{useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'

function TransactionList() {
  const { transaction , deleteTransaction } = useContext(GlobalContext);
  console.log(transaction);

 
  return (
    <div>
      <h3>Trasncetion History</h3>
      <ul className='list'>
        {transaction.map((obj) => {
        

        // sign of transaction
        const sign = obj.amount > 0 ? ' ' : '-'
        
        return (
          <li key={obj.id} className={obj.amount > 0 ? "plus" : "minus"}>
            {obj.text}
            <span>
              {sign}${Math.abs(obj.amount)}
            </span>
            <button className="delete-btn" onClick={() => deleteTransaction(obj.id)}>
              x
            </button>
          </li>
        );
})}
      </ul>
    </div>
  );
}

export default TransactionList