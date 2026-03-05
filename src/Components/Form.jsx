import { useState } from "react"
function Form(props){
    const[name,setName] = useState("")
    const[URL,setURL] = useState("")

    const handleNameChange =(event) =>{
        console.log(event.target.value)
        setName(event.target.value)
    }
    const handleURLChange =(event) =>{
        console.log(event.target.value)
        setURL(event.target.value)
    }
    
    return(
        <form onSubmit ={(event)=>{
            event.preventDefault()
            console.log(name,URL)
            props.submitNewLink({name,URL})
        }}>
            <label id="LinkName" htmlFor="LinkName">Link Name:</label>
            <input type="text" id="LinkName" name="LinkName" onChange={handleNameChange}/>
            <br />
            <br />

            <label id="URLname" htmlFor="URL">Link URL:</label>
            <input type="text" id="LinkURL" onChange={handleURLChange}  />
            <br />
            <br />

            <input id="SubmitButton"type="submit" value="Submit"></input>
        </form>
    )
}
export default Form