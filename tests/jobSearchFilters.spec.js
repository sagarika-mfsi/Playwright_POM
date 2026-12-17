const { test, expect } = require('@playwright/test');

test('Search Jobs and Apply Multiple Filters', async ({ page }) => {
    await page.goto('https://www.naukri.com/');
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search -  Employment - Job Vacancies - Naukri.com');

    const jobSearchInput = page.getByRole('textbox', { name: 'Enter skills / designations / companies' });
    await expect(jobSearchInput).toBeVisible();
    await jobSearchInput.fill('QA Engineer');

    const jobLists = page.locator('.suggestor-drop-layer li').filter({ hasText: /^QA Engineer$/ });
    await jobLists.click();

    await page.locator('.qsbSubmit').click();
    await expect(page).toHaveURL('https://www.naukri.com/qa-engineer-jobs?k=qa%20engineer');

    const jobCards = page.locator('.srp-jobtuple-wrapper');
    await expect(jobCards.first()).toBeVisible();

    const initialJobCount = await jobCards.count();

    await page.locator('label[for*="chk-Bengaluru-city"]').click();
    await expect(page.locator('#chk-Bengaluru-cityTypeGid-')).toBeChecked();

    await page.locator('label[for="chk-10-15 Lakhs-ctcFilter-"]').click();
    await expect(page.locator('input[id="chk-10-15 Lakhs-ctcFilter-"]')).toBeChecked();

    await page.locator('#filter-freshness').click();
    await page.locator('li[title="Last 3 days"]').click();

    await expect(page.getByRole('button', { name: ('Applied (3)') })).toHaveText('Applied (3)');
    await page.locator('button[aria-controls="applied-filters"]').click();

    await page.getByRole('button', { name: 'Remove All' }).click();

    await expect(page.getByRole('button', { name: ('Applied (3)') })).toBeHidden();
    await expect(jobCards).toHaveCount(initialJobCount);
});

