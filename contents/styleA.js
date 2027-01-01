//!DESIGN VEHICLE CALCULATIONS!
//gathering data
const respRoot = document.getElementById("respRoot");
const resultRoot = document.getElementById("resultRoot");
const resultSpeeds = document.getElementById("resultSpeeds");
const resultDensity = document.getElementById("resultDensity");
const resultGpSp = document.getElementById("resultGpSp");
const LOSResults = document.getElementById("LOSResults");
const SSDResults = document.getElementById("SSDResults");
const KEResults = document.getElementById("KEResults");
const ResTable = document.getElementById("ResTable");
//Global variables used in other functions
let density, flowRate, speed, weight, fps, mps, kph, LOS, kg, KE;

//function for design vehcile
const variables = () => {
    const flowRateInput = Number(window.prompt("Enter flow rate in vehicles per hour per lane (veh/hr/lane):"));
    const speedInput = Number(window.prompt("Enter speed in miles per hour (mph):"));
    const weightInput = Number(window.prompt("Enter weight of design vehicle in pounds (lbs):"));
    if (typeof flowRateInput !== "number" || typeof speedInput !== "number" || typeof weightInput !== "number") {
        window.alert("Please enter valid numbers for flow rate, speed, and weight.");
    } else if (flowRateInput <= 0 || speedInput <= 0 || weightInput <= 0) {
        window.alert("All values must be positive.");
    } else {
        flowRate = Math.round(flowRateInput * 10)/10; // Round to one decimal place
        speed = Math.round(speedInput * 10)/10; // Round to one decimal place
        weight = Math.round(weightInput * 10)/10; //Round to one decimal place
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
    
    //SSD calculation
    const SSDVal = (1.47 * speed * 2.5) + ((1.075*(speed * speed)) / 11.2);
    const SSD = Math.round(SSDVal * 10)/10; // Round to one decimal place
    SSDResults.innerHTML = "(SSD)  on level ground is: " + SSD + " feet for a speed of " + speed + " miles per hour (mph). This must be checked with the spacing of " + spacing + " feet to ensure that the " + SSD + " is less than the spacing between vehicles.";
    //Energy calculation based on 25^ impact angle
    const InputKg = weight * .45;
    kg = Math.round(InputKg * 10)/10 //round to one decimal place
    KE = Math.floor((1/2)*kg*((mps*.42)**2));
    let KERes = ``;
    if(KE <= 45000){
      KERes = `${KE} Joules is enough for MASH TL-1`
    } else if(KE <= 80000){
      KERes = `${KE} Joules is enough for MASH TL-2`
    } else if(KE <= 160000){
      KERes = `${KE} Joules is enough for MASH TL-3`
    } else if(KE <= 210000){
      KERes = `${KE} Joules is enough for MASH TL-4`
    } else if(KE <= 650000){
      KERes = `${KE} Joules is enough for MASH TL-5 or TL-6`
    } else {
      KERes = `${KE} Joules may be over MASH rating, gaurd rail should be given special consideration`
    }
    KEResults.innerHTML = KERes;
    }
   }
 //Event Listeners 
 respRoot.addEventListener("click", variables);
 const resetTable = () => {
    resultRoot.textContent = "";
    resultSpeeds.textContent = "";
    resultDensity.textContent = "";
    resultGpSp.textContent = "";
    LOSResults.textContent = "";
    SSDResults.textContent = "";
    KEResults.textContent = "";
    density = flowRate = speed = weight = fps = mps = kph = LOS = kg = KE = undefined;
 };
 ResTable.addEventListener("click", resetTable);

 //!PROJECT COST CALCULATIONS!

 //gathering data
 const respRootProj = document.getElementById("respRootProj");
 const ResProject = document.getElementById("ResProject");
 const ResFCost = document.getElementById("ResFCost");
 const ResBtoC = document.getElementById("ResBtoC");
 const resetTable2 = document.getElementById("resetTable2");
 //global variables
 let FCost, FBenefit, PCost, PBenefit, servY, constY, IRate, IR;

 //function for Project
 const ProjCost = () => {
  const PCostinpt = Number(window.prompt("Enter money amount for project to be completed"));
  const projectTinpt = Number(window.prompt("Enter number of years project will be under construction"));
  const PBenefitinpt = Number(window.prompt("Enter money amount of annual benefits if completed"));
  const timeSpaninpt = Number(window.prompt("Enter years that system will be in service"));
  const IRateinpt = Number(window.prompt("Enter intrest rate decimal of project as a %"))
  if(typeof PCostinpt !== "number" || typeof PBenefitinpt !== "number" || typeof timeSpaninpt !== "number" || typeof IRateinpt !== "number"){
    window.alert("Please enter valid numbers for the project paramters")
  } else if( PCostinpt <= 0 || PBenefitinpt <= 0 || timeSpaninpt <= 0 || IRateinpt <= 0){
    window.alert("All values must be greter than 0")
  } else {
   PCost = Math.round(PCostinpt * 100)/100; //round 2 decimal places
   PBenefit = Math.round(PBenefitinpt * 100)/100; //round 2 decimal places
   servY = Math.ceil(timeSpaninpt); //round up
   constY = Math.ceil(projectTinpt); //round up
   IRate = Math.round(IRateinpt * 100)/100; //round 2 decimal places
   ResProject.innerHTML = `Project Cost $${PCost}, Project Benefit $${PBenefit}, years of construction ${constY}, service life ${servY} years, and interest rate ${IRate}% are all valid`
   //Calc future costs
   IR = IRate/100;
   let possible = "";
   FCost = PCost*((1+IR)**constY);
   FBenefit = PBenefit*((((1+IR)**servY)-1)/IR);
   if(FBenefit > FCost){
    possible = "This is viable because the Future Benefit > Future Cost."
   } else {
    possible = "This is not viable because the Future Benefit < Future Cost"
   }
   ResFCost.innerHTML = `Future cost is: $${FCost}. Future Benefit is: $${FBenefit}. For ${servY} service years. ${possible}`
  
  //Benefit to cost ratio
  let BenToCost = Math.floor(FBenefit/FCost);
  ResBtoC.innerHTML = `The Benefit to cost ratio is ${BenToCost}.`
 }
 }
 respRootProj.addEventListener("click",ProjCost);
 
 
 const resetTable24 = () =>{
   ResProject.textContent = "";
   ResFCost.textContent = "";
   ResBtoC.textContent = "";
   FCost = FBenefit = PCost = PBenefit = servY = constY = IRate = IR = undefined;
 }
 
 resetTable2.addEventListener("click", resetTable24);