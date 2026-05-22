import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { createHash } from "crypto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class IdempotencyService {
  constructor(private readonly prisma: PrismaService) {}

  hashPayload(payload: unknown): string {
    return createHash("sha256").update(JSON.stringify(payload)).digest("hex");
  }

  async assertNotUsed(
    scope: string,
    key: string,
    payload: unknown,
  ): Promise<void> {
    const requestHash = this.hashPayload(payload);
    const existing = await this.prisma.idempotencyRecord.findUnique({
      where: { key },
    });

    if (
      existing &&
      existing.scope === scope &&
      existing.requestHash === requestHash
    )
      return;
    if (existing)
      throw new Error("Idempotency key reused with different payload");
  }

  async remember(
    scope: string,
    key: string,
    payload: unknown,
    responseJson?: unknown,
  ): Promise<void> {
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
    const responsePayload =
      responseJson === undefined
        ? undefined
        : (responseJson as Prisma.InputJsonValue);

    await this.prisma.idempotencyRecord.upsert({
      where: { key },
      update: { responseJson: responsePayload },
      create: {
        key,
        scope,
        requestHash: this.hashPayload(payload),
        responseJson: responsePayload,
        expiresAt,
      },
    });
  }
}
