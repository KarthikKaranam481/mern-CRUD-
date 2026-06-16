const usermodel=require("../models/user.models");

const createuser=async(data)=>{
    if(!data.name){
        throw new Error("name required");
    }
    return await usermodel.createuser(data);
};

const getallusers=async()=>{
    return await usermodel.getallusers();
};

const getuserbyid=async(id)=>{
    return await usermodel.getuserbyid(id);
};

const updateuser=async(id,data)=>{
    return await usermodel.updateuser(id,data);
};

const deleteuser=async(id)=>{
    return await usermodel.deleteuser(id);
};

module.exports={
    createuser,
    getallusers,
    getuserbyid,
    updateuser,
    deleteuser,
}