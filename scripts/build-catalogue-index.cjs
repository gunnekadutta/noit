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
function saveRow() {
  if (!columns) { columns = row; return; }
  const value = name => row[columns.indexOf(name)] || '';
  const code = value('code').trim();
  const name = value('product_name').trim().replace(/\s+/g, ' ');
  const brand = value('brands_en').trim().replace(/\s+/g, ' ');
  if (/^\d{8,14}$/.test(code) && name && name.length <= 180) products.push([code, name, brand.slice(0, 100)]);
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

