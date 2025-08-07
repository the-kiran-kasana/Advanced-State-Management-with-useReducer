import React ,{useState , useEffect, useReducer} from "react";


function visibilityFn(state,action)
{
  switch(action.type){
   case "TOGGLE_VISIBILITY":
     return { isVisible :action.payload}
  }
}

export default function ToggleVisibility()
{

    const [state , dispatch] = useReducer(visibilityFn , {isVisible : false});


    function handleSubmit(e)
    {
      e.preventDefault();
          if(state.isVisible == true)
               return dispatch({type : "TOGGLE_VISIBILITY" , payload : false});
          else {
              if(state.isVisible == false)
                return dispatch({type : "TOGGLE_VISIBILITY" , payload : true});
          }

    }

    return (
          <>
            <button onClick={handleSubmit}>Click for Visible</button>
            <p  style ={{display : state.isVisible == false ? "none" : "block" }} >Hello, World! </p>
          </>
       );

}