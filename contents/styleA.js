
//gathering data
const respRoot = document.getElementById("respRoot");
const resultRoot = document.getElementById("resultRoot");
const resultRoot2 = document.getElementById("resultRoot2");
const resultSpeeds = document.getElementById("resultSpeeds");
const resultDensity = document.getElementById("resultDensity");
const LOSResults = document.getElementById("LOSResults");
//Global variables used in other functions
let density, flowRate, speed, weight, fps, mps, kph, LOS;

const variables = () => {
    const flowRateInput = Number(window.prompt("Enter flow rate in vehicles per hour per lane (veh/hr/lane):"));
    const speedInput = Number(window.prompt("Enter speed in miles per hour (mph):"));
    const weightInput = Number(window.prompt("Enter weight of vehicle in pounds (lbs):"));
    if (typeof flowRateInput !== "number" || typeof speedInput !== "number" || typeof weightInput !== "number") {
        window.alert("Please enter valid numbers for flow rate, speed, and weight.");
    } else if (flowRateInput <= 0 || speedInput <= 0 || weightInput <= 0) {
        window.alert("All values must be positive.");
    } else {
        flowRate = Math.round(flowRateInput * 10)/10; // Round to one decimal place
        speed = Math.round(speedInput * 10)/10; // Round to one decimal place
        weight = Math.round(weightInput * 10)/10; // Round to one decimal place
        resultRoot.innerHTML = "You entered a valid value for flow rate of " + flowRate +
        " in vehicles per hour per lane (veh/hr/lane), speed of " + speed + " in miles per hour (mph), and weight of " 
        + weight + " in pounds (lbs).";
        resultRoot2.innerHTML = "Check to make sure your data gathered is accurate and makes sense, given the time of day, weather, traffic demand, etc.."
    //values for speeds 
       const fpsInpt = speed * 1.46667;
       const mpsInpt = speed * 0.44704;
       const kphInpt = speed * 1.60934;
       fps = Math.round(fpsInpt * 100)/100; // Round to two decimal places
       mps = Math.round(mpsInpt * 100)/100; // Round to two decimal places
       kph = Math.round(kphInpt * 100)/100; // Round to two decimal places
       resultSpeeds.innerHTML = "Feet per seccond: " +fps+ " feet/sec, Meters per second: " +mps+ " m/s, Kilometers per hour: " +kph+ " km/h";
    //flow rate calculation 
       const densityVal = flowRate / speed;
       density = Math.round(densityVal * 10)/10; // Round to one decimal place
       resultDensity.innerHTML = "The traffic density: " + density + " vehicles per mile per lane (veh/mi/lane).";
    //LOS calculation
       if (density <= 11) {
        LOS = "A";
    } else if (density <= 18) {
        LOS = "B";
    } else if (density <= 26) {
        LOS = "C";
    } else if (density <= 35) {
        LOS = "D";
    } else if (density <= 45) {
        LOS = "E";
    } else {
        LOS = "F";
    }
    LOSResults.innerHTML = "The Level of Service (LOS) is: " + LOS;
    resultRoot2.innerHTML = "Check to make sure your data gathered is accurate and makes sense, given the time of day, weather, traffic demand, etc.."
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
 /*
 const ConvertS = () => {
    const fpsInpt = speed * 1.46667;
    const mpsInpt = speed * 0.44704;
    const kphInpt = speed * 1.60934;
    Math.round(fpsInpt * 100)/100; // Round to two decimal places
    Math.round(mpsInpt * 100)/100; // Round to two decimal places
    Math.round(kphInpt * 100)/100; // Round to two decimal places
    return {fpsInpt, mpsInpt, kphInpt};
    resultSpeeds.innerHTML = "The speed in feet per second (fps) is " + fpsInpt.toFixed(2) +
     ", in meters per second (mps) is " + mpsInpt.toFixed(2) +
     ", and in kilometers per hour (kph) is " + kphInpt.toFixed(2) +
     ".\nThis is for a speed of " + speed + " in miles per hour (mph).";
    }
 

 respSpeeds.addEventListener("click", ConvertS);
 */