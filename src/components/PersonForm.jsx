import {useState} from 'react';
function PersonForm({firstName,age,isStudent})
{
    const [currentAge,setAge]= useState(age);
    const[currentIsStudent,setIsStudent]=useState(isStudent);
    return(
        <div>
            <h1>first name :{firstName}</h1>
            <button onClick={()=>setAge(currentAge +1)}>
                Increment
            </button>
            <h1>age : {currentAge}</h1>
            <button onClick={()=>setIsStudent(!currentIsStudent)}></button>
            <h1>is student ?</h1>
            {currentIsStudent ? "yes" : "No"}
        </div>
    )
}

export default PersonForm;