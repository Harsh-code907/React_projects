import './App.css';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import React,{useState} from 'react'

function App() {

 const [counter ,setCounter]=useState(0);
 
 //Increase value
 const handleClick1=()=>{
   setCounter(counter+1)
 }

 //Decrease value
 const handleClick2=()=>{
  if(counter>0) setCounter(counter-1)
 }

 //reload function
 const reload=()=>{
  window.location.reload();
 }



  return (
    <div className="App">

      <div className='conatiner'>

        <div className='total_amount_card' style={{backgroundImage:`linear-gradient(to right,rgba(253,230,90,100%),rgba(204,254,87,100%))`}}> 
          <div className='right'>
            <svg onClick={reload} xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 30 30">
             <path d="M 15 3 C 12.031398 3 9.3028202 4.0834384 7.2070312 5.875 A 1.0001 1.0001 0 1 0 8.5058594 7.3945312 C 10.25407 5.9000929 12.516602 5 15 5 C 20.19656 5 24.450989 8.9379267 24.951172 14 L 22 14 L 26 20 L 30 14 L 26.949219 14 C 26.437925 7.8516588 21.277839 3 15 3 z M 4 10 L 0 16 L 3.0507812 16 C 3.562075 22.148341 8.7221607 27 15 27 C 17.968602 27 20.69718 25.916562 22.792969 24.125 A 1.0001 1.0001 0 1 0 21.494141 22.605469 C 19.74593 24.099907 17.483398 25 15 25 C 9.80344 25 5.5490109 21.062074 5.0488281 16 L 8 16 L 4 10 z"></path>
            </svg>
          </div>
          {/* Card Text */}
          <div className='card_text'>
            <h3 className='total_amount_heading'>{counter}</h3>
          </div>         
        </div>

        {/*Buttons */}
        <form>
          <div className='button_collection'>
             <Stack spacing={2} direction="row">
              <Button onClick={handleClick1} variant="contained" className='btn_one'>+</Button>
              <Button onClick={handleClick2} variant="contained" className='btn_two'>-</Button>
             </Stack>
          </div>
        </form>

      </div>

    </div>
  );
}

export default App;
