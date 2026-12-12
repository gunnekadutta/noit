// Rebuild Noit's search index from the Open Beauty Facts public TSV export.
// Usage: node scripts/build-catalogue-index.cjs path/to/en.openbeautyfacts.org.products.csv.gz
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const source = process.argv[2];
if (!source) throw new Error('Supply the path to the Open Beauty Facts .csv.gz export.');
const csv = zlib.gunzipSync(fs.readFileSync(source)).toString('utf8');
const products = [];
let row = [], field = '', quoted = false, columns;
// Community tags are incomplete, so classify conservatively using names and
// categories. Exclusions take precedence to avoid beauty and hair products.
function isSkincare(name, categories) {
  const text = (name + ' ' + categories).toLowerCase().replace(/[-_]/g, ' ');
  if (/\b(make\s?up|mascaras?|lipsticks?|lip gloss|foundations?|concealers?|eyeliners?|eyeshadow|eye shadow|blush|nails?|powders?|perfumes?|parfums?|colognes?|eau de toilette|eau de parfum|body mists?|deodorants?|antiperspirants?|shampoos?|conditioners?|hair|scalp|dandruff|frizz|toothpastes?|mouthwash|toothbrush|razor|shaving|shave|aftershave)\b/.test(text)) return false;
  return /\b(skin\s?care|skin|facial|face|cleanser|cleansing|moisturi[sz]\w*|hydrating|hydration|cream|creme|cr[eè]me|lotion|serum|toner|sunscreen|sun\s?screen|sunblock|sun\s?care|sun protection|solaire|protecao solar|mask|masque|exfoliat\w*|scrub|lip balm|lip care|body wash|hand wash|soothing gel|aloe vera gel|cuidados com a pele)\b/.test(text);
}
function hasIngredientList(text) {
  return text.length >= 25 && text.split(/[,;\n]/).filter(part => part.trim().length > 1).length >= 3;
}
function saveRow() {
  if (!columns) { columns = row; return; }
  const value = name => row[columns.indexOf(name)] || '';
  const code = value('code').trim();
  const name = value('product_name').trim().replace(/\s+/g, ' ');
  const brand = value('brands_en').trim().replace(/\s+/g, ' ');
  const categories = value('categories_tags').trim();
  const ingredients = value('ingredients_text').trim().replace(/\s+/g, ' ').slice(0, 10000);
  const image = value('image_url').trim();
  if (/^\d{8,14}$/.test(code) && name && name.length <= 180 && isSkincare(name, categories) && hasIngredientList(ingredients)) products.push([code, name, brand.slice(0, 100), ingredients, image, categories]);
}
for (let i = 0; i < csv.length; i++) {
  const c = csv[i];
  if (quoted) {
    if (c === '"' && csv[i + 1] === '"') { field += '"'; i++; }
    else if (c === '"') quoted = false;
    else field += c;
  } else if (c === '"' && field === '') quoted = true;
  else if (c === '\t') { row.push(field); field = ''; }
  else if (c === '\n') { row.push(field.replace(/\r$/, '')); field = ''; saveRow(); row = []; }
  else field += c;
}
if (field || row.length) { row.push(field); saveRow(); }
let result = JSON.stringify({source:'Open Beauty Facts contributors', licence:'ODbL-1.0', source_url:'https://world.openbeautyfacts.org/data', generated:new Date().toISOString().slice(0,10), products});
result = result.replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const destination = path.join(__dirname, '..', 'outputs', 'catalogue-index.json');
fs.writeFileSync(destination, result, 'utf8');
console.log(`Wrote ${products.length} named products to ${destination}`);

