const bstackOptions = (sessionName) => ({
  os: 'Windows',
  osVersion: '11',
  projectName: 'WDIO Multiremote',
  buildName: 'multiremote-firefox-chrome',
  sessionName,
  debug: true,
  networkLogs: true
});

export const config = {
  runner: 'local',
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,

  specs: ['./features/**/*.feature'],
  maxInstances: 1,

  // Multiremote: capabilities is an object keyed by browser name.
  // Both sessions are created for the scenario; the steps decide which one is driven.
  capabilities: {
    firefoxBrowser: {
      capabilities: {
        browserName: 'firefox',
        browserVersion: 'latest',
        'bstack:options': bstackOptions('multiremote - firefox')
      }
    },
    chromeBrowser: {
      capabilities: {
        browserName: 'chrome',
        browserVersion: 'latest',
        'bstack:options': bstackOptions('multiremote - chrome')
      }
    }
  },

  services: [['browserstack', { browserstackLocal: false }]],

  framework: 'cucumber',
  reporters: ['spec'],
  logLevel: 'info',
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  cucumberOpts: {
    require: ['./features/step-definitions/*.js'],
    timeout: 180000
  }
};
