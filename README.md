# MongoDB Set 2 - Scenarios 2.1 and 2.2

This workspace contains Mongosh scripts for:

- [Scenario 2.1 - Library Members](scenario-2.1-library.js)
- [Scenario 2.2 - Sales Report](scenario-2.2-sales.js)

## Run

Open a terminal in this folder and start MongoDB Shell:

```text
mongosh
```

Then run each script:

```javascript
load("scenario-2.1-library.js")
load("scenario-2.2-sales.js")
```

Scenario 2.1 creates the `library.members` collection, changes Sita's city, reports the fee count, and drops the collection. Scenario 2.2 creates `sales.orders` and demonstrates the required aggregation pipeline.
