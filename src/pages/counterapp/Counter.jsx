import { useState, useEffect } from 'react'
import CustomBtn from '../../components/CustomBtn'

const Counter = () => {
    // create a state variable to hold the count
    // const [getter, setter] = useState(defaultValue);
    const [countValue, setCountValue] = useState(1);

    // handle increment
    const handleIncrement = () => {
        setCountValue(countValue + 1);
    }

    // handle decrement
    const handleDecrement = () => {
        if (countValue > 1) {
            setCountValue(countValue - 1);
        } else {
            alert('Count cannot be less than 1');
        }
    }

    useEffect(() => {
        // perform any operation
        console.log("Perform side effect operation now");
    }, [countValue]);

  return (
    <div>
        <h1>Welcome to Awsome Counter App</h1>

        <div>
            <h2>Count: {countValue}</h2>

            <div>
                <CustomBtn btnFunc={handleDecrement} bgColor='red'  >Decrement</CustomBtn>
                <CustomBtn btnFunc={handleIncrement} bgColor='green'>Increment</CustomBtn>
            </div>
        </div>
    </div>
  )
}

export default Counter