import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DISCUSSION_CATEGORIES, planSetup } from '../tools/setup-github.js';

test('the four required discussion categories are configured with one welcome discussion each', () => {
  const names = DISCUSSION_CATEGORIES.map((c) => c.name);
  assert.deepEqual(names, ['Show your workflow', 'Skill requests', 'Tool setups', 'Office hours']);
  for (const category of DISCUSSION_CATEGORIES) {
    assert.ok(category.welcomeTitle.length > 0);
    assert.ok(category.welcomeBody.length > 40);
  }
});

test('planSetup enables discussions and creates missing categories and discussions', () => {
  const actions = planSetup({
    hasDiscussionsEnabled: false,
    categories: [{ id: 'cat-1', name: 'Show your workflow' }],
    discussions: [],
  });
  assert.equal(actions.filter((a) => a.action === 'enable-discussions').length, 1);
  assert.equal(actions.filter((a) => a.action === 'create-category').length, 3);
  assert.equal(actions.filter((a) => a.action === 'create-discussion').length, 4);
});

test('planSetup skips existing categories and welcome discussions', () => {
  const categories = DISCUSSION_CATEGORIES.map((c, i) => ({ id: `cat-${i}`, name: c.name }));
  const discussions = DISCUSSION_CATEGORIES.map((c) => ({
    title: c.welcomeTitle,
    categoryName: c.name,
  }));
  const actions = planSetup({
    hasDiscussionsEnabled: true,
    categories,
    discussions,
  });
  assert.equal(actions.filter((a) => a.action === 'create-category').length, 0);
  assert.equal(actions.filter((a) => a.action === 'create-discussion').length, 0);
  assert.equal(actions.filter((a) => a.action === 'skip').length, 4);
});
