const { ObjectId } = require("mongodb");
const { getdb } = require("../config/db");

const userCollection = () => {
  return getdb().collection("users");
};

const createuser = async (userdata) => {
  return await userCollection().insertOne(userdata);
};

const getallusers = async () => {
  return await userCollection().find().toArray();
};

const getuserbyid = async (id) => {
    
  return await userCollection().findOne({
    
    _id: new ObjectId(id),
  });
};

const updateuser = async (id, data) => {
  return await userCollection().updateOne(
    {
      _id: new ObjectId(id),
    },
    { $set: data },
  );
};

const deleteuser = async (id) => {
  return await userCollection().deleteOne({
    _id: new ObjectId(id),
  });
};

module.exports = {
  createuser,
  getallusers,
  getuserbyid,
  updateuser,
  deleteuser,
};
