Feature: Firefox and Chrome in one multiremote run on BrowserStack

  Scenario: Pause Firefox, use Chrome, close it, then resume and finish in Firefox
    Given I open the demo store in Firefox
    And I add the first product to the cart in Firefox
    When I switch to Chrome and sort products by lowest price
    And I close Chrome
    Then Firefox still shows 1 item in the cart
    And I proceed to checkout in Firefox and land on the sign in page
    And I close Firefox
