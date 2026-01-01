import mongoose from "mongoose";

function connect_db(url) {
  mongoose.connect(url);
}
export default connect_db;
