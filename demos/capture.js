import puppeteer from 'puppeteer';

async function captureApp() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    console.log('Navigating to http://localhost:5173/...');
    await page.goto('http://localhost:5173/', {
      waitUntil: 'networkidle2',
      timeout: 10000
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('Taking login screenshot...');
    await page.screenshot({
      path: 'screenshot-login.png',
      fullPage: true
    });

    // Fill in login form
    console.log('Logging in...');
    await page.type('input[type="email"]', 'atshhonor5@gmail.com');
    await page.type('input[type="password"]', 'admin');
    await page.click('button[type="submit"]');

    // Wait for navigation after login
    await new Promise(resolve => setTimeout(resolve, 3000));

    console.log('Taking admin dashboard screenshot...');
    await page.screenshot({
      path: 'screenshot-admin.png',
      fullPage: true
    });

    // Click "My Dashboard" button
    console.log('Navigating to main dashboard...');
    await page.click('button.nav-btn');
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Taking main pomodoro screenshot...');
    await page.screenshot({
      path: 'screenshot-pomodoro.png',
      fullPage: true
    });

    // Get page title and HTML structure
    const title = await page.title();
    const bodyHTML = await page.evaluate(() => document.body.innerHTML);

    console.log('\n=== APP ANALYSIS ===');
    console.log('Title:', title);
    console.log('\nScreenshots saved to: screenshot-login.png, screenshot-admin.png, screenshot-pomodoro.png');
    console.log('\nHTML Structure:');
    console.log(bodyHTML.substring(0, 3000) + '...');

  } catch (error) {
    console.error('Error capturing app:', error.message);
  } finally {
    await browser.close();
  }
}

captureApp();
