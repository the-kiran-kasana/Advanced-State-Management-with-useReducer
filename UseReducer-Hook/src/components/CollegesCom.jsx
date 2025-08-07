import React , { useReducer } from  "react";


    const initial = {
          Name : "",
          Year : "",
          Address : "",
          Courses : ""
    };




    function CollegeFn(state , action)
    {
         switch(action.type)
        {
          case "Name":
               return { ...state ,Name : action.payload};

          case "Year":
                return {...state,Year : action.payload};

          case "Address":
                return {...state, Address : action.payload};

          case "Courses":
                return { ...state ,Courses : action.payload};

          default :
             throw new Error('invalid action type');
        }
    }


export default function CollegesCom()
{

  const [state , dispatch] = useReducer(CollegeFn , initial)


  const handleSubmit = (e) =>{
     e.preventDefault();
     console.log(state)
  }

  return (
     <>

      <form onSubmit={handleSubmit}>
          <h1>application for adding colleges </h1>

          <label>College Name : </label>
          <input type="text" placeholder="enter college name "  value={state.Name} onChange = {(e) => dispatch({type :"Name" ,payload:e.target.value})}/>
          <br/><br/><br/>

          <label>Establishment Year : </label>
          <input type="number" placeholder="enter Year "   value={state.Year} onChange = {(e) => dispatch({type :"Year" , payload :e.target.value})}/>
           <br/><br/><br/>

          <label>Address : </label>
          <input type="text" placeholder="enter Building, Street, City, State, Pincode, Landmark "   value={state.Address} onChange = {(e) => dispatch({type :"Address" ,payload:e.target.value})}/>
          <br/><br/><br/>

          <label>Courses : </label>
          <select value={state.Courses} onChange = {(e) => dispatch({type :"Courses" , payload:e.target.value})}>
          <option value="" >select option</option>
          <option>full stack development</option>
          <option>backend development</option>
          <option>frontend development</option>
          <option>data science</option>
          <option>machine learning</option>
          <option>artificial intelligence</option>
          </select>

          <br/><br/><br/>

          <button type ="submit"> Submit </button>
      </form>

       <h2>{state.Name}</h2>
       <p>{state.Address}</p>
       <p>{state.Year}</p>
       <p>{state.Courses}</p>

     </>
  );

}