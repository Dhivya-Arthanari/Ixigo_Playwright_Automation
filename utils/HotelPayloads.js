const locations = {
  Kochi: {
    cityId: "501",
    locationId: "501",
    stateId: "10",
    masterLocationId: "35811",
    locationName: "Kochi"
  },

  Chennai: {
    cityId: "571",
    locationId: "571",
    stateId: "5",
    masterLocationId: "37734",
    locationName: "Chennai"
  },

  Bengaluru: {
    cityId: "86",
    locationId: "86",
    masterLocationId: "3644",
    locationName: "Bengaluru"
  },

  Pune: {
    cityId: "556",
    locationId: "556",
    masterLocationId: "37065",
    locationName: "Pune"
  }
};

const basePayload = {
    adultCount: 2,
    basePrice: "",
    cc: "",
    childAges: [],
    childCount: 0,
    cohort: "4",
    countryId: "1",
    filterCriteria: [],
    hasUpcomingTrip: false,
    hotelInfoToken: "",
    hyperPersonalizedRequest: true,
    isNearByHotelsEnabled: false,
    lastViewedHotelIDs: [],
    locationType: "C",
    pageNumber: 1,
    pageSize: 10,
    paginationUsed: false,
    radius: null,
    receivedResults: 0,
    roomCount: 1,
    sortCriteria: "SC_P",
    source: "Autocomplete",
    subsource: "Autocomplete",
    targetHotelId: "",
    tax: "",
    unifiedSearchHotelIds: [],
    variantType: "C",
    checkinTime: null
};

function formatApiDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day} 00:00:00`;
}

function getPayload(city) {
  const checkin = new Date();
  checkin.setDate(checkin.getDate() + 7);
  checkin.setHours(0, 0, 0, 0);

  const checkout = new Date(checkin);
  checkout.setDate(checkout.getDate() + 2);

  return {
    ...basePayload,
    checkinDate: formatApiDate(checkin),
    checkoutDate: formatApiDate(checkout),
    ...locations[city]
  };
}

module.exports = { getPayload, locations ,basePayload};
