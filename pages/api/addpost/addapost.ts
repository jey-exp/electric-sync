// app/api/addpost/route.ts
import {NextApiRequest, NextApiResponse} from "next"
import { PrismaClient } from '@/app/generated/prisma';

const prisma = new PrismaClient();

export default async function POST(req: NextApiRequest, res : NextApiResponse) {
  try {
    const { title, content, published } = await req.body;

    if (!title || !content) {
      return res.json({ msg: 'Missing required fields' });
    }

    const newPost = await prisma.post.create({
      data: {
        title,
        content,
        published: !!published,
      },
    });

    return res.json({msg:"success", data:newPost});
  } catch (error) {
    console.error('Error creating post:', error);
    return res.json({ msg: "error", error: 'Internal server error' });
  }
}
