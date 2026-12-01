import { Given, When, Then } from '@cucumber/cucumber';
import { multiRemoteBrowser as browser } from '@wdio/globals';
import { expect } from 'chai';

const BASE_URL = 'https://www.bstackdemo.com/';

// In multiremote, each named capability is its own independent session.
// getInstance(name) returns a plain browser object for just that session.
const firefox = () => browser.getInstance('firefoxBrowser');
const chrome = () => browser.getInstance('chromeBrowser');

let firefoxSessionId;
let firefoxUrlBeforeChrome;

Given('I open the demo store in Firefox', async () => {
  await firefox().url(BASE_URL);
  expect(await firefox().getTitle()).to.equal('StackDemo');
});

Given('I add the first product to the cart in Firefox', async () => {
  const ff = firefox();
  await ff.$('[id="1"] .shelf-item__buy-btn').click();
  const qty = ff.$('.bag__quantity');
  await qty.waitUntil(async () => (await qty.getText()) === '1', {
    timeout: 15000,
    timeoutMsg: 'cart quantity did not become 1 in Firefox'
  });
  // Remember Firefox state so we can prove the same session resumes after Chrome
  firefoxSessionId = ff.sessionId;
  firefoxUrlBeforeChrome = await ff.getUrl();
});

// Firefox is idle (paused) while only the Chrome instance is driven here
When('I switch to Chrome and sort products by lowest price', async () => {
  const ch = chrome();
  await ch.url(BASE_URL);
  const sort = ch.$('select');
  await sort.waitForDisplayed();
  await sort.selectByAttribute('value', 'lowestprice');
  expect(await sort.getValue()).to.equal('lowestprice');
});

When('I close Chrome', async () => {
  await chrome().deleteSession();
});

Then('Firefox still shows 1 item in the cart', async () => {
  const ff = firefox();
  expect(ff.sessionId).to.equal(firefoxSessionId);
  expect(await ff.getUrl()).to.equal(firefoxUrlBeforeChrome);
  expect(await ff.$('.bag__quantity').getText()).to.equal('1');
});

Then('I proceed to checkout in Firefox and land on the sign in page', async () => {
  const ff = firefox();
  await ff.$('.buy-btn').click();
  await ff.waitUntil(async () => (await ff.getUrl()).includes('/signin'), {
    timeout: 15000,
    timeoutMsg: 'expected to land on /signin'
  });
  expect(await ff.$('#username').isDisplayed()).to.equal(true);
});

Then('I close Firefox', async () => {
  await firefox().deleteSession();
});
