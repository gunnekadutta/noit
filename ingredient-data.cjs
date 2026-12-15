'use strict';
// Curated label notes. The presence of an ingredient is not a safety verdict.
const rules=[
  {terms:['glycerin','glycerine','glycerol'],name:'Glycerin',note:'A humectant that helps attract water to the skin.',source:'https://dermnetnz.org/topics/moisturisers'},
  {terms:['sodium hyaluronate','hyaluronic acid'],name:'Hyaluronic acid / sodium hyaluronate',note:'Humectants that help attract water. A label does not tell us how hydrating the finished product is.',source:'https://dermnetnz.org/topics/moisturisers'},
  {terms:['butylene glycol'],name:'Butylene glycol',note:'Used in cosmetics as a solvent and humectant.',source:'https://pubchem.ncbi.nlm.nih.gov/compound/Butylene-glycol'},
  {terms:['phenoxyethanol'],name:'Phenoxyethanol',note:'A preservative that helps protect a formula from microbes. Some people can be sensitive to preservatives.',source:'https://www.fda.gov/cosmetics/cosmetic-ingredients/preservatives-cosmetics'},
  {terms:['parfum','fragrance'],name:'Fragrance / parfum',note:'Fragrance can cause irritation or an allergic reaction in some people.',source:'https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics'},
  {terms:['linalool','limonene','citronellol','geraniol','amyl cinnamal','hydroxycitronellal'],name:'Listed fragrance allergens',note:'These fragrance ingredients can cause reactions in people who are allergic to them.',source:'https://www.fda.gov/cosmetics/cosmetic-ingredients/allergens-cosmetics'},
  {terms:['salicylic acid'],name:'Salicylic acid',note:'An exfoliating ingredient often used for acne. It can dry or irritate skin for some people.',source:'https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment'},
  {terms:['azelaic acid'],name:'Azelaic acid',note:'Used in some acne treatments and for the look of dark marks. It can cause irritation for some people.',source:'https://www.aad.org/public/diseases/acne/derm-treat/treat'},
  {terms:['benzoyl peroxide'],name:'Benzoyl peroxide',note:'An acne-treatment ingredient that can dry or irritate skin and may bleach fabric.',source:'https://www.aad.org/public/diseases/acne/diy/back-acne'},
  {terms:['melaleuca alternifolia leaf oil','melaleuca alternifolia (tea tree) leaf oil','melaleuca alternifolia oil','tea tree oil','tea tree leaf oil'],name:'Tea tree oil',note:'It is used in some acne products, but evidence is limited. It can cause redness or irritation for some people.',source:'https://www.nccih.nih.gov/health/tea-tree-oil'},
  {terms:['glycolic acid','lactic acid'],name:'Alpha hydroxy acids',note:'Exfoliating acids can help with surface texture but may irritate or dry skin, especially with frequent use.',source:'https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids'},
  {terms:['retinol'],name:'Retinol',note:'A vitamin A ingredient that can cause dryness or irritation; the concentration and complete formula matter.',source:'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol'},
  {terms:['panthenol'],name:'Panthenol',note:'Provitamin B5 is used in moisturising skincare formulations.',source:'https://pubchem.ncbi.nlm.nih.gov/compound/Panthenol'},
  {terms:['ceramide np','ceramide ap','ceramide eop','cholesterol','squalane','hydrogenated lecithin'],name:'Barrier-related ingredients',note:'These ingredients can help support or soften skin, though a label alone does not establish how the finished formula performs.',source:'https://dermnetnz.org/topics/moisturisers'},
  {terms:['pelargonium graveolens flower oil'],name:'Geranium flower oil',note:'A fragrant plant oil. Fragrance ingredients can cause irritation or allergy for some people.',source:'https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics'},
  {terms:['niacinamide'],name:'Niacinamide',note:'A form of vitamin B3 used in skincare. Responses depend on the formula and the person.',source:'https://pubchem.ncbi.nlm.nih.gov/compound/Niacinamide'},
  {terms:['potassium myristate','potassium palmitate','potassium laurate','potassium stearate','potassium behenate'],name:'Potassium fatty acid salts',note:'Cleansing agents that help remove oil and dirt. How drying a cleanser feels depends on the complete formula and your skin.',source:'https://pubchem.ncbi.nlm.nih.gov/compound/Potassium-myristate'},
  {terms:['sodium methyl cocoyl taurate'],name:'Sodium methyl cocoyl taurate',note:'A cleansing surfactant used to help remove dirt and oil.',source:'https://pubchem.ncbi.nlm.nih.gov/compound/Sodium-methyl-cocoyl-taurate'},
  {terms:['disodium edta','trisodium edta'],name:'EDTA salts',note:'Chelating agents used to bind metal ions and help keep a formula stable.',source:'https://pubchem.ncbi.nlm.nih.gov/compound/Disodium-EDTA'}
];
function normalize(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ')}
function checkIngredients(text){const tokens=String(text).split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);const normalized=tokens.map(normalize);const findings=rules.map(rule=>({name:rule.name,note:rule.note,source:rule.source,matched:rule.terms.filter(term=>normalized.includes(normalize(term)))})).filter(item=>item.matched.length);const matched=new Set(findings.flatMap(item=>item.matched.map(normalize)));return {findings,unrecognised:tokens.filter((_,i)=>!matched.has(normalized[i]))}}
module.exports={rules,checkIngredients};

