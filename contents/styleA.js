
//Flow rate calculation

const FlowR = document.querySelector("#calcs button");
const resultA = document.getElementById("resultA");

const calculation = (density, speed) => {
    const density = window.prompt("Enter density in vehicles per mile (veh/mi):");
    const speed = window.prompt("Enter speed in miles per hour (mph):");
    if (typeof density !== "number" || typeof speed !== "number") {
        throw new Error("Both density and speed must be numbers.");
    } else if (density <= 0 || speed <= 0) {
        throw new Error("Both density and speed must be positive.");
    } else {
    const flowRate = density * speed;
    Math.round(flowRate * 10)/10; // Round to one decimal place
    return flowRate;
    }
    resultA.innerHTML = `The traffic flow rate is ${flowRate} in vehicles per hour (veh/hr).
    This is for a density of ${density} in vehicles per mile (veh/mi) and a speed of ${speed} in miles per hour (mph).`;
    }

 FlowR.addEventListener("mousedown", calculation);
 