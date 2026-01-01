import mongoose from "mongoose";

function connect_db(url) {
  mongoose
    .connect(url)

    .then(() => {
      console.log("DATABASE CONNECTED PROPERLY");
    })
    .catch((err) => {
      console.log(`MONGODB CONNECTION ERROR ${err}`);
    });
}

export default connect_db;
