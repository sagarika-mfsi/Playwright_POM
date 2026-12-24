const { expect } = require('@playwright/test');

const locators = {
    input: {
        searchInput: 'Enter skills / designations / companies',
    },
    list: {
        suggestion: '.suggestor-drop-layer li',
    },
    button: {
        searchButton: '.qsbSubmit',
    },
};

class HomePage {
    constructor(page) {
        this.page = page;
    }

    async searchJobAndValidate(keyword, expectedUrl) {

        const searchInput = this.page.getByRole('textbox', { name: locators.input.searchInput });
        await expect(searchInput).toBeVisible();
        await searchInput.fill(keyword);

        const suggestion = this.page.locator(locators.list.suggestion).filter({ has: this.page.locator(`[title="${keyword}"]`) });

        await suggestion.click();

        await this.page.locator(locators.button.searchButton).click();
        await expect(this.page).toHaveURL(expectedUrl);
    }
}
module.exports = { HomePage };