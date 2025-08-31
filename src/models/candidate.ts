import mongoose, { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  links: [{ type: String }],
  skills: [{ type: String }],
});

const WorkSchema = new Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, required: true },
});

const CandidateSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    education: { type: String, required: true }, 
    skills: [{ type: String }],
    projects: [ProjectSchema],
    work: [WorkSchema],
    links: {
      github: { type: String },
      linkedin: { type: String },
      portfolio: { type: String },
    },
  },
  { timestamps: true } 
);

const Candidate = models.Candidate || model("Candidate", CandidateSchema);
export default Candidate;
