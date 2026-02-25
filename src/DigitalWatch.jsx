import { useEffect, useState } from "react"
import { FaRegSun } from "react-icons/fa";
import { IoMoon } from "react-icons/io5";


function DigitalWatch() {
     const [time, setTime] = useState(new Date());
     const day = time.getDay();
     useEffect(()=> {
         const interval = setInterval(()=>{
               setTime(new Date())
          }, 1000)
          return () => {
               clearInterval(interval)
          }
     },[])
     const hours = time.getHours();
     const isnight = hours >= 18 || hours < 5 ;
     const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
     const today = days[day];
     
  return (
    <>
      <div className=' w-full h-[100vh]  flex justify-center items-center bg-black text-white '>
          <div className=' w-[350px] h-[350px] border border-2 border-black flex flex-col justify-center items-center rounded-2xl hover:border-4 hover:border-red-400 gap-3 p-2 '>
               <p>Today = {today}</p>
               <p>Hours = {hours}</p>
               <h1> Date = {time.toLocaleDateString()}</h1>
               <h1> Time = {time.toLocaleTimeString()}</h1>
               <h2> Date and Time = {time.toLocaleString()}</h2>
               <p className=' flex  justify-center items-center gap-2 text-3xl uppercase'>
                    {
                         isnight ? (
                              <>
                              <p>Good night </p><IoMoon className=" text-[#4A6CF7] text-4xl ml-3"/>
                              </>
                         ) : (
                              <>
                              <p>Good day</p><FaRegSun className=" text-[#FACC15] text-4xl ml-3 "/>
                              </>
                         )
                    }
               </p>
          </div>
      </div>
    </>
  )
}

export default DigitalWatch
