import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCompanyContext } from '../site/src/lib/company-context.js';

test('buildCompanyContext fills product, ICP, voice, positioning, and competitor rows', () => {
  const markdown = buildCompanyContext({
    productName: 'Harbor Metrics',
    productSentence: 'Weekly NRR reporting for finance teams.',
    buyer: 'VP Finance',
    pricing: 'Starter $99/mo',
    segment: 'B2B SaaS, 50 to 500 employees',
    trigger: 'Board asks for weekly NRR',
    jobs: 'Weekly retention number',
    objections: 'We have a warehouse',
    competitors: [
      { name: 'Acme Insights', category: 'Enterprise BI', strength: 'Deep suite', weakness: 'Data team required' },
      { name: '', category: '', strength: '', weakness: '' },
      { name: 'Spreadsheet', category: 'Manual', strength: 'Free', weakness: 'Breaks on export changes' },
    ],
    voice: 'plain, direct, practical',
    wordsUse: 'weekly NRR',
    wordsAvoid: 'seamless',
    proof: 'Monthly close cut from nine days to two.',
    category: 'Revenue reporting',
    wedge: 'Finance owns setup from billing and CRM exports.',
    alternative: 'Spreadsheet',
    message: 'Weekly NRR, in your inbox Monday.',
  });
  assert.match(markdown, /^# Company Context/);
  assert.match(markdown, /- \*\*Product name:\*\* Harbor Metrics/);
  assert.match(markdown, /- \*\*Primary segment:\*\* B2B SaaS, 50 to 500 employees/);
  assert.match(markdown, /\| Acme Insights \| Enterprise BI \| Deep suite \| Data team required \|/);
  assert.match(markdown, /\| Spreadsheet \| Manual \| Free \| Breaks on export changes \|/);
  assert.doesNotMatch(markdown, /\|  \|  \|  \|  \|/);
  assert.match(markdown, /- \*\*Our wedge \(one sentence\):\*\* Finance owns setup/);
  assert.match(markdown, /- \*\*Message we repeat everywhere:\*\* Weekly NRR/);
});

test('buildCompanyContext keeps a blank competitor table when none are supplied', () => {
  const markdown = buildCompanyContext({
    productName: '',
    productSentence: '',
    buyer: '',
    pricing: '',
    segment: '',
    trigger: '',
    jobs: '',
    objections: '',
    competitors: [
      { name: '', category: '', strength: '', weakness: '' },
      { name: '', category: '', strength: '', weakness: '' },
      { name: '', category: '', strength: '', weakness: '' },
    ],
    voice: '',
    wordsUse: '',
    wordsAvoid: '',
    proof: '',
    category: '',
    wedge: '',
    alternative: '',
    message: '',
  });
  assert.match(markdown, /\| Competitor \| Category \| Strength \| Weakness \|/);
  assert.match(markdown, /\|  \|  \|  \|  \|/);
  assert.doesNotMatch(markdown, /undefined/);
});
