# OpenEstimator

MIT-licensed preliminary construction quantity and cost toolkit. [Live site](https://smit4995.github.io/OpenEstimator/).

## Usage
Open index.html with calculator.js and app.js in the same directory, or use GitHub Pages. Select a trade, input dimensions and allowance, enter material/labour/equipment rates, calculate and add lines. Rates and outputs remain metric and CAD even when imperial dimensions are selected. Asphalt density always uses t/m³; imperial paint coverage uses ft² per US gallon. Changing input units resets dimensions rather than converting existing entries.

Save named projects locally, load or delete saved projects, download JSON backups, or restore a backup. Local storage is device/browser specific and can be cleared; save explicitly and keep backups. Print / save PDF opens the browser print dialog. CSV includes line costs and totals.

## Calculations
Concrete and excavation: rectangular volume. Brickwork: net wall area divided by joint-inclusive brick module area, rounded up after allowance. Flooring: rectangular area. Painting: net area × integer coats / coverage. Asphalt: compacted volume × density. All order quantities include allowance. Material, labour and equipment rates apply to order quantity; enter zero for excluded components. Costs are rounded to cents per component. Overhead applies to subtotal, profit markup to subtotal plus overhead, and tax to the resulting amount. Verify local tax rules and rates independently. No market rates are supplied.

Preliminary estimates only; not engineering design or certified tender quantities.

## Tests
```sh
node --test tests/calculator.test.cjs
python -m unittest discover -s tests
```
The JavaScript suite covers calculation logic; browser workflows still require manual verification. Python is a legacy rectangular-volume API.

## Contributing
See CONTRIBUTING.md. AI-assisted development; external adoption is not claimed.

## License
MIT.
