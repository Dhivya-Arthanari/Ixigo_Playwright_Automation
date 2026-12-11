const { expect } = require('@playwright/test');
 class HotelSearchPage {
    constructor(page) {
        this.page = page;
    }
    formatCalendarDate(dateString) {
        const date = new Date(dateString);
        const month = date.toLocaleString('en-US', {month: 'long'});
        const day = date.getDate();
        return `${month} ${day},`;
    }
    async openHotelsPage() {
        await this.page.goto(
            'https://www.ixigo.com/hotels',
            {
                waitUntil: 'domcontentloaded'
            }
        );
        const profileMenu = this.page.locator('span.flex.items-center.gap-5').first();
        await profileMenu.hover();
        await expect(this.page.getByText('Dhivya').first()).toBeVisible();
    }
    async searchHotel(city, checkInDate, checkOutDate) {
        await this.page.getByTestId('location-input-web').click();
        await this.page.getByTestId('location-input-web').fill(city);
        await this.page.getByTestId(city).click();
        const checkInLabel = this.formatCalendarDate(checkInDate);
        const checkOutLabel = this.formatCalendarDate(checkOutDate);
        await this.page.getByRole('button', { name: checkInLabel }).click();
        await this.page.getByRole('button', { name: checkOutLabel}).click();
        await this.page.getByTestId('search-hotels').click();
    }
}
module.exports = { HotelSearchPage };