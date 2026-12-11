
const { expect } = require('@playwright/test');

class HotelListingPage {

    constructor(page) {
        this.page = page;
    }

    async closePopup() {

        try {
            await this.page
                .getByTestId('bpg-home-modal-close')
                .click({ timeout: 10000 });
        }
        catch {
            console.log("Popup not displayed");
        }
    }

    async applyFilters() {

        await expect(this.page.getByText('Exceptional: 9+')).toBeVisible();

        await this.page.getByText('Exceptional: 9+').click();

        await this.page.getByText('Internet access').click();

        await this.page.getByRole('button', { name: 'View More' }).nth(1).click();

        await this.page.getByText('CCTV/Security').click();

    //     await this.page
    //         .getByText('Sort by: Popularity')
    //         .click();

    //     await this.page
    //         .getByText('PriceHigh to Low')
    //         .click();
     }

    async openFirstHotel() {
        const hotelPagePromise = this.page.waitForEvent('popup');
        await this.page.getByRole('link', {name: /Add to wishlist/i}).first().click();
        return await hotelPagePromise;
    }
}
module.exports = { HotelListingPage };