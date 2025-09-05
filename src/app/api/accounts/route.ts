// app/api/accounts/route.ts
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb"; // Adjust path if needed
import { Account } from "@/models/Account";
import bcrypt from "bcrypt";

export async function GET() {
  await connectDB();
  const accounts = await Account.find({});
  return NextResponse.json(accounts);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  body.site = body.site.replace(/^https?:\/\//, "").split("/")[0];
  body.password = await bcrypt.hash(body.password, 10); // Mã hóa password
  const account = await Account.create(body);
  return NextResponse.json(account, { status: 201 });
}
