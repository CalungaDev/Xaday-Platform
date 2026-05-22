import { describe, expect, it } from 'vitest';
import { BatchStatus } from '@xaday/shared';
import { BatchAggregate } from '../src/modules/pooling/domain/batch.aggregate';

describe('BatchAggregate', () => {
  it('reaches threshold only with paid demand', () => {
    const batch = BatchAggregate.from({
      id: 'batch-1',
      status: BatchStatus.OPEN,
      minThreshold: 3,
      softQuantity: 10,
      confirmedQuantity: 0,
      closeAt: new Date()
    });

    const reached = batch.registerPaidDemand(3);
    expect(reached).toBe(true);
    expect(batch.snapshot().status).toBe(BatchStatus.THRESHOLD_REACHED);
  });

  it('does not allow locking before threshold', () => {
    const batch = BatchAggregate.from({
      id: 'batch-1',
      status: BatchStatus.OPEN,
      minThreshold: 3,
      softQuantity: 0,
      confirmedQuantity: 0,
      closeAt: new Date()
    });

    expect(() => batch.lock()).toThrow();
  });
});
