const {After,Before,Given,When,Then,setDefaultTimeout} = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');
const path = require('path');
const { searchHotelAPI } = require('../../api/HotelSearchAPI');
const { POManager } = require('../../pages/POManager');
const { getTestData } = require('../../utils/ExcelReader');

setDefaultTimeout(180000);

Before(async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext({
        storageState: 'state.json',
        ignoreHTTPSErrors: true
    });
  this.page = await this.context.newPage();
});

After(async function () {
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});

Given('the hotel search API returns results for {string}', async function (cityName) {
  const apiResponse = await searchHotelAPI(cityName);
  const returnedCity = apiResponse.data?.data?.additionalInfo?.refLocationName;
  const hotels = apiResponse.data?.data?.result?.inventoryInfoList;
  
  expect(returnedCity).toBeTruthy();
  expect(hotels?.length).toBeGreaterThan(0);
  expect(returnedCity).toContain(cityName);

  this.city = returnedCity;
  this.checkInDate = apiResponse.payload.checkinDate;
  this.checkOutDate = apiResponse.payload.checkoutDate;
});

When('I search for hotels using the API city and dates', async function () {
  const poManager = new POManager(this.page);
  const searchPage = poManager.getSearchPage();

  await searchPage.openHotelsPage();
  await searchPage.searchHotel(this.city, this.checkInDate, this.checkOutDate);

  this.listingPage = poManager.getListingPage();
});

When('I close the popup and apply hotel filters', async function () {
  await this.listingPage.closePopup();
  await this.listingPage.applyFilters();
});

When('I open the first hotel', async function () {
  const hotelPage = await this.listingPage.openFirstHotel();
  this.bookingPage = new POManager(hotelPage).getBookingPage();
});

When('I reserve a room and enter guest details from Excel', async function () {
  await this.bookingPage.reserveRoom();

  const [guestData] = getTestData('Sheet1');
  expect(guestData).toBeTruthy();
  await this.bookingPage.fillGuestDetails(guestData);
});

When('I attempt to pay', async function () {
  await this.bookingPage.clickPayNow();
});

Then('the missing last-name validation error should be visible', async function () {
  await this.bookingPage.validateError();
});