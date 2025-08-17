const mongoose = require("mongoose")

const ProjectSchema = new mongoose.Schema( {
    name: { type: String, required: true, index: true },
    description: String,
    startDate: {type:Date, default:Date.now},
    endDate: {type:Date,
      validate:{
        validator:function(v){
          return v > this.startDate;
        },
        message:"End date must be greater than start date"
      }
    },
    budget:{
      type:Number,
      min:[0,'Budget cannot be negative'],
    },
    manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', ProjectSchema)