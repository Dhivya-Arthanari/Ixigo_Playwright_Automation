const { expect } = require('@playwright/test');

class BookingPage {
//this ->current class
  constructor(page) {
    this.page = page;
  }

  async reserveRoom() {

    await this.page.getByTestId('reserve-recommended-room').first().click();
  }

  async fillGuestDetails(data) {
    await this.page.locator('#gender-0').check();
    await this.page.locator('#firstName-input').fill(data.FirstName);
    await this.page.getByTestId('email-input').fill(data.Email);
    await this.page.getByTestId('mobile-input').fill(data.Mobile.toString());
    
    // await this.page.getByRole('textbox').nth(5).click();
    // await this.page.getByText('India').click();
    
  }

  async clickPayNow() {
    await this.page.getByRole('button', { name: 'Pay Now' }).click();
  }

  async validateError() {
    await expect(this.page.getByText('Your last name should have 3-20 characters')).toBeVisible();
  }
}

module.exports = { BookingPage };
