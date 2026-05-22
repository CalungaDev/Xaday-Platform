import { BatchStatus } from '@xaday/shared';
import { DomainError } from '../../../shared/domain/domain-error';

export type BatchSnapshot = {
  id: string;
  status: BatchStatus;
  minThreshold: number;
  softQuantity: number;
  confirmedQuantity: number;
  closeAt: Date;
};

export class BatchAggregate {
  private constructor(private readonly state: BatchSnapshot) {}

  static from(snapshot: BatchSnapshot): BatchAggregate {
    return new BatchAggregate(snapshot);
  }

  snapshot(): BatchSnapshot {
    return { ...this.state };
  }

  registerSoftDemand(quantity: number): void {
    this.assertOpen();
    if (quantity <= 0) throw new DomainError('Quantity must be positive', 'INVALID_QUANTITY');
    this.state.softQuantity += quantity;
  }

  registerPaidDemand(quantity: number): boolean {
    this.assertOpenOrThresholdReached();
    if (quantity <= 0) throw new DomainError('Quantity must be positive', 'INVALID_QUANTITY');
    this.state.confirmedQuantity += quantity;
    if (this.state.confirmedQuantity >= this.state.minThreshold) {
      this.state.status = BatchStatus.THRESHOLD_REACHED;
      return true;
    }
    return false;
  }

  lock(): void {
    if (this.state.status !== BatchStatus.THRESHOLD_REACHED) {
      throw new DomainError('Only threshold reached batch can be locked', 'INVALID_BATCH_TRANSITION');
    }
    this.state.status = BatchStatus.LOCKED;
  }

  requestSupplierConfirmation(): void {
    if (this.state.status !== BatchStatus.LOCKED) {
      throw new DomainError('Batch must be locked before supplier confirmation', 'INVALID_BATCH_TRANSITION');
    }
    this.state.status = BatchStatus.SUPPLIER_CONFIRMATION_PENDING;
  }

  confirmSupplier(): void {
    if (this.state.status !== BatchStatus.SUPPLIER_CONFIRMATION_PENDING) {
      throw new DomainError('Supplier confirmation not pending', 'INVALID_BATCH_TRANSITION');
    }
    this.state.status = BatchStatus.SUPPLIER_CONFIRMED;
  }

  fail(reason: string): void {
    if ([BatchStatus.COMPLETED, BatchStatus.REFUNDED].includes(this.state.status)) {
      throw new DomainError('Finalized batch cannot fail', 'INVALID_BATCH_TRANSITION', { reason });
    }
    this.state.status = BatchStatus.FAILED;
  }

  private assertOpen(): void {
    if (this.state.status !== BatchStatus.OPEN) {
      throw new DomainError('Batch is not open', 'BATCH_NOT_OPEN');
    }
  }

  private assertOpenOrThresholdReached(): void {
    if (![BatchStatus.OPEN, BatchStatus.THRESHOLD_REACHED].includes(this.state.status)) {
      throw new DomainError('Batch cannot accept paid demand', 'BATCH_NOT_ACCEPTING_PAID_DEMAND');
    }
  }
}
