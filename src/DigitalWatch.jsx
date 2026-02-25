import { useEffect, useState } from "react";
import { FaRegSun } from "react-icons/fa";
import { IoMoon } from "react-icons/io5";

function DigitalWatch() {
  const [time, setTime] = useState(new Date());
  const day = time.getDay();

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours();
  const isnight = hours >= 18 || hours < 5;
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = days[day];

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-black text-white p-4">
      <div className="
          w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl 
          h-[400px] sm:h-[420px] md:h-[450px] lg:h-[500px] 
          border-2 border-gray-700 
          flex flex-col justify-center items-center 
          rounded-2xl hover:border-4 hover:border-red-400 
          gap-3 p-4
          shadow-lg
          transition-all duration-300
        ">
        <p className="text-sm sm:text-base md:text-lg lg:text-xl">Today = {today}</p>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl">Hours = {hours}</p>
        <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl">Date = {time.toLocaleDateString()}</h1>
        <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl">Time = {time.toLocaleTimeString()}</h1>
        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl">Date and Time = {time.toLocaleString()}</h2>
        <p className="flex justify-center items-center gap-2 text-lg sm:text-xl md:text-2xl lg:text-3xl uppercase mt-3">
          {isnight ? (
            <>
              <span>Good night</span>
              <IoMoon className="text-[#4A6CF7] text-3xl sm:text-4xl md:text-5xl" />
            </>
          ) : (
            <>
              <span>Good day</span>
              <FaRegSun className="text-[#FACC15] text-3xl sm:text-4xl md:text-5xl" />
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default DigitalWatch;