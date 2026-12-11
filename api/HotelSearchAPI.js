const { request, expect } = require('@playwright/test');
const { getPayload } = require('../utils/HotelPayloads');

// function getHotelListFromResponse(responseBody) {
//     const hotelCollections = [
//         responseBody?.data?.result?.inventoryInfoList,
//         responseBody?.data?.inventoryInfoList,
//         responseBody?.data?.result?.hotels,
//         responseBody?.data?.hotels,
//         responseBody?.data?.result?.hotelList,
//         responseBody?.data?.hotelList,
//         responseBody?.result?.inventoryInfoList,
//         responseBody?.inventoryInfoList,
//         responseBody?.data?.result?.results,
//         responseBody?.data?.results
//     ];

//     return hotelCollections.find(Array.isArray) || [];
// }

// function getHotelRating(hotel) {
//     const ratingValues = [
//         hotel?.reviewAndRating?.overallRating,
//         hotel?.reviewAndRating?.rating,
//         hotel?.rating,
//         hotel?.hotelRating,
//         hotel?.hotelScore,
//         hotel?.starRating,
//         hotel?.reviewScore,
//         hotel?.score
//     ];

//     const ratingValue = ratingValues.find(value => value !== undefined && value !== null && value !== '');
//     const numericRating = Number(ratingValue);

//     return Number.isFinite(numericRating) ? numericRating : 0;
// }

// function getHighestRatedHotel(responseBody) {
//     const hotels = getHotelListFromResponse(responseBody);

//     if (!hotels.length) {
//         console.log('No hotels found in API response.');
//         return null;
//     }

//     const highestHotel = [...hotels].sort((a, b) => getHotelRating(b) - getHotelRating(a))[0];

//     if (highestHotel) {
//         console.log('Highest Rated Hotel:', highestHotel.name || highestHotel.hotelName || 'Unknown Hotel');
//         console.log('Hotel Rating:', getHotelRating(highestHotel));
//     }

//     return highestHotel;
// }

async function searchHotelAPI(city) {

    const apiContext = await request.newContext({
        ignoreHTTPSErrors: true
    });

    try {
    const payload = getPayload(city);
    const token = "tg5crih6c02hmxilwjlusy0wuxd4xchcw7v7dg9cvv1dlgn2vemtywngx2lgy1y6slvmddNmFjZTE1ZjYwNWQ2ZTUyYzY0ZTI5ZTRm05iqbi16ept6q7ll9u3kovyxa2pvc8ehjt3cpugq8dfe08uk42kjvvt0u9puosw7a9avcolfbnecwrnnqpfpby6tepxp2"
    const response = await apiContext.post(
        'https://www.ixigo.com/accommodation-search/api/v3/accommodations/search',
        {
            data: payload,
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        }
    );
    const responseText = await response.text();
    expect(
        response.status(),
        `Hotel search API returned ${response.status()}: ${responseText}`
    ).toBe(200);
    const responseBody = JSON.parse(responseText);
    return { data: responseBody, payload };

    } finally {
        await apiContext.dispose();
    }
}
 //module.exports = { searchHotelAPI, getHighestRatedHotel };
module.exports = { searchHotelAPI };