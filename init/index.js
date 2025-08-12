const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
require("dotenv").config({ path: __dirname + "/../.env" });

// const MONGO_URL = "mongodb://127.0.0.1:27017/Wonderlust";


const MONGO_URL = process.env.MONGO_URL;


main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6805e65e3870c0d99778ee06",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
