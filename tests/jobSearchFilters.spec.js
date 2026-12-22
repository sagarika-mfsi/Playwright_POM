const { test, expect } = require('@playwright/test');
const { JobSearchPage } = require('../pageObjects/JobSearchPage.js');
const { HomePage } = require('../pageObjects/HomePage.js');

test('Search Jobs and Apply Multiple Filters', async ({ page }) => {

    const homePage = new HomePage(page);
    const jobSearchPage = new JobSearchPage(page);

    const keyword = 'QA testing';
    const location = 'Bengaluru';
    const salary = '10-15 Lakhs';
    const salaryLabel = '10-15 Lakhs';

    await page.goto('https://www.naukri.com/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com');

    await homePage.searchJob(keyword, 'https://www.naukri.com/qa-testing-jobs?k=qa%20testing');

    const initialJobCount = await jobSearchPage.verifyJobResults(1, keyword);

    await jobSearchPage.applyLocationFilter(location, true);
    await jobSearchPage.applySalaryFilter(salary, true, salaryLabel);
    await jobSearchPage.applyFreshnessFilter(3, '3 days');

    await jobSearchPage.verifyAppliedFilterCount(3);
    await jobSearchPage.clearAllFilters();

    await jobSearchPage.verifyFiltersCleared(initialJobCount, location, salary, location, salaryLabel);
});