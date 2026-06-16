const userservice = require("../services/user.service");

const createuser = async (req, res) => {
  try {
    const result = await userservice.createuser(req.body);
    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getallusers = async (req, res) => {
  try {
    const result = await userservice.getallusers();
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getuserbyid = async (req, res) => {
  try {
    const result = await userservice.getuserbyid(req.params.id);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateuser = async (req, res) => {
  try {
    const result = await userservice.updateuser(req.params.id, req.body);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteuser = async (req, res) => {
  try {
    const result = await userservice.deleteuser(req.params.id);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createuser,
  getallusers,
  getuserbyid,
  updateuser,
  deleteuser,
};
