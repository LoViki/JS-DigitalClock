// DIGITAL CLOCK PROGRAM

function updateClock(){
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, 0);
    // let hours = now.getHours();                                      // AM-PM : 12-hour clock
    // const meridiem = hours >= 12 ? "PM" : "AM";                      // AM-PM : 12-hour clock
    // hours = hours % 2 || 12;                                         // AM-PM : 12-hour clock
    // hours = hours.toString().padStart(2, 0)                          // AM-PM : 12-hour clock
    const minutes = now.getMinutes().toString().padStart(2, 0);
    const seconds = now.getSeconds().toString().padStart(2, 0);
    const timeString = `${hours}:${minutes}:${seconds}`
    // const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`  // AM-PM : 12-hour clock
    document.getElementById("clock").textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);

