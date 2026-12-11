const { test, expect } = require('@playwright/test');
const { searchHotelAPI, getHighestRatedHotel } = require('../api/HotelSearchAPI');
const { POManager } = require('../pages/POManager');
const { getTestData } = require('../utils/ExcelReader');
//fixture for login
// const { customtest } = require('../utils/fixtureforlogin');
// //Json->String->js object
// const loginData = JSON.parse(JSON.stringify(require('../data/loginData.json')));
//storageState
// test.beforeAll('Create State', async ({ browser }) => {
//   const context = await browser.newContext();
//   const page = await context.newPage();
//   await page.goto('https://www.ixigo.com/');
//   await page.getByText('Log in/Sign up').first().click();
//   await page.pause();
//   await page.getByPlaceholder('Enter Mobile Number').fill('8681057874');
//   //Using json to fill data
//   //await page.getByPlaceholder('Enter Mobile Number').fill(loginData.mobileNumber);
//   await page.getByRole('button', { name: 'Continue' }).click();
//   const cg = page.locator('#wiz-iframe-intent').contentFrame().getByRole('button', { name: '×' });
//   await cg.click();
//   await page.pause(); // Enter OTP manually
//   // Wait until username appears
//   const profileMenu = page.locator("span.flex.items-center.gap-5").first();
//   await profileMenu.hover();
//   await expect(page.getByText('Dhivya').first()).toBeVisible();
//   await context.storageState({path: 'state.json'});
//   console.log('State saved successfully');
// });

//this below test for login using fixture
// customtest('Login', async ({ browser, logindata }) => {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto('https://www.ixigo.com/');
//     await page.getByText('Log in/Sign up').first().click();
//     //   await page.getByPlaceholder('Enter Mobile Number').fill('8681057874');
//     //   //Using json to fill data
//     await page.getByPlaceholder('Enter Mobile Number').fill(logindata.mobileNumber);
//     await page.getByRole('button', { name: 'Continue' }).click();
//     const cg = page.locator('#wiz-iframe-intent').contentFrame().getByRole('button', { name: '×' });
//     await cg.click();
//     await page.pause(); // Enter OTP manually
//     // Wait until username appears
//     const profileMenu = page.locator("span.flex.items-center.gap-5").first();
//     await profileMenu.hover();
//     await expect(page.getByText('Dhivya').first()).toBeVisible();
//     await context.storageState({ path: 'state.json' });
// });


//this below for loop, we can use test to run tests in diffrent cities. This will allow us to run the same test for multiple cities concurrently, improving test execution time. Here's how you can implement it:
// const cities = Object.keys(locations);
// for (const cityName of cities) {
// test(`API Search -> UI Filter -> Booking - ${cityName}`, async ({ browser }) => {
//     console.log(cityName);
// }

function normalizeText(value) {
  return (value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
test('Hotel End-to-End Flow', async ({ browser }) => {

    test.setTimeout(180000);

    // ==========================
    // API SEARCH
    // ==========================

    const apiResponse = await searchHotelAPI('Kochi');
    expect(apiResponse.data?.data?.additionalInfo?.refLocationName).toBeTruthy();
    const city = apiResponse.data.data.additionalInfo.refLocationName;
    const checkInDate = apiResponse.payload.checkinDate;
    const checkOutDate = apiResponse.payload.checkoutDate;
    const hotels = apiResponse.data.data.result.inventoryInfoList;
    expect(hotels.length).toBeGreaterThan(0);
    console.log(`API Returned City: ${city}`);
    console.log(`API Returned CheckInDate: ${checkInDate}`);
    console.log(`API Returned CheckOutDate: ${checkOutDate}`);
    expect(city).toContain('Kochi');

    // const highestHotel = getHighestRatedHotel(apiResponse.data);
    // const apiHotelName = highestHotel?.name || highestHotel?.hotelName || 'Unknown Hotel';
    // console.log('Highest Rated Hotel:', apiHotelName);
    // expect(highestHotel).toBeTruthy();
    // expect(apiHotelName).not.toBe('Unknown Hotel');
    // ==========================
    // OPEN UI
    // ==========================

    const context = await browser.newContext({
        storageState: 'state.json'
    });
    const page = await context.newPage();
    const poManager = new POManager(page);
    // ==========================
    // SEARCH PAGE
    // ==========================

    const searchPage = poManager.getSearchPage();
    await searchPage.openHotelsPage();
    // Search using API 
    await searchPage.searchHotel(city, checkInDate, checkOutDate);

    // ==========================
    // LISTING PAGE
    // ==========================

    const listingPage = poManager.getListingPage();
    await listingPage.closePopup();
    await listingPage.applyFilters();
   
    // ==========================
    // OPEN HOTEL
    // ==========================
    
    const hotelPage = await listingPage.openFirstHotel();

    // ==========================
    // NEW POManager FOR NEW TAB
    // ==========================

    const hotelPOManager = new POManager(hotelPage);

    // ==========================
    // BOOKING PAGE
    // ==========================

    const bookingPage = hotelPOManager.getBookingPage();
    await bookingPage.reserveRoom();

    // ==========================
    // EXCEL DATA
    // ==========================

    const data = getTestData('Sheet1')[0];
    await bookingPage.fillGuestDetails(data);

    // ==========================
    // PAY NOW
    // ==========================

    await bookingPage.clickPayNow();

    // ==========================
    // VALIDATION
    // ==========================

    await bookingPage.validateError();
    await context.close();

});
// test('API returns the highest rated hotel', async () => {
//     const apiResponse = await searchHotelAPI('Kochi');
//     const highestHotel = getHighestRatedHotel(apiResponse.data);
    
//     console.log('Highest Rated Hotel:', highestHotel?.name || 'Not found');
//     console.log('Hotel Rating:', highestHotel?.rating ?? highestHotel?.overallRating ?? 'N/A');

//     expect(highestHotel).toBeTruthy();
//     expect(highestHotel.name).toBeTruthy();
// });
