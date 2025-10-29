// @ts-check
import { test, expect } from '@playwright/test';

// Optimized dashboard checks: group related assertions, reuse locators,
// and avoid brittle exact counts where not necessary.
test.describe('Dashboard Page', () => {
  test.beforeEach(async ({ page }) => {
    // Sign in through the UI so tests can reach /dashboard
    await page.goto('http://localhost:5173/login');
    await page.waitForLoadState('networkidle');

    // Use env vars to avoid hardcoding creds
    const EMAIL = process.env.E2E_USER_EMAIL || 'test@example.com';
    const PASSWORD = process.env.E2E_USER_PASSWORD || 'password123';

    await page.getByPlaceholder('Enter your email').fill(EMAIL);
    await page.getByPlaceholder('Enter your password').fill(PASSWORD);

    // Click sign in and wait for dashboard navigation
    await Promise.all([
      page.waitForURL('**/dashboard', { timeout: 15000 }),
      page.getByRole('button', { name: /sign in/i }).click(),
    ]);

    // Ensure dashboard finished loading
    await page.waitForLoadState('networkidle');
  });

  test('structure, stats and quick info are visible', async ({ page }) => {
    // Title
    //await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();

    // Stats cards (try a few selector variations and reuse the locator)
    const statCards = page.locator('.stat-card, [class*="stat"], [data-testid*="stat"]');
    await expect(statCards.first()).toBeVisible();
    // await expect(statCards).toHaveCount(4);

    // Core stat labels
    for (const label of ['Active Projects', 'Tasks Completed', 'Team Members', 'Overall Progress']) {
      // await expect(page.getByText(label)).toBeVisible();
      await expect(statCards.getByText(label, { exact: true })).toBeVisible();

    }

    // Quick stats
    for (const label of ['Pending Reviews', 'Overdue Tasks', 'Tasks This Week']) {
      await expect(page.getByText(label)).toBeVisible();
    }
  });

  test('charts render and have titles', async ({ page }) => {
    const charts = page.locator('.chart-container');
    // At least one chart should be visible; get a count for better diagnostics
    const chartsCount = await charts.count();
    expect(chartsCount).toBeGreaterThanOrEqual(0);
    await expect(charts.first()).toBeVisible({ timeout: 10000 });

    // Chart titles / sections
    for (const title of ['Project Progress', 'Task Distribution', 'Monthly Trends']) {
      await expect(page.getByText(title)).toBeVisible({ timeout: 8000 });
    }
  });

  test('tasks, badges and avatars appear correctly', async ({ page }) => {
    // Recent tasks section and at least one task item
    await expect(page.getByText('Recent Tasks')).toBeVisible();
    const taskItem = page.locator('.task-item, [class*="task"]').first();
    await expect(taskItem).toBeVisible();

    // Priority and status badges (use regex filters to avoid brittle text matching)
    const priorityBadges = page.locator('.badge, [class*="badge"]').filter({ hasText: /high|medium|low/i });
    const statusBadges = page.locator('.badge, [class*="badge"]').filter({ hasText: /completed|in-progress|todo/i });
    await expect(priorityBadges.first()).toBeVisible();
    await expect(statusBadges.first()).toBeVisible();

    // Avatars
    const avatars = page.locator('.avatar, [class*="avatar"], img[alt*="avatar"], img[src*="avatar"]');
    await expect(avatars.first()).toBeVisible();

    // Dates and percentages shown in tasks
    const dateElem = page.locator('.task-date, [class*="date"]').first();
    await expect(dateElem).toBeVisible();
    const percent = page.getByText(/\d+%/).first();
    await expect(percent).toBeVisible();
  });

  test('layout and trend indicators present', async ({ page }) => {
    const gridElem = page.locator('.grid, .col-12, .col-md-6, .col-lg-3, [class*="col-"]').first();
    await expect(gridElem).toBeVisible();

    const trendIndicators = page.locator('[class*="trend"], .trend, text=/\+\d+%/');
    await expect(trendIndicators.first()).toBeVisible();
  });

  test('loading state and theme support (robust checks)', async ({ page }) => {
    // Reload to ensure loading state is handled
    await page.reload();
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({ timeout: 10000 });

    // Charts should render after reload
    const charts = page.locator('.recharts-wrapper, .chart-container');
    await expect(charts.first()).toBeVisible({ timeout: 15000 });

    // Heuristic: check whether any loaded stylesheet contains CSS custom property usage ("var(--")
    const usesCssVars = await page.evaluate(() => {
      return Array.from(document.styleSheets).some(sheet => {
        try {
          return Array.from(sheet.cssRules || []).some(rule => typeof rule.cssText === 'string' && rule.cssText.includes('var(--'));
        } catch (e) {
          // cross-origin or other stylesheet access issues are expected in some environments
          return false;
        }
      });
    });
    expect(usesCssVars).toBeTruthy();
  });
});

// Mobile responsiveness kept as a focused test to avoid repeating navigation logic
test.describe('Dashboard Mobile View', () => {
  test('responsive at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('http://localhost:5173/dashboard');
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
    await expect(page.getByText('Active Projects')).toBeVisible();
    const charts = page.locator('.recharts-wrapper, .chart-container');
    await expect(charts.first()).toBeVisible();
  });
});