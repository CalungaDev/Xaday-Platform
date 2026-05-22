export type DomainEvent<TPayload extends Record<string, unknown> = Record<string, unknown>> = {
  eventType: string;
  aggregateType: string;
  aggregateId: string;
  payload: TPayload;
  occurredAt: Date;
};
