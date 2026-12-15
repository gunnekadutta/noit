'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('outputs/index.html','utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class Element{constructor(){this.listeners={};this.children=[];this.style={};this.dataset={};this.value='';this.classList={add(){},remove(){},toggle(){}}}addEventListener(k,v){this.listeners[k]=v}appendChild(x){this.children.push(x)}append(...items){this.children.push(...items)}replaceChildren(){this.children=[]}setAttribute(){}removeAttribute(){}focus(){}scrollIntoView(){}set innerHTML(value){this.children=[]}get innerHTML(){return ''}}
const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new Element());return els.get(id)};
const doc={documentElement:new Element(),getElementById:get,createElement:()=>new Element(),activeElement:null,addEventListener(){},querySelector:q=>q==='.layout'?get('layout'):q==='.hero-copy'?get('hero-copy'):get('hero'),querySelectorAll:()=>[]};
const {findAnswer}=require('../ingredient-answers.cjs');const sample=findAnswer('retinal');
const response={mode:'curated',ingredient:sample.name,sections:sample.sections,source:sample.source,sourceName:sample.sourceName,source2:sample.source2,source2Name:sample.source2Name};
const c={document:doc,window:{addEventListener(){},scrollTo(){},localStorage:{getItem:()=>null,setItem(){}}},location:{hash:''},matchMedia:()=>({matches:true}),URL,AbortSignal:{timeout:()=>null},fetch:async()=>({ok:true,json:async()=>response}),console,setTimeout};vm.createContext(c);vm.runInContext(script,c);
(async()=>{get('guide-query').value='retinal';get('guide-query').listeners.input();assert.equal(get('guide-ask').hidden,false);await get('guide-ask').listeners.click();assert.equal(get('guide-answer-heading').textContent,'Retinal (retinaldehyde)');assert.equal(get('guide-answer-text').children.length,3);assert.equal(get('guide-answer-source').hidden,false);assert.equal(get('guide-answer-source2').hidden,false);assert(get('guide-answer-context').textContent.includes('plain-language'));console.log('Guide shows clear sourced retinal explanation.');})().catch(error=>{console.error(error);process.exitCode=1});

