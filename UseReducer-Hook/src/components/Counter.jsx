import React , {useReducer ,useRef ,useEffect} from "react";


function counterFn(state , action)
{
  switch(action.type){
    case "Increment":
         return {...state , count : state.count+1};
    case "Decrement":
          return {...state , count : state.count-1};
  }
}
export default function Counter()
{
   const [state , dispatch] = useReducer(counterFn , {count : 0});
   const counterRef  = useRef(0);

   useEffect(() => {
       counterRef.current += 1;
   },[state.count])


   return (
        <>
        <h1>Counter</h1>
          <button onClick = {() => dispatch({type : "Increment"})}>Increment</button>
          {"  " + state.count + "  "}
          <button onClick = {() => dispatch({type : "Decrement"} )} disabled ={ state.count == 1} >Decrement</button>

          <p>using useRef to update counter : {counterRef.current}</p>
        </>
   );
}