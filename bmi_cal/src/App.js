import './App.css';
import React,{useState} from 'react';



function App() {

  //These are state of our application
 const [weight,setWeight]=useState(0);
 const [height,setHeight]=useState(0);
 const [bmi,setBmi]=useState('');
 const [message,setmessage]=useState('');

 //Logic to calculate BMI
 
 let calcBmi=(e)=>{

 e.preventDefault();

  if(weight===0 || height===0) {
    alert("Please enter a valid weight and height")
  }

  else{
    let bmi=(weight/(height*height)*703)
    setBmi(`Your BMI is : ${bmi.toFixed(1)} kg/m²`);
  }

  //To check normal,overweight etc
  if(bmi<25){
    setmessage('You are underweight')
  }
  else if(bmi>=25 && bmi<30){
  setmessage('You are healty weight person')
  }
  else{
    setmessage('You are overweight')
  }

 }

 //reload
let reload=()=>{
  window.location.reload();
}


  return (
    <div className="App">

      <div className='container'> 
        <h1>BMI Calculator</h1>

        <form onSubmit={calcBmi}>

          <div>
            <label>Weight(lbs)</label>
            <input type='text' placeholder='Enter weight' value={weight} onChange={(e)=>setWeight(e.target.value)}/>
          </div>

          <div>
            <label>Height(inches)</label>
            <input type='text' placeholder='Enter Height' value={height} onChange={(event)=>setHeight(event.target.value)}/>
          </div>

          <div>
            <button className='btn' type='submit'>Submit</button>
          </div>

          <div>
            <button className='btn btn-outline' onClick={reload} type='submit'>Reload</button>
          </div>

          <div className='center'>
           <h3>{bmi}</h3>
           <h3>{message}</h3>
          </div>
            
        </form>
      </div>
    </div>
  );
}

export default App;
