export interface FormulaResult { values: Record<string, number>; formatted: Record<string, string>; steps: string[]; warnings: string[] }
const invalid = (...numbers:number[]) => numbers.some(n=>!Number.isFinite(n)||n<0);
const pct = (n:number)=>`${(n*100).toFixed(2)}%`;

export function calculateOee(input:{plannedTime:number;downtime:number;idealCycle:number;totalCount:number;goodCount:number}):FormulaResult {
  const {plannedTime,downtime,idealCycle,totalCount,goodCount}=input;
  const warnings:string[]=[];
  if(invalid(plannedTime,downtime,idealCycle,totalCount,goodCount)) warnings.push('Values must be finite and non-negative.');
  if(plannedTime<=0) warnings.push('Planned production time must be greater than zero.');
  if(downtime>plannedTime) warnings.push('Downtime cannot exceed planned production time.');
  if(goodCount>totalCount) warnings.push('Good count cannot exceed total count.');
  const runTime=plannedTime-downtime;
  if(runTime<=0) warnings.push('Run time must be greater than zero to calculate performance.');
  const availability=plannedTime>0?runTime/plannedTime:0;
  const performance=runTime>0?(idealCycle*totalCount)/runTime:0;
  const quality=totalCount>0?goodCount/totalCount:0;
  if(totalCount<=0) warnings.push('Total count must be greater than zero to calculate quality.');
  if(performance>1) warnings.push('Performance exceeds 100%. Check ideal cycle time, count, and time boundaries; it has not been silently capped.');
  const oee=availability*performance*quality;
  return {values:{runTime,availability,performance,quality,oee},formatted:{runTime:`${runTime.toFixed(0)} min`,availability:pct(availability),performance:pct(performance),quality:pct(quality),oee:pct(oee)},warnings,steps:[`Run time = ${plannedTime} − ${downtime} = ${runTime} min`,`Availability = ${runTime} ÷ ${plannedTime} = ${pct(availability)}`,`Performance = (${idealCycle} × ${totalCount}) ÷ ${runTime} = ${pct(performance)}`,`Quality = ${goodCount} ÷ ${totalCount} = ${pct(quality)}`,`OEE = ${pct(availability)} × ${pct(performance)} × ${pct(quality)} = ${pct(oee)}`]};
}

export const calculateTakt=(availableTime:number,demand:number)=> availableTime>0&&demand>0?availableTime/demand:NaN;
export const calculateDpmo=(defects:number,units:number,opportunities:number)=>units>0&&opportunities>0?defects/(units*opportunities)*1_000_000:NaN;
export const calculateMtbf=(operatingTime:number,failures:number)=>failures>0?operatingTime/failures:NaN;
export const calculateMttr=(repairTime:number,repairs:number)=>repairs>0?repairTime/repairs:NaN;
export const calculateAvailabilityApprox=(mtbf:number,mttr:number)=>mtbf>=0&&mttr>=0&&mtbf+mttr>0?mtbf/(mtbf+mttr):NaN;
export const calculateReorderPoint=(leadTimeDemand:number,safetyStock:number)=>leadTimeDemand>=0&&safetyStock>=0?leadTimeDemand+safetyStock:NaN;
export const calculateEoq=(annualDemand:number,orderCost:number,holdingCost:number)=>annualDemand>=0&&orderCost>=0&&holdingCost>0?Math.sqrt((2*annualDemand*orderCost)/holdingCost):NaN;
export const calculateLittleLaw=(throughput:number,flowTime:number)=>throughput>=0&&flowTime>=0?throughput*flowTime:NaN;

export function createSeededRandom(seed:number){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}

export function simulateInventory(input:{dailyDemand:number;variability:number;leadTime:number;safetyStock:number;orderQty:number;seed:number}){
  const random=createSeededRandom(input.seed);let inventory=input.orderQty;let stockouts=0,totalInventory=0,served=0,totalDemand=0;const arrivals:{day:number;qty:number}[]=[];const series=[];
  for(let day=1;day<=180;day++){
    arrivals.filter(a=>a.day===day).forEach(a=>inventory+=a.qty);
    const demand=Math.max(0,Math.round(input.dailyDemand+(random()+random()+random()-1.5)*input.variability*2));
    totalDemand+=demand; const fulfilled=Math.min(inventory,demand);served+=fulfilled; inventory-=fulfilled;if(fulfilled<demand)stockouts++;
    const reorder=input.dailyDemand*input.leadTime+input.safetyStock;if(inventory<=reorder&&!arrivals.some(a=>a.day>day))arrivals.push({day:day+input.leadTime,qty:input.orderQty});
    totalInventory+=inventory;if(day%6===0)series.push({day,inventory,demand});
  }
  return {serviceLevel:totalDemand?served/totalDemand:1,stockouts,averageInventory:totalInventory/180,turns:totalInventory?served/(totalInventory/180):0,series};
}
