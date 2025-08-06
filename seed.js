const mongoose = require("mongoose");
const Book = require("./models/Book");
const Client = require("../models/Client");

const MONGO_URI = "mongodb+srv://princeghumaan123:532436@cluster0.yozr1cg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"; 

const booksData = [
  { ID: 11345, Title: "The Shining", Author: "Stephen King", Available: false },
  { ID: 12406, Title: "Rainbow Six", Author: "Tom Clancy", Available: true },
  { ID: 29937, Title: "Steve Jobs", Author: "Walter Isaacson", Available: true },
  { ID: 44444, Title: "Elon Musk", Author: "Ashley Vance", Available: false },
  { ID: 48912, Title: "Pride and Prejudice", Author: "Jane Austen", Available: true },
  { ID: 50000, Title: "Killing Floor", Author: "Lee Child", Available: false },
  { ID: 55755, Title: "Rules of Prey", Author: "John Sandford", Available: true },
  { ID: 68529, Title: "The C Programming Language", Author: "Kernighan and Ritchie", Available: true },
  { ID: 76008, Title: "On a Pale Horse", Author: "Piers Anthony", Available: true },
  { ID: 79112, Title: "Mortal Stakes", Author: "Robert B. Parker", Available: true },
  { ID: 83098, Title: "The Firm", Author: "John Grisham", Available: false },
  { ID: 86868, Title: "Exit Lines", Author: "Reginald Hill", Available: true },
  { ID: 90044, Title: "Point of Impact", Author: "Stephen Hunter", Available: false },
  { ID: 93571, Title: "Pronto", Author: "Elmore Leonard", Available: true },
  { ID: 99992, Title: "A Deadly Shade of Gold", Author: "John D. MacDonald", Available: true },
];

const clientsData = [
  { Username: "george.tsang@senecacollege.ca", IDBooksBorrowed: [44444, 50000, 83098] },
  { Username: "john@beatles.uk", IDBooksBorrowed: [] },
  { Username: "paul@beatles.uk", IDBooksBorrowed: [] },
  { Username: "george@beatles.uk", IDBooksBorrowed: [] },
  { Username: "ringo@beatles.uk", IDBooksBorrowed: [11345] },
  { Username: "mick@rollingstones.uk", IDBooksBorrowed: [90044] },
];

async function seedDB() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await Book.deleteMany({});
    await Client.deleteMany({});

    await Book.insertMany(booksData);
    await Client.insertMany(clientsData);

    console.log(" Database seeded successfully!");
    mongoose.disconnect();
  } catch (error) {
    console.error(" Error seeding database:", error);
  }
}

seedDB();
