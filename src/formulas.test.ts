import { describe,expect,it } from 'vitest';
import { calculateOee,calculateTakt,createSeededRandom,simulateInventory } from './formulas';
describe('manufacturing formula engine',()=>{
 it('calculates the specification OEE example',()=>{const r=calculateOee({plannedTime:450,downtime:60,idealCycle:.5,totalCount:700,goodCount:665});expect(r.values.availability).toBeCloseTo(.8667,3);expect(r.values.performance).toBeCloseTo(.8974,3);expect(r.values.quality).toBeCloseTo(.95,3);expect(r.values.oee).toBeCloseTo(.7389,3);});
 it('warns instead of hiding impossible performance',()=>expect(calculateOee({plannedTime:10,downtime:0,idealCycle:2,totalCount:10,goodCount:10}).warnings[0]).toContain('exceeds'));
 it('calculates takt',()=>expect(calculateTakt(420,210)).toBe(2));
 it('is deterministic',()=>{expect(createSeededRandom(42)()).toBe(createSeededRandom(42)());const a=simulateInventory({dailyDemand:10,variability:3,leadTime:4,safetyStock:20,orderQty:60,seed:42});const b=simulateInventory({dailyDemand:10,variability:3,leadTime:4,safetyStock:20,orderQty:60,seed:42});expect(a).toEqual(b);});
});
