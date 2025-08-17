const mongoose = reuire("mongoose")

const ProjectSchema = new mongoose.Schema( {
    name: { type: String, required: true, index: true },
    description: String,
    startDate: Date,
    endDate: Date,
    manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', ProjectSchema)