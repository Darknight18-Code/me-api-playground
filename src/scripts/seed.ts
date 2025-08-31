import mongoose from "mongoose";
import Candidate from "../models/candidate";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI || "";

async function run() {
  if (!MONGODB_URI) throw new Error("No MongoDB connection string");

  await mongoose.connect(MONGODB_URI);

  // clear old data
  await Candidate.deleteMany({});

  // insert new profile
  await Candidate.create({
    name: "Ravindra Singh",
    email: "ravijp0912@gmail.com",
    education:
      "B.Tech in Computer Science & Engineering, Manipal University Jaipur (2022–2026, GPA 7.76/10); " +
      "Diploma in CSE, Govt. Ram Chandra Khaitan Polytechnic (2021–2023, GPA 9.07/10); " +
      "Class 10, Indo Bharat International School (2020, 79.8%)",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "C++",
      "Node.js",
      "Express",
      "MongoDB",
      "TailwindCSS",
      "MERN",
      "Data Structures & Algorithms",
    ],
    projects: [
      {
        title: "Job Portal Website",
        description:
          "Full-stack job portal where employers post jobs and candidates apply with resumes. " +
          "Auth via Clerk, rich editor with Lexical, uploads via Cloudinary, AI-assisted job post generation using Gemini.",
        links: ["https://job-portal-ten-self.vercel.app/"],
        skills: [
          "Next.js",
          "TypeScript",
          "TailwindCSS",
          "MongoDB",
          "Prisma",
          "Clerk",
          "Cloudinary",
          "Lexical",
          "Gemini AI",
        ],
      },
      {
        title: "Skill-Verified Freelancing Platform",
        description:
          "Platform where service providers must pass category-specific tests before registering. " +
          "Auth with Clerk, MongoDB for profiles and certifications, random question selection, evaluation, and profile updates.",
        links: ["https://github.com/Darknight18-Code"],
        skills: ["React", "Next.js", "TypeScript", "MongoDB", "TailwindCSS", "Clerk", "Cloudinary"],
      },
      {
        title: "Resume Builder Website",
        description: "Simple resume builder made during training.",
        links: ["https://github.com/Darknight18-Code"],
        skills: ["React", "JavaScript", "TailwindCSS"],
      },
    ],
    work: [
      {
        company: "TechSonix Solutions",
        role: "Web Development Intern",
        duration: "May 2025 (4 weeks)",
        description:
          "Designed and developed responsive portfolio templates using React, Bootstrap, and TailwindCSS; " +
          "improved UI/UX understanding and frontend skills.",
      },
      {
        company: "Birla Institute",
        role: "Trainee — Web Development & Digital Marketing",
        duration: "July 2022",
        description: "Built a Resume Builder website during training.",
      },
    ],
    links: {
      github: "https://github.com/Darknight18-Code",
      linkedin: "https://www.linkedin.com/in/ravindra-singh-030748319/",
      portfolio: "", 
    },
  });

  console.log("✅ Database seeded!");
  process.exit();
}

run();
