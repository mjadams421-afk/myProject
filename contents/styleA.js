
//gathering data
const respRoot = document.getElementById("respRoot");
const resultRoot = document.getElementById("resultRoot");
const resultSpeeds = document.getElementById("resultSpeeds");
const resultDensity = document.getElementById("resultDensity");
const resultGpSp = document.getElementById("resultGpSp");
const LOSResults = document.getElementById("LOSResults");
const SSDResults = document.getElementById("SSDResults");
//Global variables used in other functions
let density, flowRate, speed, weight, fps, mps, kph, LOS, spacing;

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
    //values for speeds 
       const fpsInpt = speed * 1.46667;
       const mpsInpt = speed * 0.44704;
       const kphInpt = speed * 1.60934;
       fps = Math.round(fpsInpt * 100)/100; // Round to two decimal places
       mps = Math.round(mpsInpt * 100)/100; // Round to two decimal places
       kph = Math.round(kphInpt * 100)/100; // Round to two decimal places
       resultSpeeds.innerHTML = "Feet per seccond: " +fps+ " feet/sec, Meters per second: " +mps+ " m/s, Kilometers per hour: " +kph+ " km/h";
    //Density calculation 
       const densityVal = flowRate / speed;
       density = Math.round(densityVal * 10)/10; // Round to one decimal place
       resultDensity.innerHTML = "The traffic density: " + density + " vehicles per mile per lane (veh/mi/lane).";
    //Gap and Space calculation
       const spacingVal = 5280 / density;
       const gapVal = 3600 / flowRate;
       const spacing = Math.round(spacingVal * 10)/10;  
       const gap = Math.round(gapVal *10)/10;
       resultGpSp.innerHTML = "The average spacing between vehicles is: " + spacing + " feet, and the average gap between vehicles is: " + gap + " seconds.";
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
    LOSResults.innerHTML = "The Level of Service (LOS) is: " + LOS + " for a density of " + density + " vehicles per mile per lane (veh/mi/lane).";
    }
    //SSD calculation
    const SSDVal = (1.47 * speed * 2.5) + ((1.075*(speed * speed)) / 11.2);
    const SSD = Math.round(SSDVal * 10)/10; // Round to one decimal place
    SSDResults.innerHTML = "The Stopping Sight Distance (SSD) is: " + SSD + " feet for a speed of " + speed + " miles per hour (mph)."
    "This must be checked with the spacing of " + spacing + " feet to ensure that the " + SSD + " is less than the spacing between vehicles.";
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