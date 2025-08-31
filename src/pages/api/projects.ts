import { NextApiRequest, NextApiResponse } from "next";
import { dbConnect } from "@/lib/mongoose";
import Candidate from "@/models/candidate";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  const { skill } = req.query;
  const profile = await Candidate.findOne({});
  if (!profile) return res.status(404).json({ error: "Profile not found" });

  let projects = profile.projects;
  if (skill) {
    projects = projects.filter((p: any) => p.skills.includes(skill as string));
  }
  res.status(200).json(projects);
}
