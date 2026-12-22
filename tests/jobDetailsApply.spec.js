const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pageObjects/HomePage.js');
const { JobSearchPage } = require('../pageObjects/JobSearchPage.js');
const { JobDetailsPage } = require('../pageObjects/JobDetailsPage.js');

let homePage;
let jobSearchPage;
let jobDetailsPage;

test.beforeEach(async ({ page }) => {

    homePage = new HomePage(page);
    jobSearchPage = new JobSearchPage(page);
    jobDetailsPage = new JobDetailsPage(page);

    await page.goto('https://www.naukri.com/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com'
    );

});

test('Search Job, Open Job and Verify Login Prompt on Apply', async ({ context }) => {

    const keyword = 'QA testing';

    await homePage.searchJob(keyword, 'https://www.naukri.com/qa-testing-jobs?k=qa%20testing');

    await jobSearchPage.verifyJobResults(1, keyword);

    const [jobPage] = await Promise.all([
        context.waitForEvent('page'),
        jobSearchPage.openFirstJob()
    ]);

    jobDetailsPage = new JobDetailsPage(jobPage);

    await jobPage.waitForLoadState('domcontentloaded');

    const expectedJobTitle = await jobDetailsPage.getJobTitle();
    const expectedCompanyName = await jobDetailsPage.getCompanyName();

    await jobDetailsPage.verifyJobTitle(expectedJobTitle);
    await jobDetailsPage.verifyCompanyName(expectedCompanyName);

    await jobDetailsPage.scrollToApplyButton();
    await jobDetailsPage.clickApplyButton();

    await jobDetailsPage.verifyLoginModal('Login');

    await jobDetailsPage.closeLoginModal();

    await jobDetailsPage.verifyJobDetailsPage(expectedJobTitle);

});


