import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Contact delivery has not been configured." },
    { status: 501 },
  );
}
