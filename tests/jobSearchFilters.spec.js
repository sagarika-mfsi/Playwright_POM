const { test, expect } = require('@playwright/test');
const { JobSearchPage } = require('../pageObjects/JobSearchPage.js');
const { HomePage } = require('../pageObjects/HomePage.js');

    let homePage;
    let jobSearchPage;
    test.beforeEach(async ({ page }) => {

        homePage = new HomePage(page);
        jobSearchPage = new JobSearchPage(page);

        await page.goto('https://www.naukri.com/', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle('Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com');
    });


    test('Search Jobs and Apply Multiple Filters', async () => {

        await homePage.searchJobAndValidate("QA testing", 'https://www.naukri.com/qa-testing-jobs?k=qa%20testing');

        const initialJobCount = await jobSearchPage.verifyJobResults(1, "QA testing");

        await jobSearchPage.applyLocationFilter('Bengaluru', true);
        await jobSearchPage.applySalaryFilter('10-15 Lakhs', true, '10-15 Lakhs');
        await jobSearchPage.applyFreshnessFilter(3, '3 days');

        await jobSearchPage.verifyAppliedFilterCount(3);

        await jobSearchPage.clearAllFilters();
        await jobSearchPage.verifyFiltersCleared(initialJobCount, 'Bengaluru', '10-15 Lakhs', 'Bengaluru','10-15 Lakhs');
    });

