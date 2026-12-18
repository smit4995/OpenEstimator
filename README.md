# OpenEstimator

An early-stage, dependency-free metric quantity and cost estimator for rectangular concrete and excavation work.

## Run locally
Download or clone this repository and open index.html in a browser. No account, server or API key is required.

Python developers can import estimate from estimator.py and run:

```sh
python -m unittest discover -s tests
```

## Method
Net volume = length × width × depth. Order volume = net volume × (1 + allowance/100). Cost = order volume × unit rate.

Example: 10 m × 5 m × 0.15 m, 5% allowance and CAD 200/m³ gives 7.5 m³ net, 7.875 m³ order volume and CAD 1,575 estimated cost.

Preliminary estimates only. Verify dimensions, rates, waste and scope independently. Taxes, labour and delivery are excluded unless included in the rate.

## Roadmap
- CSV export and multiple line items
- Additional geometry
- Browser calculation tests and accessibility review

## Contributing
Report reproducible bugs or propose features through GitHub Issues. Include expected and actual results and avoid confidential project data. For calculation changes, include tests and explain assumptions.

## Licence
MIT. This initial prototype was developed with AI assistance. No external adoption or contributors are claimed.
