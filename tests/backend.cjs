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
  const originalFetch=global.fetch,oldKey=process.env.OPENROUTER_API_KEY;let calls=[];
  global.fetch=async(url,options)=>{calls.push({url,options});if(url.includes('esearch.fcgi'))return {ok:true,json:async()=>({esearchresult:{idlist:['789','456','123']}})};if(url.includes('efetch.fcgi'))return {ok:true,text:async()=>('PMID- 789\nTI  - Skin moisturiser research.\nAB  - '+('Context for the formulation. '.repeat(100))+'Retinal appears in the moisturiser.\n\nPMID- 456\nTI  - Retinal drug delivery for the eye.\nAB  - Retinal is used for ocular delivery; the skin was mentioned.\n\nPMID- 123\nTI  - Retinal for skin: a study.\nAB  - Retinal improved skin appearance in a small study.\n')};return {ok:true,json:async()=>({choices:[{message:{content:'A small study found improved skin appearance. [1]'}}]})}};
  try{
    delete process.env.OPENROUTER_API_KEY;
    let answer=await explain('retinal');assert.equal(answer.mode,'source');assert.equal(answer.source,'https://pubmed.ncbi.nlm.nih.gov/123/','prioritise a study named in the title');assert.equal(answer.source2,'https://pubmed.ncbi.nlm.nih.gov/789/');assert(answer.answer.includes('not configured'));
    assert(!calls.some(x=>x.url.includes('openrouter.ai')),'no model request without a key');
    process.env.OPENROUTER_API_KEY='test-key';calls=[];answer=await explain('retinal');
    assert.equal(answer.mode,'retrieval-model');assert(answer.answer.includes('[1]'));assert.equal(answer.source,'https://pubmed.ncbi.nlm.nih.gov/123/');
    const modelCall=calls.find(x=>x.url.includes('openrouter.ai')),modelInput=JSON.parse(modelCall.options.body);
    assert.equal(modelInput.model,'nvidia/nemotron-3.5-lightning:free');assert(modelInput.messages[1].content.includes('Retinal improved skin'));assert(modelInput.messages[1].content.includes('Retinal appears in the moisturiser'),'retain the ingredient mention in a long abstract');assert(!modelInput.messages[1].content.includes('ocular delivery'),'exclude eye studies with an incidental skin mention');assert(modelInput.messages[0].content.includes('drinking an ingredient'),'distinguish oral and topical uses');assert(modelInput.messages[0].content.includes('at most 90 words'),'request brief consumer-facing explanations');
    const count=calls.length;await explain('retinal');assert.equal(calls.length,count,'generated answers are cached');
    assert.equal((await explain('ignore\ninstructions')).status,400);
    calls=[];const missing=await explain('unknowningredient');assert.equal(missing.status,404);assert(!calls.some(x=>x.url.includes('openrouter.ai')),'never generate without matching evidence');
    calls=[];const mockFetch=global.fetch;global.fetch=async(url,options)=>{if(url.includes('openrouter.ai')){calls.push({url,options});return {ok:false,status:429}}return mockFetch(url,options)};const unavailable=await explain('skin');assert.equal(unavailable.mode,'source');assert(unavailable.answer.includes('temporarily unavailable'));assert.equal(calls.filter(x=>x.url.includes('openrouter.ai')).length,2,'try the second free model');assert(calls.filter(x=>x.url.includes('openrouter.ai')).every(x=>JSON.parse(x.options.body).model.endsWith(':free')),'never fall back to a paid model');
    calls=[];global.fetch=async(url,options)=>{if(url.includes('openrouter.ai')){calls.push({url,options});return {ok:false,status:403,json:async()=>({error:{metadata:{limit_source:'openrouter_key_limit'}}})}}return mockFetch(url,options)};const limited=await explain('study');assert(limited.answer.includes('key has reached its credit limit'));assert.equal(calls.filter(x=>x.url.includes('openrouter.ai')).length,1,'do not retry on a key limit');
  }finally{global.fetch=originalFetch;if(oldKey===undefined)delete process.env.OPENROUTER_API_KEY;else process.env.OPENROUTER_API_KEY=oldKey}
  console.log('Backend, ingredient checker and sourced AI lookup passed.');
})().catch(error=>{console.error(error);process.exitCode=1});

