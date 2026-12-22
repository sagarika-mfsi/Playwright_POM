const { test, expect } = require('@playwright/test');
const { JobSearchPage } = require('../pageObjects/JobSearchPage.js');

test('Search Jobs and Apply Multiple Filters', async ({ page }) => {

    const jobSearchPage = new JobSearchPage(page);

    const keyword = 'QA testing';
    const expectedUrl = /qa-testing-jobs/;
    const location = 'Bengaluru';
    const freshnessDays = 3;
    const salary = '10-15 Lakhs';
    const salaryLabel = '10-15 Lakhs';
    const expectedFilterCount = 3;
    const expectedMinimumJobs = 1;

    await page.goto('https://www.naukri.com/',{waitUntil:'domcontentloaded'});
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com');

    await jobSearchPage.searchJob(keyword, expectedUrl);
    const initialJobCount = await jobSearchPage.verifyJobResults(expectedMinimumJobs,keyword);

    await jobSearchPage.applyLocationFilter(location, true);
    await jobSearchPage.applySalaryFilter(salary, true, salaryLabel);
    await jobSearchPage.applyFreshnessFilter(freshnessDays, '3 days');

    await jobSearchPage.verifyAppliedFilterCount(expectedFilterCount);
    await jobSearchPage.clearAllFilters();

    await jobSearchPage.verifyFiltersCleared(initialJobCount, location, salary, location, salaryLabel);
});


