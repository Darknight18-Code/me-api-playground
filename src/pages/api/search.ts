import { NextApiRequest, NextApiResponse } from "next";
import { dbConnect } from "@/lib/mongoose";
import Candidate from "@/models/candidate";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  const { q } = req.query;
  const profile = await Candidate.findOne({});
  if (!profile) return res.status(404).json({ error: "Profile not found" });

  const term = (q as string).toLowerCase();
  const results = {
    skills: profile.skills.filter((s: string) => s.toLowerCase().includes(term)),
    projects: profile.projects.filter((p: any) =>
      p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
    ),
  };

  res.status(200).json(results);
}
