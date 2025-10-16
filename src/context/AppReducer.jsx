export default (state , action) =>{
    switch(action.type){
       case 'Add_Transaction':
        return {
            ...state,
            transaction : [action.payLoad , ...state.transaction]
        } 
        case  'Delete_Transaction'  :
            return{
                ...state,
              transaction : state.transaction.filter(obj => obj.id != action.payLoad)
            } 
       default :
       return state;
    }
}