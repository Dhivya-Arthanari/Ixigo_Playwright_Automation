Feature: Ixigo hotel booking
  As a customer
  I want to search for a hotel and enter booking details
  So that I can verify booking validation

  Scenario: Search for a hotel and validate guest details
    Given the hotel search API returns results for "Kochi"
    When I search for hotels using the API city and dates
    And I close the popup and apply hotel filters
    And I open the first hotel
    And I reserve a room and enter guest details from Excel
    When I attempt to pay
    Then the missing last-name validation error should be visible