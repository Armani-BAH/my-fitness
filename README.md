# My fitness

A food and home workout diary in Arabic and English. It is a static web app: no build step and no server.

- **Diary:** kept in the browser on the phone (IndexedDB). On Android a dated copy goes to Downloads once a day, on the first quiet tap, if the diary changed. Settings can turn that off, and has a full backup and restore.
- **Photos, voice, meal plans and coach:** Google Gemini, with a free key that each person types into the app. Never put a key in this repository.
- **Barcodes:** [Open Food Facts](https://openfoodfacts.org) (ODbL).
- **Food values:** USDA SR Legacy, packaged by [TempoLife](https://tempolife.app) (CC BY 4.0), plus typical-recipe estimates.
- **Barcode reader:** [ZXing](https://github.com/zxing-js/library), licence in `zxing.LICENSE.txt`.
- **Icons:** [Lucide](https://lucide.dev), licence in `lucide.LICENSE.txt`.

Change `V` in `sw.js` with every release, or installed phones keep the old version.

To run it on a computer: `npx http-server .`

`my-fitness-1.2.apk` is a small Android app that opens this site full screen, so site updates reach it without a new APK.
