import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@/app/generated/prisma';

const prisma = new PrismaClient()


export default async function GET(req: NextApiRequest, res: NextApiResponse) {
  try {
    console.log("Executed");
    const allPosts = await prisma.post.findMany();
    return res.status(200).json({msg:"success", data:allPosts});
  } catch (error) {
    console.error('Error creating post:', error);
    return res.json({ error: 'Internal server error'});
  }
}
