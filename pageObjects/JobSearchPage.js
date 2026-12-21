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
        freshnessOption: (days) => `li[title="Last ${days} days"]`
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

    async searchJob(keyword) {

        const searchInput = this.page.getByRole('textbox', { name: locators.input.searchInput });
        await expect(searchInput).toBeVisible();
        await searchInput.fill(keyword);

        const suggestion = this.page.locator(locators.list.suggestion).filter({ has: this.page.locator(`[title="${keyword}"]`) });
        
        await suggestion.click();

        await this.page.locator(locators.button.searchButton).click();
        await expect(this.page).toHaveURL(/qa-testing-jobs/);
    }

    async verifyJobResults() {

        const jobCards = this.page.locator(locators.jobResults.jobCards);
        await expect(jobCards.first()).toBeVisible();

        const initialJobCount = await jobCards.count();
        expect(initialJobCount).toBeGreaterThan(0);

        return initialJobCount;
    }

    async applyLocationFilter(location) {

        const locationCheckbox = this.page.locator(locators.input.locationCheckbox(location));

        const locationLabel = this.page.locator(locators.label.locationLabel(location));

        if (!(await locationCheckbox.isChecked())) {
            await locationLabel.click();
        }

        await expect(locationCheckbox).toBeChecked();
    }

    async applySalaryFilter(salary) {

        const salaryCheckbox = this.page.locator(locators.input.salaryCheckbox(salary));

        const salaryLabel = this.page.locator(locators.label.salaryLabel(salary));

        if (!(await salaryCheckbox.isChecked())) {
            await salaryLabel.click();
        }

        await expect(salaryCheckbox).toBeChecked();
    }

    async applyFreshnessFilter(days) {

        await this.page.locator(locators.button.freshnessFilter).click();
        await this.page.locator(locators.list.freshnessOption(days)).click();
    }

    async verifyAppliedFilterCount(count) {

        const appliedFilters = this.page.locator(locators.button.appliedFilters);
        await expect(appliedFilters).toHaveText(`Applied (${count})`);
    }

    async clearAllFilters() {

        await this.page.locator(locators.button.appliedFilters).click();
        await this.page.getByRole('button', { name: 'Remove All' }).click();
    }

    async verifyFiltersCleared(initialJobCount) {

        const appliedFilters = this.page.locator(locators.button.appliedFilters);
        await expect(appliedFilters).toBeHidden();

        const jobCards = this.page.locator(locators.jobResults.jobCards);
        await expect(jobCards).toHaveCount(initialJobCount);

        const totalJobs = await jobCards.count();
        for (let i = 0; i < totalJobs; i++) {
            await expect(jobCards.nth(i)).toBeVisible();
        }
    }
}
module.exports = { JobSearchPage };
