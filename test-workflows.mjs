import { chromium } from 'playwright';

const BASE_URL = 'http://localhost:3000';

const WORKFLOWS = [
  { id: 'card_declined', label: 'Card Declined' },
  { id: 'card_activation', label: 'Card Activation' },
  { id: 'add_bank', label: 'Add Bank Account' },
  { id: 'claim_denied', label: 'Claim Denied' },
  { id: 'cobra_enrollment', label: 'COBRA Enrollment' },
  { id: 'cobra_payment', label: 'COBRA Payment' },
  { id: 'dependent_verification', label: 'Dependent Verification' },
  { id: 'life_event', label: 'Life Event Update' },
  { id: 'missing_docs', label: 'Missing Documentation' },
  { id: 'fsa_deadline', label: 'FSA Deadline Warning' },
];

const issues = [];

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testWorkflow(page, workflow) {
  const workflowIssues = [];
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Testing: ${workflow.label} (${workflow.id})`);
  console.log('='.repeat(60));

  try {
    // Navigate to explorations index
    await page.goto(`${BASE_URL}`);
    await delay(1000);
    
    // Click on Chat Explorations
    const explorationsCard = page.locator('text=Chat Explorations').first();
    if (await explorationsCard.isVisible()) {
      await explorationsCard.click();
      await delay(800);
    } else {
      workflowIssues.push({ type: 'navigation', issue: 'Could not find Chat Explorations card on homepage' });
      return workflowIssues;
    }

    // Click on Timeline concept
    const timelineCard = page.locator('text=Timeline').first();
    if (await timelineCard.isVisible()) {
      await timelineCard.click();
      await delay(800);
    } else {
      workflowIssues.push({ type: 'navigation', issue: 'Could not find Timeline card in explorations' });
      return workflowIssues;
    }

    // Select the specific workflow
    const workflowButton = page.locator(`text=${workflow.label}`).first();
    if (await workflowButton.isVisible()) {
      await workflowButton.click();
      await delay(1000);
    } else {
      workflowIssues.push({ type: 'navigation', issue: `Could not find workflow button: ${workflow.label}` });
      return workflowIssues;
    }

    // Check if conversation started
    const messages = page.locator('[class*="message"], [class*="bubble"], .bg-gradient-to-br');
    const messageCount = await messages.count();
    console.log(`  Initial messages visible: ${messageCount}`);
    
    if (messageCount < 2) {
      workflowIssues.push({ type: 'ux', issue: 'Conversation did not appear to start properly' });
    }

    // Look for action buttons
    const actionButtons = page.locator('button').filter({ hasText: /^(?!Back|Reset|←)/ });
    const actionCount = await actionButtons.count();
    console.log(`  Action buttons visible: ${actionCount}`);

    // Try clicking the first action button if available
    if (actionCount > 0) {
      const firstAction = actionButtons.first();
      const actionText = await firstAction.textContent();
      console.log(`  Clicking first action: "${actionText}"`);
      
      try {
        await firstAction.click();
        await delay(1500);
        
        // Check for form inputs
        const inputs = page.locator('input');
        const inputCount = await inputs.count();
        console.log(`  Form inputs after action: ${inputCount}`);
        
        if (inputCount > 0) {
          // Try to interact with the form
          const firstInput = inputs.first();
          const placeholder = await firstInput.getAttribute('placeholder');
          console.log(`  First input placeholder: "${placeholder}"`);
          
          // Fill test data
          await firstInput.fill('1234');
          await delay(500);
          
          // Look for submit button
          const submitButton = page.locator('button').filter({ hasText: /submit|verify|connect|confirm|activate|upload|continue/i }).first();
          if (await submitButton.isVisible()) {
            console.log(`  Found submit button`);
            await submitButton.click();
            await delay(1500);
          }
        }
      } catch (e) {
        workflowIssues.push({ type: 'interaction', issue: `Error interacting with action: ${e.message}` });
      }
    } else {
      workflowIssues.push({ type: 'ux', issue: 'No action buttons visible after workflow started' });
    }

    // Check for visual issues
    const errorBoundary = page.locator('text=Something went wrong');
    if (await errorBoundary.isVisible()) {
      workflowIssues.push({ type: 'crash', issue: 'Error boundary triggered - component crashed' });
    }

    // Check if page is blank
    const bodyContent = await page.locator('body').textContent();
    if (bodyContent.trim().length < 50) {
      workflowIssues.push({ type: 'crash', issue: 'Page appears blank/empty' });
    }

    // Take screenshot
    await page.screenshot({ path: `screenshots/workflow-${workflow.id}.png`, fullPage: true });
    console.log(`  Screenshot saved: workflow-${workflow.id}.png`);

  } catch (error) {
    workflowIssues.push({ type: 'error', issue: `Test failed: ${error.message}` });
  }

  return workflowIssues;
}

async function runTests() {
  console.log('Starting Workflow UX Tests');
  console.log('==========================\n');

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // Create screenshots directory
  await page.evaluate(() => {});

  const allIssues = {};

  for (const workflow of WORKFLOWS) {
    const workflowIssues = await testWorkflow(page, workflow);
    if (workflowIssues.length > 0) {
      allIssues[workflow.id] = workflowIssues;
    }
    await delay(500);
  }

  await browser.close();

  // Print summary
  console.log('\n\n');
  console.log('='.repeat(60));
  console.log('UX ISSUES SUMMARY');
  console.log('='.repeat(60));

  let totalIssues = 0;
  for (const [workflowId, issues] of Object.entries(allIssues)) {
    console.log(`\n${workflowId}:`);
    for (const issue of issues) {
      console.log(`  [${issue.type.toUpperCase()}] ${issue.issue}`);
      totalIssues++;
    }
  }

  if (totalIssues === 0) {
    console.log('\n✅ No issues found!');
  } else {
    console.log(`\n❌ Total issues found: ${totalIssues}`);
  }

  return allIssues;
}

runTests().catch(console.error);
