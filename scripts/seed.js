/*
  scripts/seed.js
  Seed script for librarian-backend project
  - Avoids duplicate categories
  - Cleans phone numbers for numeric fields
  - Ensures unique emails for members
  - Drops problematic index on shelves.label
  - Connects via X.509 certificate
*/

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { faker } = require('@faker-js/faker');

// Load environment variables
dotenv.config();

// Import models (adjust paths if necessary)
const Author = require('../models/Author');
const Book = require('../models/Book');
const Member = require('../models/Member');
const Category = require('../models/Category');
const Publisher = require('../models/Publisher');
const Shelf = require('../models/Shelf');
const Borrowing = require('../models/Borrowing');

// Connect to MongoDB with X.509
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      tls: true,
      tlsCertificateKeyFile: process.env.USER_CERTIFICATE_PATH,
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✔ Connected to MongoDB (X.509)');
  } catch (error) {
    console.error('✖ MongoDB connection error:', error);
    process.exit(1);
  }
}

// Clear all collections
async function clearData() {
  await Promise.all([
    Author.deleteMany(),
    Book.deleteMany(),
    Member.deleteMany(),
    Category.deleteMany(),
    Publisher.deleteMany(),
    Shelf.deleteMany(),
    Borrowing.deleteMany(),
  ]);
  console.log('✔ Cleared old data.');
}

// Create authors
async function createAuthors(count = 10) {
  const authors = Array.from({ length: count }).map(() => ({
    name: faker.person.fullName(),
    bio: faker.lorem.paragraph(),
  }));

  await Author.insertMany(authors);
  console.log(`✔ ${count} authors created.`);
  return authors;
}

// Create categories with unique names
async function createCategories(count = 5) {
  const names = new Set();
  while (names.size < count) {
    names.add(faker.commerce.department());
  }
  const categories = Array.from(names).map(name => ({ name }));

  await Category.insertMany(categories);
  console.log(`✔ ${categories.length} categories created.`);
  return categories;
}

// Create publishers, cleaning phone numbers
async function createPublishers(count = 5) {
  const pubs = Array.from({ length: count }).map(() => {
    const rawPhone = faker.phone.number();
    const digitsOnly = rawPhone.replace(/\D/g, '');
    return {
      name: faker.company.name(),
      address: faker.location.streetAddress(),
      email: faker.internet.email(),
      contactNumber: Number(digitsOnly) || 0,
    };
  });

  await Publisher.insertMany(pubs);
  console.log(`✔ ${count} publishers created.`);
  return pubs;
}

// Create shelves
async function createShelves(count = 5) {
  const shelves = Array.from({ length: count }).map(() => ({
    name: `Shelf ${faker.number.int({ min: 1, max: 1000 })}`,
  }));

  await Shelf.insertMany(shelves);
  console.log(`✔ ${count} shelves created.`);
  return shelves;
}

// Create members ensuring unique emails and numeric phone
async function createMembers(count = 10) {
  const emails = new Set();
  while (emails.size < count) {
    emails.add(faker.internet.email());
  }

  const members = Array.from(emails).map(email => {
    const rawPhone = faker.phone.number();
    const digitsOnly = rawPhone.replace(/\D/g, '');
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      contactNumber: Number(digitsOnly) || 0,
      address: faker.location.streetAddress(),
      email,
    };
  });

  await Member.insertMany(members);
  console.log(`✔ ${count} members created.`);
  return members;
}

// Create books (use names, not ObjectIds)
async function createBooks(authors, categories, publishers, count = 20) {
  const books = Array.from({ length: count }).map(() => ({
    title: faker.lorem.words(3),
    isbn: faker.number.int({ min: 1e9, max: 9999999999 }).toString(),
    author: faker.helpers.arrayElement(authors).name,
    category: faker.helpers.arrayElement(categories).name,
    publisher: faker.helpers.arrayElement(publishers).name,
    year: faker.date.past({ years: 50 }).getFullYear(),
  }));

  await Book.insertMany(books);
  console.log(`✔ ${count} books created.`);
  return books;
}

// Create borrowings
async function createBorrowings(members, books, shelves, count = 15) {
  const borrowings = Array.from({ length: count }).map(() => ({
    memberName: `${faker.helpers.arrayElement(members).firstName} ${faker.helpers.arrayElement(members).lastName}`,
    bookName: faker.helpers.arrayElement(books).title,
    shelf: faker.helpers.arrayElement(shelves).name,
    collectionName: faker.lorem.words(2),
    requestDate: faker.date.past(),
  }));

  await Borrowing.insertMany(borrowings);
  console.log(`✔ ${count} borrowings created.`);
}

// Main seeding function
async function seed() {
  await connectDB();

  // Drop unique index on shelves.label to avoid duplicate null error
  try {
    await mongoose.connection.db.collection('shelves').dropIndex('label_1');
    console.log('✔ Dropped unique index on shelves.label');
  } catch (err) {
    if (err.codeName === 'IndexNotFound' || /does not exist/.test(err.message)) {
      console.log('✔ No unique index on shelves.label found');
    } else {
      console.error('✖ Error dropping shelves.label index:', err);
      process.exit(1);
    }
  }

  await clearData();

  const authors = await createAuthors(10 * 2);
  const categories = await createCategories(5 * 2);
  const publishers = await createPublishers(5 * 2);
  const shelves = await createShelves(5 * 2);
  const members = await createMembers(10 * 2);
  const books = await createBooks(authors, categories, publishers, 20 * 2);
  await createBorrowings(members, books, shelves, 15 * 2);

  mongoose.connection.close();
  console.log('✨ Seeding completed and connection closed!');
}

// Execute seeding
seed();
