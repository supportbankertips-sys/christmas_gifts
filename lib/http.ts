import { NextResponse } from "next/server";
export function fail(message: string, status = 400) {
  return NextResponse.json({ ok: false, message }, { status });
}
export function ok(data: unknown, status = 200) {
  return NextResponse.json({ ok: true, ...((data && typeof data === "object") ? data : { data }) }, { status });
}
