// Run in mongosh: load("scenario-2.1-library.js")

db = db.getSiblingDB("library");
db.members.drop();

print("\nStep 1: Insert library members");
printjson(db.members.insertMany([
  {
    name: "Ravi",
    address: { city: "Chennai", pin: "600001" },
    borrowed: ["Python Basics", "MongoDB Guide"],
    fee: 0
  },
  {
    name: "Kumar",
    address: { city: "Chennai", pin: "600028" },
    borrowed: [],
    fee: 0
  },
  {
    name: "Sita",
    address: { city: "Mumbai", pin: "400001" },
    borrowed: ["MongoDB Guide"],
    fee: 50
  },
  {
    name: "Lakshmi",
    address: { city: "Delhi", pin: "110001" },
    borrowed: ["Python Basics"],
    fee: 120
  }
]));

print("\nDatabases:");
db.adminCommand({ listDatabases: 1 }).databases.forEach(database => {
  print(database.name, `${database.sizeOnDisk} bytes`);
});

print("\nCollections:");
print(db.getCollectionNames());

print("\nStep 2: Members in Chennai");
db.members.find(
  { "address.city": "Chennai" },
  { _id: 0, name: 1, address: 1 }
).forEach(printjson);

print("\nStep 3: Members who borrowed MongoDB Guide");
db.members.find(
  { borrowed: "MongoDB Guide" },
  { _id: 0, name: 1, borrowed: 1 }
).forEach(printjson);

print("\nStep 4: Members who borrowed both requested books");
db.members.find(
  { borrowed: { $all: ["Python Basics", "MongoDB Guide"] } },
  { _id: 0, name: 1 }
).forEach(printjson);

print("\nStep 5: Members who borrowed no books");
db.members.find(
  { borrowed: { $size: 0 } },
  { _id: 0, name: 1 }
).forEach(printjson);

print("\nStep 6: Change Sita's city to Chennai");
printjson(db.members.updateOne(
  { name: "Sita" },
  { $set: { "address.city": "Chennai" } }
));

print("\nStep 7: Members with fees greater than zero");
print(db.members.countDocuments({ fee: { $gt: 0 } }));

print("\nDrop the members collection");
print(db.members.drop());
