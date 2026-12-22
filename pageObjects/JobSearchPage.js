const { expect } = require('@playwright/test');

const locators = {
    input: {
        searchInput: 'Enter skills / designations / companies',
        locationCheckbox: (location) => `input[id*="chk-${location}-city"]`,
        salaryCheckbox: (salary) => `input[id="chk-${salary}-ctcFilter-"]`
    },

    label: {
        locationLabel: (location) => `label[for*="chk-${location}-city"]`,
        salaryLabel: (salary) => `label[for="chk-${salary}-ctcFilter-"]`
    },
    list: {
        suggestion: '.suggestor-drop-layer li',
        freshnessOption: (days) => `a[data-id="filter-freshness-${days}"]`
    },

    button: {
        searchButton: '.qsbSubmit',
        freshnessFilter: '#filter-freshness',
        appliedFilters: 'button[aria-controls="applied-filters"]',
        removeAll: 'button',
        appliedCount: 'button[aria-controls="applied-filters"]',
    },

    jobResults: {
        jobCards: '.srp-jobtuple-wrapper'
    }
};

class JobSearchPage {
    constructor(page) {
        this.page = page;
    }

    async searchJob(keyword, expectedUrl) {

        const searchInput = this.page.getByRole('textbox', { name: locators.input.searchInput });
        await expect(searchInput).toBeVisible();
        await searchInput.fill(keyword);

        const suggestion = this.page.locator(locators.list.suggestion).filter({ has: this.page.locator(`[title="${keyword}"]`) });

        await suggestion.click();

        await this.page.locator(locators.button.searchButton).click();
        await expect(this.page).toHaveURL(expectedUrl);
    }

    async verifyJobResults(expectedMinimumCount, expectedJobText) {

        const jobCards = this.page.locator(locators.jobResults.jobCards);
        await expect(jobCards.first()).toBeVisible();

        await expect(jobCards.first()).toContainText(expectedJobText);

        const actualCount = await jobCards.count();
        expect(actualCount).toBeGreaterThanOrEqual(expectedMinimumCount);

        return actualCount;
    }

    async applyLocationFilter(location, expectedState) {

        const locationCheckbox = this.page.locator(locators.input.locationCheckbox(location));

        const locationLabel = this.page.locator(locators.label.locationLabel(location));

        if (expectedState && !(await locationCheckbox.isChecked())) {
            await locationLabel.click();
        }
        if (!expectedState && await locationCheckbox.isChecked()) {
            await locationLabel.click();
        }
        await expect(locationCheckbox).toHaveJSProperty('checked', expectedState);
    }

    async applySalaryFilter(salary, expectedState, expectedLabelText) {

        const salaryCheckbox = this.page.locator(locators.input.salaryCheckbox(salary));

        const salaryLabel = this.page.locator(locators.label.salaryLabel(salary));
        await expect(salaryLabel).toContainText(expectedLabelText);

        if (expectedState && !(await salaryCheckbox.isChecked())) {
            await salaryLabel.click();
        }

        if (!expectedState && await salaryCheckbox.isChecked()) {
            await salaryLabel.click();
        }

        await expect(salaryCheckbox).toHaveJSProperty('checked', expectedState);
    }

    async applyFreshnessFilter(days, expectedText) {

        await this.page.locator(locators.button.freshnessFilter).scrollIntoViewIfNeeded();
        await this.page.locator(locators.button.freshnessFilter).click();

        await this.page.locator(locators.list.freshnessOption(days)).click();

        await expect(this.page.getByRole('button', { name: expectedText })).toContainText(expectedText);
    }

    async verifyAppliedFilterCount(expectedCount) {

        const appliedFilters = this.page.locator(locators.button.appliedFilters);
        await expect(appliedFilters).toHaveText(`Applied (${expectedCount})`);
    }

    async clearAllFilters() {

        await this.page.locator(locators.button.appliedFilters).click();
        await expect(this.page.getByRole('button', { name: 'Remove All' })).toHaveText('Remove All');
        await this.page.getByRole('button', { name: 'Remove All' }).click();

    }

    async verifyFiltersCleared(initialJobCount, location, salary, expectedLocationText,expectedSalaryText) {

        const appliedFilters = this.page.locator(locators.button.appliedFilters);
        await expect(appliedFilters).toBeHidden();

        await expect(this.page.locator(locators.input.locationCheckbox(location))).not.toBeChecked();
        await expect(this.page.locator(locators.input.salaryCheckbox(salary))).not.toBeChecked();

        await expect(this.page.locator(locators.label.locationLabel(location))).toContainText(expectedLocationText);
        await expect(this.page.locator(locators.label.salaryLabel(salary))).toContainText(expectedSalaryText);

        const jobCards = this.page.locator(locators.jobResults.jobCards);
        await expect(jobCards).toHaveCount(initialJobCount);

        const totalJobs = await jobCards.count();
        for (let i = 0; i < totalJobs; i++) {
            await expect(jobCards.nth(i)).toBeVisible();
        }
    }
}
module.exports = { JobSearchPage };