// ============================================
// Test Runner — outputs JSON to stdout
// Used by the web UI server to get results
// ============================================

import { runAllTests } from './test-cases.ts';

const results = runAllTests();
process.stdout.write(JSON.stringify(results));
