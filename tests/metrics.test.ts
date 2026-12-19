import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../tools/metrics.js';

test('summarize counts items, statuses, types, and unique contributors', () => {
  const summary = summarize([
    {
      status: 'graded',
      type: 'skill',
      authors: [{ github: 'alice' }, { github: 'bob' }],
    },
    {
      status: 'approved',
      type: 'skill',
      authors: [{ github: 'alice' }],
    },
    {
      status: 'draft',
      type: 'workflow',
      authors: [{ github: 'carol' }],
    },
    {
      status: 'deprecated',
      type: 'stack',
      authors: [{ github: 'dave' }],
    },
  ]);

  assert.equal(summary.items.total, 4);
  assert.deepEqual(summary.items.byType, { skill: 2, workflow: 1, stack: 1 });
  assert.equal(summary.items.byStatus.graded, 1);
  assert.equal(summary.items.byStatus.approved, 1);
  assert.equal(summary.approved, 1);
  assert.equal(summary.contributors.total, 4);
  assert.equal(summary.contributors.withPublishedItem, 2);
});
