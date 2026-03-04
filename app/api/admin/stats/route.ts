import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const country = req.nextUrl.searchParams.get("country") || undefined;
  const from = req.nextUrl.searchParams.get("from");
  const to = req.nextUrl.searchParams.get("to");

  const where: any = {
    ...(country ? { country } : {}),
    ...(from || to ? { createdAt: { ...(from ? { gte: new Date(from) } : {}), ...(to ? { lte: new Date(to) } : {}) } } : {})
  };

  const orders = await prisma.order.findMany({ where });
  const totalRevenue = orders.filter((o) => o.status === "PAID").reduce((acc, o) => acc + Number(o.amount), 0);

  const byDay = Object.values(orders.reduce((acc: any, o) => {
    const key = o.createdAt.toISOString().slice(0, 10);
    acc[key] = acc[key] || { date: key, sales: 0, revenue: 0 };
    acc[key].sales += 1;
    acc[key].revenue += Number(o.amount);
    return acc;
  }, {}));

  const byHour = Object.values(orders.reduce((acc: any, o) => {
    const key = `${o.createdAt.getHours()}:00`;
    acc[key] = acc[key] || { hour: key, sales: 0 };
    acc[key].sales += 1;
    return acc;
  }, {}));

  const byCountry = Object.values(orders.reduce((acc: any, o) => {
    const key = o.country || "N/A";
    acc[key] = acc[key] || { country: key, sales: 0 };
    acc[key].sales += 1;
    return acc;
  }, {}));

  return NextResponse.json({ totalRevenue, byDay, byHour, byCountry, totalSales: orders.length });
}
