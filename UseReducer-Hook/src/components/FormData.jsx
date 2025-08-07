import React ,{useState,useEffect,useRef,useReducer} from "react"


const InitialData = {
       email : "",
       password : "",
       data : []
};



function userDataFn(state ,{type,value,field})
{
  switch(type){

  case "input":
    return {...state , [field] : value};

   case "submitBtn":
       {let {email ,password} = state;
       return {...state , data:[...state.data , {email ,password}]}}

  default :
     return {state : "invalid action type"};

  }
}



export default function FormData()
{

 const [state , dispatch]  = useReducer(userDataFn , InitialData);


 const handleChange = (e) =>{
      return dispatch({
           type : "input",
           value : e.target.value,
           field : e.target.name
           });
     }



 const handleSubmit = (e) => {
  e.preventDefault();

  if(state.email && state.password){
   dispatch({type : "submitBtn"})
  }else{
    alert("fill the all fields");
    return ;
  }

 }


  return (
    <>
        <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email : </label>
            <input type="email" name="email" id="email" placeholder="enter the email" onChange={handleChange}/>
            <br/><br/>

            <label htmlFor="password">Password : </label>
            <input type="password" name="password" id="password" placeholder="enter the password"onChange={handleChange}/>
            <br/><br/>

            <button type="submit">Submit</button>
        </form>

        <div>
            <table>
                <thead>
                  <tr>
                       <th>s. no.</th>
                       <th>email</th>
                       <th>password</th>
                  </tr>
                </thead>

                <tbody>
                { state.data?.map((ele , idx) => {
                   return <tr key={idx}>
                   <td>{idx + 1}</td>
                   <td>{ele.email}</td>
                   <td>{ele.password}</td>
                   </tr>
                })}
                </tbody>
            </table>
        </div>
    </>
  );

}