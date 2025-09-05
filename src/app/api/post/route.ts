// app/api/post/route.ts
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb"; // Adjust path
import { Account } from "@/models/Account";
import { Post } from "@/models/Post";
import { sitePosters } from "@/playwright";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { title, content, price, location, accountIds } = body; // Now accepts array of accountIds

    if (!Array.isArray(accountIds) || accountIds.length === 0) {
      return NextResponse.json(
        { success: false, error: "At least one account ID is required" },
        { status: 400 }
      );
    }

    const results = await Promise.all(
      accountIds.map(async (accountId: string) => {
        const account = await Account.findById(accountId);
        if (!account) {
          return {
            success: false,
            error: `Account ${accountId} not found`,
            accountId,
          };
        }

        // Normalize site to domain
        let normalizedSite = account.site
          .replace(/^https?:\/\//, "") // Remove protocol
          .split("/")[0]; // Take domain part

        const poster = sitePosters[normalizedSite];
        if (!poster) {
          return {
            success: false,
            error: `No posting function for site ${normalizedSite}`,
            accountId,
          };
        }

        try {
          const url = await poster({
            username: account.username,
            password: account.password,
            title,
            content,
            price,
            location,
          });

          const newPost = await Post.create({
            title,
            content,
            price,
            location,
            url,
            accountId: account._id,
          });

          return { success: true, url, postId: newPost._id, accountId };
        } catch (err) {
          return { success: false, error: (err as Error).message, accountId };
        }
      })
    );

    return NextResponse.json({ success: true, results });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: (err as Error).message },
      { status: 500 }
    );
  }
}
