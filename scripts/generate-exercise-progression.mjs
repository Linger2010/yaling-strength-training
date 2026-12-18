import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const source='data/exercise_records.json';
const rows=JSON.parse(fs.readFileSync(source,'utf8'));
const aliases={
  "Deadbug": "Dead bug",
  "DB bench press": "Flat DB bench press",
  "Med ball chest pass (to wall)": "Medicine ball chest pass",
  "Seated shoulder press": "Seated DB shoulder press",
  "Suitcase DB march": "Suitcase march"
};
const groups={};
for(const [index,x] of rows.entries()){const k=aliases[x.exercise]||x.exercise;(groups[k]??=[]).push({index,date:x.date,exercise:x.exercise,sets_reps:x.sets_reps,load:x.load,actual:x.actual,notes:x.notes,status:x.status,source:x.source,rest:x.rest});}
const db={schema_version:1,source,source_blob_sha:execFileSync('git',['hash-object',source],{encoding:'utf8'}).trim(),record_count:rows.length,group_count:Object.keys(groups).length,aliases,groups:Object.fromEntries(Object.entries(groups).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,{history:v.sort((a,b)=>a.date.localeCompare(b.date)||a.index-b.index),latest_completed:[...v].reverse().find(x=>x.status==='completed')??null}]))};
if(Object.values(db.groups).flatMap(g=>g.history).length!==rows.length)throw Error('Record count mismatch');
fs.writeFileSync('data/exercise_progression.json',JSON.stringify(db,null,2)+'\n');
