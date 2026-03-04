import { PushcutType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function notifyPushcut(type: PushcutType, title: string, body: string) {
  const endpoints = await prisma.pushcutEndpoint.findMany({ where: { type } });
  await Promise.all(
    endpoints.map(async (endpoint) => {
      try {
        await fetch(endpoint.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, text: body })
        });
      } catch {
        // ignore endpoint errors for resilience
      }
    })
  );
}
