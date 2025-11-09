import React, { useEffect, useState } from 'react'
import './Greeting.css';


const greetingMessage = (hour) => {
if(hour >= 5 && hour < 12){
    return ("Good Morning!");
} else if (hour >=12 && hour < 17){
    return ("Good Afternoon!");
} else if (hour >=17 && hour < 21){
    return ("Good Evening!");
} else {
    return ("Good Night!");
}
}

const Greeting = () => {
  const [time, setTime] = useState(new Date());
 
//   const day = time.getDate();
//   const date = time.getMonth() + 1;
//   const year = time.getFullYear();

//    console.log(`${day}/ ${date}/${year}`);

  useEffect(() => {
    const timer = setInterval(() => {
        setTime(new Date());
        return () => clearInterval(timer);
    }, 1000)
  }, [])

  const greeting = greetingMessage(time.getHours());
  const formattedTime = time.toLocaleTimeString();

  return (
    <div
      className="modal-content"
      style={{
        textAlign: "center",
        padding: "50px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f5",
        color: "#333",
      }}
    >
        <h2 data-testid='greeting'>
            {greeting}
        </h2>
        <p data-testid='time' className='updated-time'>{formattedTime}</p>

    </div>
  )
}

export default Greeting