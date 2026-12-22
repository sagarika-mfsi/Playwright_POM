
const { expect } = require('@playwright/test');

const locators = {

    heading: {
        jobTitle: 'h1[class*=header-title]'
    },

    text: {
        companyName: '[class*="company-name"]',
        loginText: (expectedText) => `text="${expectedText}"`
    },

    button: {
        applyButton: '#apply-button',
        closeModal: 'button[aria-label="Close"]'
    },

    modal: {
        loginModal: '[name="login-form"]'
    }

};

class JobDetailsPage {

    constructor(page) {
        this.page = page;
    }

    async getJobTitle() {

        const jobTitle = this.page.locator(locators.heading.jobTitle);
        await expect(jobTitle).toBeVisible();
        return await jobTitle.innerText();

    }
    async getCompanyName() {

        const companyName = this.page.locator(locators.text.companyName);
        await expect(companyName.first()).toBeVisible();
        return await companyName.first().innerText();

    }
    async verifyJobTitle(expectedJobTitle) {

        const jobTitle = this.page.locator(locators.heading.jobTitle);

        await expect(jobTitle).toBeVisible();

        await expect(jobTitle).toContainText(expectedJobTitle);
    }

    async verifyCompanyName(expectedCompanyName) {

        const companyName = this.page.getByText(expectedCompanyName,{ exact: true }).first();
        await expect(companyName).toBeVisible();
    }

    async scrollToApplyButton() {

        const applyButton = this.page.locator(locators.button.applyButton);

        await this.page.mouse.wheel(0, 700);

        await expect(applyButton).toBeVisible();
    }

    async clickApplyButton() {

        const applyButton = this.page.locator(locators.button.applyButton);

        await expect(applyButton).toBeVisible();

        await applyButton.click();
    }

    async verifyLoginModal(expectedText) {

        const loginModal = this.page.locator(locators.modal.loginModal);

        const loginText = loginModal.locator(locators.text.loginText(expectedText));

        await expect(loginModal).toBeVisible();

        await expect(loginText.first()).toBeVisible();
    }

    async closeLoginModal() {

        const loginModal = this.page.locator(locators.modal.loginModal);

        const closeButton = this.page.locator(locators.button.closeModal);

        await closeButton.click();

        await expect(loginModal).toBeHidden();
    }

    async verifyJobDetailsPage(expectedJobTitle) {

        const jobTitle = this.page.locator(locators.heading.jobTitle);

        await expect(jobTitle).toBeVisible();

        await expect(jobTitle).toContainText(expectedJobTitle);
    }
}

module.exports = { JobDetailsPage };