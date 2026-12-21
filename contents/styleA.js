
//gathering data
const respRoot = document.getElementById("respRoot");
const resultRoot = document.getElementById("resultRoot");

//Global variables used in other functions
let density, speed, weight;

const variables = () => {
    const density = Number(window.prompt("Enter density in vehicles per mile (veh/mi):"));
    const speed = Number(window.prompt("Enter speed in miles per hour (mph):"));
    const weight = Number(window.prompt("Enter weight of vehicle in pounds (lbs):"));
    if (typeof density !== "number" || typeof speed !== "number" || typeof weight !== "number") {
        throw new Error("All values must be numbers.");
    } else if (density <= 0 || speed <= 0 || weight <= 0) {
        throw new Error("All values must be positive.");
    } else {
        density = density.Math.round(density * 10)/10; // Round to one decimal place
        speed = speed.Math.round(speed * 10)/10; // Round to one decimal place
        weight = weight.Math.round(weight * 10)/10; // Round to one decimal place
        resultRoot.innerHTML = "You entered a valid value for density of " + density + " in vehicles per mile (veh/mi), speed of " + speed + " in miles per hour (mph), and weight of " + weight + " in pounds (lbs).";
    }
    }
    

 respRoot.addEventListener("click", variables);
 
//flow rate calculation

/* const flowRate = density * speed;
    Math.round(flowRate * 10)/10; // Round to one decimal place
    return flowRate;
    // Display the result in the HTML
    resultA.innerHTML = "The traffic flow rate is " + flowRate +
     " in vehicles per hour (veh/hr).\nThis is for a density of "
      + density + " in vehicles per mile (veh/mi) and a speed of " + speed + " in miles per hour (mph).";
   */     
    







 //Speed converstions

 const respSpeeds = document.getElementById("respSpeeds");
 const resultSpeeds = document.getElementById("resultSpeeds");
 
 const ConvertS = (speed) => {
    const fps = mph * 1.46667;
    const mps = mph * 0.44704;
    const kph = mph * 1.60934;
    Math.round(fps * 100)/100; // Round to two decimal places
    Math.round(mps * 100)/100; // Round to two decimal places
    Math.round(kph * 100)/100; // Round to two decimal places
    return {fps, mps, kph};
    resultSpeeds.innerHTML = "The speed in feet per second (fps) is " + fps.toFixed(2) +
     ", in meters per second (mps) is " + mps.toFixed(2) +
     ", and in kilometers per hour (kph) is " + kph.toFixed(2) +
     ".\nThis is for a speed of " + mph + " in miles per hour (mph).";
    }
 

 respSpeeds.addEventListener("click", ConvertS);