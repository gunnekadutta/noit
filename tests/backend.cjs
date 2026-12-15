'use strict';
const assert=require('assert'),{Readable}=require('stream');
const {checkIngredients}=require('../ingredient-data.cjs'),{server,explain}=require('../server.cjs');
async function request(method,url,body,headers={}){const req=Readable.from(body?[Buffer.from(JSON.stringify(body))]:[]);req.method=method;req.url=url;req.headers={host:'localhost',...headers};req.socket={remoteAddress:'test'};return new Promise(resolve=>{const res={writeHead(status,headers){this.status=status;this.headers=headers},end(data){resolve({status:this.status,body:data?String(data):''})}};server.emit('request',req,res)})}
(async()=>{
  const result=checkIngredients('Water / Aqua / Eau, Potassium Myristate, Glycerin, Sodium Hyaluronate, Phenoxyethanol, Mystery ingredient');
  for(const name of ['Glycerin','Hyaluronic acid / sodium hyaluronate','Potassium fatty acid salts','Phenoxyethanol'])assert(result.findings.some(x=>x.name===name),name);
  assert(result.unrecognised.includes('Mystery ingredient'));
  const acne=checkIngredients('Aqua, Salicylic Acid, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Benzoyl Peroxide');
  for(const name of ['Salicylic acid','Tea tree oil','Benzoyl peroxide'])assert(acne.findings.some(x=>x.name===name),name);
  assert.equal(JSON.parse((await request('GET','/api/health')).body).ok,true);
  const checked=await request('POST','/api/ingredients/check',{text:'Glycerin, Sodium Hyaluronate'});assert.equal(checked.status,200);assert.equal(JSON.parse(checked.body).findings.length,2);
  assert.equal((await request('POST','/api/ingredients/check',{text:''})).status,400);
  assert.equal((await request('POST','/api/ingredients/check',{text:'Glycerin'},{origin:'https://other.example'})).status,403);
  assert.equal((await request('GET','/')).status,200);assert.equal((await request('GET','/server.cjs')).status,404);
  const originalFetch=global.fetch;let calls=[];
  global.fetch=async(url,options)=>{calls.push({url,options});if(url.includes('pubchem'))return {ok:true,json:async()=>({InformationList:{Information:[{CID:753,Description:'Glycerol is a compound.'}]}})};return {ok:true,json:async()=>({response:'Glycerol is a compound.'})}};
  try{let answer=await explain('retinal');assert.equal(answer.status,200);assert.equal(answer.mode,'curated');assert.equal(answer.ingredient,'Retinal (retinaldehyde)');assert(answer.sections.some(([title,text])=>title==='What should I watch for?'&&text.includes('pregnancy')));assert.equal(calls.length,0,'curated answer needs no external API');assert.equal((await explain('Retinaldehyde')).ingredient,answer.ingredient);assert.equal((await explain('azelaic acid')).mode,'curated');answer=await explain('glycerin');assert.equal(answer.status,200);assert.equal(answer.mode,'source');assert.equal(answer.source,'https://pubchem.ncbi.nlm.nih.gov/compound/753');assert(answer.answer.includes('does not have a plain-language skincare explanation'));assert(!answer.answer.includes('Glycerol is a compound'));assert.equal(calls.length,1);process.env.OLLAMA_MODEL='local-test';answer=await explain('glycerin');assert.equal(answer.mode,'local-model');assert(calls[2].url.startsWith('http://127.0.0.1:11434/'));assert.equal((await explain('ignore\ninstructions')).status,400)}finally{global.fetch=originalFetch;delete process.env.OLLAMA_MODEL}
  console.log('Backend, ingredient checker and free source lookup passed.');
})().catch(error=>{console.error(error);process.exitCode=1});

