const { test, expect } = require('@playwright/test');
const { JobSearchPage } = require('../pageObjects/JobSearchPage.js');

test('Search Jobs and Apply Multiple Filters', async ({ page }) => {

    const jobKeyword = 'QA Engineer';
    const location = 'Bengaluru';
    const salary = '10-15 Lakhs';
    const freshnessDays = 3;
    const expectedFilterCount = 3;

    const jobSearchPage = new JobSearchPage(page);

    await page.goto('https://www.naukri.com/');
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com');

    await jobSearchPage.searchJob(jobKeyword);

    const initialJobCount = await jobSearchPage.getInitialJobCount();

    expect(initialJobCount).toBeGreaterThan(0);

    await jobSearchPage.selectLocation(location);

    await jobSearchPage.selectSalary(salary);

    await jobSearchPage.selectFreshness(freshnessDays);

    await jobSearchPage.verifyAppliedFilters(expectedFilterCount);

    await jobSearchPage.clearAllFilters();

    await jobSearchPage.verifyFiltersCleared();

    await jobSearchPage.verifyJobCountRestored(initialJobCount);
});


