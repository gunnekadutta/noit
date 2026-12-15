'use strict';
// Curated consumer-facing explanations; links document the underlying claims.
const answers=[
  {name:'Retinal (retinaldehyde)',aliases:['retinal','retinaldehyde','all trans retinal'],sections:[
    ['What is it?','Retinal, also called retinaldehyde, is a form of vitamin A in the retinoid family. It is related to retinol, but they are different ingredients.'],
    ['What can it help with?','It is used in skincare for concerns such as uneven texture, fine lines and uneven tone. Results depend on the product and your skin.'],
    ['What should I watch for?','It can cause dryness, redness or irritation, especially on sensitive skin. Introduce it gradually and use sun protection. Avoid retinoids during pregnancy; ask a clinician if you are trying to conceive or breastfeeding.']
  ],source:'https://health.osu.edu/health/skin-and-body/what-retinoids-can-do-for-skin',sourceName:'Ohio State Health & Discovery',source2:'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',source2Name:'American Academy of Dermatology'},
  {name:'Azelaic acid',aliases:['azelaic acid','azelaic'],sections:[
    ['What is it?','An ingredient used in some acne treatments and skincare products.'],
    ['What can it help with?','It can help with clogged pores and acne, and may help fade dark marks left after acne.'],
    ['What should I watch for?','It can cause stinging or irritation for some people. The strength and finished formula matter.']
  ],source:'https://www.aad.org/public/diseases/acne/derm-treat/treat',sourceName:'American Academy of Dermatology'},
  {name:'Benzoyl peroxide',aliases:['benzoyl peroxide'],sections:[
    ['What is it?','An active ingredient found in some acne treatments and face washes.'],
    ['What can it help with?','It reduces acne-causing bacteria and can help treat acne.'],
    ['What should I watch for?','It may dry or irritate skin and can bleach clothing and towels. Follow the product directions.']
  ],source:'https://www.aad.org/public/diseases/acne/derm-treat/treat',sourceName:'American Academy of Dermatology',source2:'https://www.aad.org/public/diseases/acne/diy/back-acne',source2Name:'AAD: back acne'},
  {name:'Urea',aliases:['urea'],sections:[
    ['What is it?','A water-attracting ingredient used in creams and lotions.'],
    ['What can it help with?','It helps hydrate dry skin and can also soften rough or flaky skin. Different strengths are used for different purposes.'],
    ['What should I watch for?','It may sting or irritate, particularly on broken skin. Follow the directions for the specific product.']
  ],source:'https://dermnetnz.org/topics/urea',sourceName:'DermNet'},
  {name:'Tranexamic acid',aliases:['tranexamic acid','txa'],sections:[
    ['What is it?','An ingredient used in some skincare products for uneven-looking pigmentation.'],
    ['What can it help with?','Topical tranexamic acid has been studied for melasma and may help with the appearance of dark patches; results vary by formula.'],
    ['What should I watch for?','Evidence depends on the formulation studied. A product containing it will not necessarily give the same result, and any product can irritate skin.']
  ],source:'https://dermnetnz.org/topics/tranexamic-acid',sourceName:'DermNet'}
];
function normalizeName(value){return String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ')}
function findAnswer(name){const target=normalizeName(name);return answers.find(item=>item.aliases.some(alias=>normalizeName(alias)===target))||null}
module.exports={findAnswer};

