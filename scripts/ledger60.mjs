// Optional validator for each *actual* write on a fresh full campaign.
// No save, enemy, objective or inventory is issued by this observer.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {build} from 'esbuild'
export function observeLog60(){
 const original=Storage.prototype.setItem
 window.__written60=[]
 window.__changes60=[]
 addEventListener('DOMContentLoaded',()=>{
  const loading=document.querySelector('#loading32')
  if(loading)new MutationObserver(()=>{
   if(!window.booted||!window.loading||!window.render_game_to_text)return
   const state=JSON.parse(render_game_to_text())
   __changes60.push([loading.innerText.trim().slice(-115),state.mode,state.stage])
  }).observe(loading,{childList:true,characterData:true,subtree:true})
 })
 Storage.prototype.setItem=function(k,v){
  const r=original.apply(this,arguments)
  if(this===localStorage&&k==='e9-homebound-autosave-v1')__written60.push(this.getItem(k))
  return r
 }
}
export async function auditLog60(p,dir){
 const bundle=await build({entryPoints:['src/flightLog60.ts'],bundle:true,write:false,format:'esm',minify:true})
 const mod=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
 const changes=await p.evaluate(()=>__changes60)
 fs.writeFileSync(dir+'/loading.json',JSON.stringify(changes,null,1))
 assert(changes.length>=9,'Transitions must remain inspectable before the deck finishes loading')
 console.log('PASS ·',changes.length,'loading state reads during campaign transitions')
 const records=await p.evaluate(()=>__written60)
 const rows=records.map((entry,i)=>{
  const q=JSON.parse(entry),r=mod.decode60(JSON.stringify({game:'E9-NE01',...q}))
  const c=q.cabin,d=q.deck
  const act=c?.end36?'homecoming':c?.final60||(c?.rescue36?'pod-'+c.rescue36:c?'deck-'+c.h:d?.name)
  const row={index:i+1,act,duct:c?.duct60,deck:!!d,cabin:!!c,bytes:Buffer.byteLength(entry),valid:!!r}
  if(!r){console.error('A checkpoint cannot be imported',row);return row}
  assert.deepEqual(r.deck,d||null)
  assert.deepEqual(r.cabin,c||null)
  return row
 })
 fs.writeFileSync(dir+'/ledger.json',JSON.stringify(rows,null,1))
 assert(rows.length>=19&&rows.every(r=>r.valid))
 assert(rows.some(r=>r.deck&&!r.cabin)&&rows.some(r=>r.deck&&r.cabin))
 assert(rows.at(-1).act==='homecoming')
 for(const k of ['echo','branch55','check55','pod-6'])assert(rows.some(r=>r.act===k),'Missing real checkpoint '+k)
 for(const duct of [0,1,2,3])assert(rows.some(r=>r.act==='branch55'&&r.duct===duct))
 console.log('PASS · all',rows.length,'actual checkpoint writes round-trip through the import decoder')
}
