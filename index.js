import { MongoClient } from 'mongodb';

const url = 'mongodb://localhost:27017';
const dbName = 'contact';

const client = new MongoClient(url);

async function main() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db(dbName);
    const collection = db.collection('contactlist');

    // 1. insert documents
    const contacts = [
      { lastName: 'Ben', firstName: 'Moris', email: 'ben@gmail.com', age: 26 },
      { lastName: 'Kefi', firstName: 'Seif', email: 'kefi@gmail.com', age: 15 },
      { lastName: 'Emilie', firstName: 'brouge', email: 'emilie.b@gmail.com', age: 40 },
      { lastName: 'Alex', firstName: 'brown', age: 4 },
      { lastName: 'Denzel', firstName: 'Washington', age: 3 },
    ];

    await collection.insertMany(contacts);
    console.log('Inserted initial contacts');

    // display all contacts list
    console.log('\n-- All contacts --');
    console.log(await collection.find().toArray());

    // display one contact by ID (take the first one)
    const one = await collection.findOne();
    if (one) {
      console.log(`\n-- Contact by id (${one._id}) --`);
      console.log(await collection.findOne({ _id: one._id }));
    }

    // contacts with age > 18
    console.log('\n-- Contacts age > 18 --');
    console.log(await collection.find({ age: { $gt: 18 } }).toArray());

    // age>18 and name containing "ah"
    console.log('\n-- Contacts age>18 and name containing "ah" --');
    console.log(
      await collection
        .find({
          age: { $gt: 18 },
          $or: [{ firstName: /ah/i }, { lastName: /ah/i }],
        })
        .toArray()
    );

    // Update first name of Kefi Seif
    await collection.updateOne(
      { lastName: 'Kefi', firstName: 'Seif' },
      { $set: { firstName: 'Anis' } }
    );
    console.log('\n-- Updated Kefi --');
    console.log(await collection.find({ lastName: 'Kefi' }).toArray());

    // Delete contacts age < 5
    await collection.deleteMany({ age: { $lt: 5 } });
    console.log('\n-- Deleted contacts age < 5 --');

    // final list
    console.log('\n-- Final contacts list --');
    console.log(await collection.find().toArray());
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
