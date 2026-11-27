// Run in mongosh: load("scenario-2.2-sales.js")

db = db.getSiblingDB("sales");
db.orders.drop();

print("\nStep 1: Insert sales orders");
printjson(db.orders.insertMany([
  { orderId: 1, customer: "Arun", category: "Electronics", product: "Laptop", qty: 1, price: 55000 },
  { orderId: 2, customer: "Divya", category: "Electronics", product: "Mouse", qty: 2, price: 500 },
  { orderId: 3, customer: "Arun", category: "Stationery", product: "Pen", qty: 10, price: 40 },
  { orderId: 4, customer: "Meena", category: "Stationery", product: "Notebook", qty: 20, price: 10 },
  { orderId: 5, customer: "Divya", category: "Electronics", product: "Headphones", qty: 1, price: 1500 },
  { orderId: 6, customer: "Karthik", category: "Furniture", product: "Chair", qty: 2, price: 3500 }
]));

print("\nStep 2: Electronics orders");
db.orders.aggregate([
  { $match: { category: "Electronics" } },
  { $project: { _id: 0, orderId: 1, product: 1 } }
]).forEach(printjson);

print("\nStep 3: Line totals");
db.orders.aggregate([
  {
    $project: {
      _id: 0,
      orderId: 1,
      customer: 1,
      lineTotal: { $multiply: ["$qty", "$price"] }
    }
  }
]).forEach(printjson);

print("\nStep 4: Quantity by category");
db.orders.aggregate([
  { $group: { _id: "$category", totalQty: { $sum: "$qty" } } }
]).forEach(printjson);

print("\nStep 5: Revenue and average price by category");
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      revenue: { $sum: { $multiply: ["$qty", "$price"] } },
      avgPrice: { $avg: "$price" }
    }
  },
  { $sort: { revenue: -1 } },
  { $project: { _id: 1, revenue: 1, avgPrice: { $round: ["$avgPrice", 0] } } }
]).forEach(printjson);

print("\nStep 6: Top two customers by spend");
db.orders.aggregate([
  {
    $group: {
      _id: "$customer",
      spent: { $sum: { $multiply: ["$qty", "$price"] } }
    }
  },
  { $sort: { spent: -1 } },
  { $limit: 2 }
]).forEach(printjson);
