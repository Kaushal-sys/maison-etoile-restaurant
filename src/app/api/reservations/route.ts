import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export interface ReservationRecord {
  confirmationCode: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
  createdAt: string;
  status: "CONFIRMED";
}

const DATA_DIR = path.join(process.cwd(), ".data");
const STORE_FILE = path.join(DATA_DIR, "reservations.json");

// Fallback in-memory store in case filesystem writes are restricted in serverless envs
const memoryReservations: ReservationRecord[] = [];

async function readReservations(): Promise<ReservationRecord[]> {
  try {
    const raw = await fs.readFile(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return memoryReservations;
  }
}

async function writeReservations(records: ReservationRecord[]): Promise<void> {
  memoryReservations.length = 0;
  memoryReservations.push(...records);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_FILE, JSON.stringify(records, null, 2), "utf-8");
  } catch {
    // Graceful fallback to memory store
  }
}

const VALID_TIMES = [
  "12:30",
  "13:00",
  "13:30",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  const existing = await readReservations();
  if (!date) {
    return NextResponse.json({
      totalBookings: existing.length,
      availableTimes: VALID_TIMES,
    });
  }

  // Count tables booked per slot (max 6 tables per seating slot in intimate salon)
  const slotCounts: Record<string, number> = {};
  for (const r of existing) {
    if (r.date === date) {
      slotCounts[r.time] = (slotCounts[r.time] || 0) + 1;
    }
  }

  const slots = VALID_TIMES.map((time) => ({
    time,
    remainingTables: Math.max(0, 6 - (slotCounts[time] || 0)),
    available: (slotCounts[time] || 0) < 6,
  }));

  return NextResponse.json({ date, slots });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const date = typeof body.date === "string" ? body.date.trim() : "";
    const time = typeof body.time === "string" ? body.time.trim() : "";
    const guests = Number(body.guests);
    const specialRequests =
      typeof body.specialRequests === "string" ? body.specialRequests.trim().slice(0, 500) : "";

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please provide a valid email address.";
    }
    if (!/^[+\d\s().-]{7,20}$/.test(phone)) {
      errors.phone = "Please enter a valid contact telephone number.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.date = "Please select a preferred date.";
    } else {
      const selectedDate = new Date(`${date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(selectedDate.getTime()) || selectedDate < today) {
        errors.date = "Reservations must be scheduled for today or a future date.";
      }
      // Monday (1) & Tuesday (2) are Private Salons Only — guide guests
      const dayOfWeek = selectedDate.getDay();
      if (dayOfWeek === 1 || dayOfWeek === 2) {
        errors.date =
          "Monday & Tuesday are reserved for Private Salons. Please select Wednesday through Sunday.";
      }
    }

    if (!VALID_TIMES.includes(time)) {
      errors.time = "Please choose one of our evening or weekend lunch seatings.";
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      errors.guests = "Online reservations accommodate 1 to 8 guests. For larger parties, please contact our concierge.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted reservation details.",
          errors,
        },
        { status: 400 }
      );
    }

    const existing = await readReservations();
    const slotBookings = existing.filter((r) => r.date === date && r.time === time);
    if (slotBookings.length >= 6) {
      return NextResponse.json(
        {
          ok: false,
          message: "This seating time is currently fully committed. Please select another seating.",
          errors: { time: "This seating is no longer available." },
        },
        { status: 409 }
      );
    }

    const confirmationCode = `ME-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const record: ReservationRecord = {
      confirmationCode,
      fullName,
      email,
      phone,
      date,
      time,
      guests,
      specialRequests,
      createdAt: new Date().toISOString(),
      status: "CONFIRMED",
    };

    existing.push(record);
    await writeReservations(existing);

    return NextResponse.json(
      {
        ok: true,
        reservation: record,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "We encountered an unexpected error processing your reservation. Please try again.",
      },
      { status: 500 }
    );
  }
}
