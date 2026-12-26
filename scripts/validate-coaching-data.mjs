import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const sha=p=>execFileSync('git',['hash-object',p],{encoding:'utf8'}).trim();
const rows=read('data/exercise_records.json'),idx=read('data/exercise_progression.json'),vol=read('data/weekly_muscle_volume.json'),sig=read('data/progression_signals.json'),map=read('data/muscle_map.json').exercise_map;
assert.equal(idx.source_blob_sha,sha('data/exercise_records.json'));
assert.equal(vol.source_blob_sha,idx.source_blob_sha);
assert.equal(vol.plan_blob_sha,sha('CURRENT_WORKOUT.md'));
assert.equal(vol.map_blob_sha,sha('data/muscle_map.json'));
assert.equal(sig.progression_blob_sha,sha('data/exercise_progression.json'));
assert.equal(sig.source_blob_sha,idx.source_blob_sha);
const performed=x=>x.source==='actual report'||x.source.startsWith('Shelby plan; lifted as planned');
assert.equal(rows.filter(x=>x.status==='completed'&&!performed(x)).length,0);
const flat=Object.values(idx.groups).flatMap(g=>g.history);
assert.equal(flat.length,rows.length);
assert.equal(new Set(flat.map(x=>x.index)).size,rows.length);
for(const x of flat){for(const k of ['date','exercise','sets_reps','load','actual','notes','status','source','rest'])assert.equal(x[k],rows[x.index][k]);assert.ok(map[x.exercise],'Unmapped exercise: '+x.exercise);}
assert.equal(Object.keys(sig.groups).length,idx.group_count);
for(const [k,g] of Object.entries(idx.groups)){assert.deepEqual(g.latest_completed,g.history.filter(x=>x.status==='completed').at(-1)??null);assert.equal(sig.groups[k].actual_count,g.history.filter(x=>x.status==='completed'&&performed(x)).length);}
assert.equal(vol.weeks['2026-12-07'].categories.actual.core,1);
console.log('Integrity checks passed');
