import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Level } from './data';

interface Note {id:string;title:string;body:string;updatedAt:string}
interface StudioState {
 level:Level; completed:string[]; bookmarks:string[]; notes:Note[]; correct:number; attempted:number; evidence:string[]; highContrast:boolean; reducedMotion:boolean;
 setLevel:(level:Level)=>void; complete:(id:string)=>void; toggleBookmark:(id:string)=>void; addNote:(title:string,body:string)=>void; deleteNote:(id:string)=>void;
 recordAnswer:(correct:boolean,evidence?:string)=>void; setHighContrast:(v:boolean)=>void; setReducedMotion:(v:boolean)=>void; importState:(payload:Partial<StudioState>)=>void; reset:()=>void;
}
const initial={level:'simple' as Level,completed:[],bookmarks:[],notes:[],correct:0,attempted:0,evidence:[],highContrast:false,reducedMotion:false};
export const useStudio=create<StudioState>()(persist((set)=>({...initial,
 setLevel:(level)=>set({level}),complete:(id)=>set(s=>({completed:[...new Set([...s.completed,id])]})),toggleBookmark:(id)=>set(s=>({bookmarks:s.bookmarks.includes(id)?s.bookmarks.filter(x=>x!==id):[...s.bookmarks,id]})),
 addNote:(title,body)=>set(s=>({notes:[{id:crypto.randomUUID(),title,body,updatedAt:new Date().toISOString()},...s.notes]})),deleteNote:(id)=>set(s=>({notes:s.notes.filter(n=>n.id!==id)})),
 recordAnswer:(ok,e)=>set(s=>({attempted:s.attempted+1,correct:s.correct+(ok?1:0),evidence:ok&&e?[...new Set([...s.evidence,e])]:s.evidence})),
 setHighContrast:(highContrast)=>set({highContrast}),setReducedMotion:(reducedMotion)=>set({reducedMotion}),importState:(payload)=>set(s=>({...s,...payload})),reset:()=>set(initial)
}),{name:'manufacturing-learning-studio-v1',version:1}));

export function exportProgress(state:StudioState){return JSON.stringify({appVersion:'1.0.0',schemaVersion:1,exportedAt:new Date().toISOString(),payload:{level:state.level,completed:state.completed,bookmarks:state.bookmarks,notes:state.notes,correct:state.correct,attempted:state.attempted,evidence:state.evidence,highContrast:state.highContrast,reducedMotion:state.reducedMotion}},null,2)}
