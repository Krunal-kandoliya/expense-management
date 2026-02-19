const userModel = require("../models/userModel");

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email, password });
    if (!user) {
      return res.status(404).send({
        success: false,
      });
    }
    res.status(200).send({
      success: true,
      user,
    });
  } catch (error) {
    res.status(400).send({
      success: false,
      error,
    });
  }
};

const registerController = async(req,res) => {
    try {
      const newuser= new userModel(req.body)
      await newuser.save()
      res.status(200).send({
        success:true,
    newuser
      })  
    } catch (error) {
      res.status(400).send({
        success:false,
        error
      })  
    }
};

module.exports = { loginController, registerController };
