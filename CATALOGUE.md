# Product search catalogue

Noit's product suggestions use a snapshot of product names, brands and barcodes from Open Beauty Facts and its contributors. The database and this derived index are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The current index records its source, licence and snapshot date in `outputs/catalogue-index.json`.

The catalogue is community-contributed. Names, images and ingredient lists can be missing or out of date, and a barcode can cover more than one formula over time. Noit marks these records as unverified. Product photos from Open Beauty Facts contributors are licensed under [CC BY-SA](https://creativecommons.org/licenses/by-sa/3.0/).

To refresh the search index, download the [Open Beauty Facts TSV export](https://static.openbeautyfacts.org/data/en.openbeautyfacts.org.products.csv.gz), then run:

```powershell
node scripts/build-catalogue-index.cjs path/to/en.openbeautyfacts.org.products.csv.gz
```

Commit and deploy the regenerated `outputs/catalogue-index.json`. Only records with a searchable name and an 8–14 digit barcode are included. Ingredient lists and photos are fetched separately when a product is selected.

