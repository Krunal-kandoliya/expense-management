const transationModel = require("../models/transationModel");
const moment = require("moment");

const getalltransation = async (req, res) => {
  try {
    const { freq, selectdate, type } = req.body;
    const transation = await transationModel.find({
      ...(freq !== "custom"
        ? {
            date: {
              $gt: moment().subtract(Number(freq), "d").toDate(),
            },
          }
        : {
            date: {
              $gte: selectdate[0],
              $lte: selectdate[1],
            },
          }),
      userid: req.body.userid,
      ...(type !== "all" && { type }),
    });

    res.status(200).send({
      success: true,
      message: "All transation fetched succefull",
      transation,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error In Transation Api",
      error,
    });
  }
};

const addtransation = async (req, res) => {
  try {
    const transation = new transationModel(req.body);
    await transation.save();
    res.status(201).send({
      success: true,
      message: "New transation created succefull",
      transation,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      error,
    });
  }
};

const edittransation=async(req,res)=>{
  try {
    await transationModel.findOneAndUpdate({_id:req.body.transationId},req.body.payload)
    res.status(200).send({
      success:true,
      message:"Edit Succesfull"
    })
  } catch (error) {
    console.log(error)
    res.status(404).send({
      success:false,
      message:"Not Edit"
    })
  }
}

const deletetransation=async(req,res)=>{
  try {
    await transationModel.findByIdAndDelete({_id:req.body.transationId})
    res.status(200).send({
      success:true,
      message:"Delete Succesfull"
    })
  } catch (error) {
    console.log(error)
    res.status(404).send({
      success:false,
      message:"Not Delete"
  })
}}

module.exports = { getalltransation, addtransation,edittransation,deletetransation }
