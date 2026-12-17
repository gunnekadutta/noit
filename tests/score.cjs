const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('outputs/index.html','utf8'),start=html.indexOf('    const consumerStudies='),end=html.indexOf('\n    function updateScore()',start);
assert(start>=0&&end>start);const c={URL,normalize:s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ')};vm.createContext(c);vm.runInContext(html.slice(start,end),c);
const rate=(product,type)=>{c.product=product;return vm.runInContext(`calculateSkinSignal(product,'${type}')`,c)};
assert.equal(rate({ingredientText:'Water, Glycerin, Salicylic Acid'},'oily').score,8.5);
assert.equal(rate({ingredientText:'Water, Glycerin, Salicylic Acid'},'sensitive').score,6.5);
assert.equal(rate({ingredientText:'Water, Xanthan Gum'},'dry'),null);
const alba=indexRecord();
function indexRecord(){const index=require('../outputs/catalogue-index.json');const record=index.products.find(p=>p[0]==='0724742003821');assert(record);return {ingredientText:record[3]}}
assert.equal(rate(alba,'sensitive'),null,'fragrance alone cannot rate the Alba sunscreen');
assert.equal(rate(alba,'dry'),null,'no relevant skin-type signal means no rating');
assert.equal(rate({ingredientText:'Water, Fragrance'},'sensitive'),null,'fragrance alone is not enough to rate a formula');
assert.equal(rate({ingredientText:'Water, Glycerin, Fragrance'},'sensitive'),null,'a single recognised category plus fragrance cannot rate a formula');
assert.equal(rate({ingredientText:'Water, Glycerin'},'dry'),null,'one hydration category is insufficient for a score');
assert.equal(rate({ingredientText:'Water, Glycerin, Salicylic Acid, Fragrance'},'sensitive').score,6,'fragrance adjusts a score when two other categories exist');
const index=require('../outputs/catalogue-index.json');const record=index.products.find(p=>p[0]==='8809447251363');assert(record);const cream={ingredientText:record[3],source:'https://world.openbeautyfacts.org/product/8809447251363'};
assert.equal(rate(cream,'combination').score,8.5);assert.equal(rate(cream,'dry').score,9);assert(!rate(cream,'dry').parts.some(x=>x.includes('study')));
const serum={ingredientText:'Water, Glycerin, Ceramide NP, Cholesterol',source:'https://beminimalist.co/products/vitamin-c-e-ferulic-16'};assert.equal(rate(serum,'dry').score,9.5);assert(rate(serum,'dry').parts.some(x=>x.includes('study')));
serum.source='https://example.com/';assert.equal(rate(serum,'dry').score,9);
assert.equal(rate({id:'obf-8904391103970',ingredientText:'Water, Glycerin, Salicylic Acid'},'oily'),null,'official notice prevents a misleading score');
assert.equal(rate({id:'obf-8904391103994',ingredientText:'Water, Glycerin'},'dry'),null,'the other barcode in the notice is also covered');
assert.equal(rate({id:'obf-8904391103971',ingredientText:'Water, Glycerin, Ceramide NP, Cholesterol'},'dry').score,9,'a different barcode is not flagged');
console.log('Skin-type scores and study evidence passed.');

