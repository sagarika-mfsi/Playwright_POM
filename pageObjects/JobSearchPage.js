const { expect } = require('@playwright/test');

const locators = {

    search: {
        searchInput: 'Enter skills / designations / companies',
        suggestion: '.suggestor-drop-layer li',
        searchButton: '.qsbSubmit'
    },

    jobResults: {
        jobCards: '.srp-jobtuple-wrapper'
    },

    filters: {
        locationLabel: (location) => `label[for*="chk-${location}-city"]`,
        locationCheckbox: (location) => `input[id*="chk-${location}-city"]`,

        salaryLabel: (salary) => `label[for="chk-${salary}-ctcFilter-"]`,
        salaryCheckbox: (salary) => `input[id="chk-${salary}-ctcFilter-"]`,

        freshnessFilter: '#filter-freshness',
        freshnessOption: (days) => `li[title="Last ${days} days"]`,

        appliedFilters: 'button[aria-controls="applied-filters"]',

        appliedCount: 'button[aria-controls="applied-filters"]',

        removeAll: 'button'
    }
};

const assertions = {

    searchInputVisible: (locator) => expect(locator).toBeVisible(),

    jobCardsVisible: (locator) => expect(locator.first()).toBeVisible(),

    locationSelected: (locator) => expect(locator).toBeChecked(),

    salarySelected: (locator) => expect(locator).toBeChecked(),

    appliedFilterCount: (locator, count) => expect(locator).toHaveText(`Applied (${count})`),

    filtersCleared: (locator) => expect(locator).toBeHidden(),

    jobCountRestored: (locator, count) => expect(locator).toHaveCount(count)
};

class JobSearchPage {

    constructor(page) {
        this.page = page;

        this.searchInput = page.getByRole('textbox', { name: locators.search.searchInput });

        this.suggestion = page.locator(locators.search.suggestion);

        this.searchButton = page.locator(locators.search.searchButton);

        this.jobCards = page.locator(locators.jobResults.jobCards);

        this.appliedFilters = page.locator(locators.filters.appliedCount);
    }

    async searchJob(keyword) {

        await assertions.searchInputVisible(this.searchInput);

        await this.searchInput.fill(keyword);

        await this.suggestion.filter({ hasText: new RegExp(`^${keyword}$`, 'i') }).click();

        await this.searchButton.click();

        await assertions.jobCardsVisible(this.jobCards);

    }

    async getInitialJobCount() {
        return await this.jobCards.count();
    }

    async selectLocation(location) {

        const locationCheckbox = this.page.locator(locators.filters.locationCheckbox(location));
        const locationLabel = this.page.locator(locators.filters.locationLabel(location));

        if (!(await locationCheckbox.isChecked())) {
            await locationLabel.click();
        }

        await assertions.locationSelected(locationCheckbox);
    }

    async selectSalary(salary) {

        const salaryCheckbox = this.page.locator(locators.filters.salaryCheckbox(salary));
        const salaryLabel = this.page.locator(locators.filters.salaryLabel(salary));

        if (!(await salaryCheckbox.isChecked())) {
            await salaryLabel.click();
        }

        await assertions.salarySelected(salaryCheckbox);
    }

    async selectFreshness(days) {
        await this.page.locator(locators.filters.freshnessFilter).click();
        await this.page.locator(locators.filters.freshnessOption(days)).click();
    }

    async verifyAppliedFilters(count) {
        await assertions.appliedFilterCount(this.appliedFilters, count);
    }

    async clearAllFilters() {

        await this.page.locator(locators.filters.appliedFilters).click();
        await this.page.getByRole('button', { name: 'Remove All' }).click();
    }

    async verifyFiltersCleared() {
        await assertions.filtersCleared(this.appliedFilters);
    }

    async verifyJobCountRestored(initialCount) {
        await assertions.jobCountRestored(this.jobCards, initialCount);
    }
}

module.exports = { JobSearchPage };
