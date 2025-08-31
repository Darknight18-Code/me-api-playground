import { NextApiRequest, NextApiResponse } from "next";
import { dbConnect } from "@/lib/mongoose";
import Candidate from "@/models/candidate";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  const profile = await Candidate.findOne({});
  if (!profile) return res.status(404).json({ error: "Profile not found" });

  const skillsCount: Record<string, number> = {};
  profile.projects.forEach((p: any) => {
    p.skills.forEach((s: string) => {
      skillsCount[s] = (skillsCount[s] || 0) + 1;
    });
  });

  const sorted = Object.entries(skillsCount).sort((a, b) => b[1] - a[1]);
  res.status(200).json(sorted);
}
