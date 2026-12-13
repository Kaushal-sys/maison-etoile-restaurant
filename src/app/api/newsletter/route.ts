import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");
const memorySubscribers: string[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    let list: string[] = [...memorySubscribers];
    try {
      const raw = await fs.readFile(NEWSLETTER_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed;
    } catch {
      // ignore if file does not exist yet
    }

    if (!list.includes(email)) {
      list.push(email);
      memorySubscribers.push(email);
      try {
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.writeFile(NEWSLETTER_FILE, JSON.stringify(list, null, 2), "utf-8");
      } catch {
        // fallback gracefully
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Welcome to the Maison Étoile private journal.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to subscribe right now. Please try again." },
      { status: 500 }
    );
  }
}
