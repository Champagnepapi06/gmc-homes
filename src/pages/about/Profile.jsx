import CustomBtn from "../../components/CustomBtn"
import { useState } from "react"

const Profile = () => {
    const user = {
        name: 'John Doe',
        about: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        age: 30,        
        location: 'New York, USA'
    }

    const [showDetails, setShowDetails] = useState(false);

    // const handleShowDetails = () => {
    //     setShowDetails(true);
    // }

    // const handleHideDetails = () => {
    //     setShowDetails(false);
    // }

    const toggleDetails = () => {
        setShowDetails(!showDetails);
    }


  return (
    <div>
       {showDetails && (
         <div>
            <h3>Name: {user.name}</h3>
            <p>About:{user.about} </p>
            <p>Age: {user.age}</p>
            <p>Location: {user.location}</p>
        </div>
       )}

        <div>

            {showDetails 
            ? (<CustomBtn btnFunc={toggleDetails} bgColor="red" >Hide</CustomBtn>) 
            :  (<CustomBtn btnFunc={toggleDetails} bgColor="green" >Show</CustomBtn>  )}
        </div>
        <div>
            {showDetails ? (<p>Details are visible</p>) : (<p>Details are hidden</p>)}
        </div>
    </div>
  )
}

export default Profile