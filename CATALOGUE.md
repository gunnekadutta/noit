# Product search catalogue

Noit's product suggestions use a snapshot of skincare product names, brands, barcodes and ingredient lists from Open Beauty Facts and its contributors. The database and this derived index are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The current index records its source, licence and snapshot date in `outputs/catalogue-index.json`.

The community catalogue is filtered to records that look like skincare and contain a list of at least three ingredients; obvious makeup, perfumes, haircare and other non-skincare products are excluded. This conservative name/category filter can still make mistakes or omit legitimate products. Contributor-supplied lists can be incomplete or out of date, and a barcode can cover more than one formula over time. Noit marks these records as unverified. Product photos from Open Beauty Facts contributors are licensed under [CC BY-SA](https://creativecommons.org/licenses/by-sa/3.0/).

`outputs/brand-products.json` contains a separate snapshot of skincare products and ingredient lists published on Dot & Key, Plum, Nivea India, Be Bodywise and Minimalist product pages. Each entry links to its brand page and remains unreviewed; a published list may differ from the packaging or change. It is not part of the Open Beauty Facts database. The remaining requested brands are represented only where the community snapshot has usable entries; the catalogue is not exhaustive.

To refresh the search index, download the [Open Beauty Facts TSV export](https://static.openbeautyfacts.org/data/en.openbeautyfacts.org.products.csv.gz), then run:

```powershell
node scripts/build-catalogue-index.cjs path/to/en.openbeautyfacts.org.products.csv.gz
```

Commit and deploy the regenerated `outputs/catalogue-index.json`. Only records with a searchable name, an 8–14 digit barcode, a plausible ingredient list, and a skincare name/category are included. The brand-page snapshot is maintained separately and needs its own source review and refresh.

