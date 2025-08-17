
const Project = require("../models/Project.model");
const { created } = require("../utils/apiResponse");
const createProject = async (req,res)=>{
    try {
        const  body = {...req.body,manager:req.user._id}
        const project = await Project.create(body);

        return created(res,{project},'Project created successfully');
    } catch (error) {
        console.log("error in createProject:",error.message);
        return res.status(500).json({message:error.message});
    }
}

module.exports = {createProject};