import { NextApiRequest, NextApiResponse } from "next";
import { dbConnect } from "@/lib/mongoose";
import Candidate from "@/models/candidate";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === "GET") {
    const profile = await Candidate.findOne({});
    return res.status(200).json(profile);
  }

  if (req.method === "POST") {
    const created = await Candidate.create(req.body);
    return res.status(201).json(created);
  }

  if (req.method === "PUT") {
    const updated = await Candidate.findOneAndUpdate({}, req.body, { new: true });
    return res.status(200).json(updated);
  }

  res.setHeader("Allow", ["GET", "POST", "PUT"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
