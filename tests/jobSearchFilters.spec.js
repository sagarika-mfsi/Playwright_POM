const { test, expect } = require('@playwright/test');
const { JobSearchPage } = require('../pageObjects/JobSearchPage.js');

test('Search Jobs and Apply Multiple Filters', async ({ page }) => {

    const jobSearchPage = new JobSearchPage(page);

    const keyword = 'QA Engineer';
    const location = 'Bengaluru';
    const salary = '10-15 Lakhs';
    const freshnessDays = 3;

    await page.goto('https://www.naukri.com/');
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com');

    await jobSearchPage.searchJob(keyword);
    const initialJobCount = await jobSearchPage.verifyJobResults();

    await jobSearchPage.applyLocationFilter(location);
    await jobSearchPage.applySalaryFilter(salary);
    await jobSearchPage.applyFreshnessFilter(freshnessDays);

    await jobSearchPage.verifyAppliedFilterCount(3);
    await jobSearchPage.clearAllFilters();

    await jobSearchPage.verifyFiltersCleared(initialJobCount); 
});


