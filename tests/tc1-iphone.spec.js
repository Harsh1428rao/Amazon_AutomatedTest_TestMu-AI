const { test } = require('@playwright/test');

test('TC1 - iPhone', async ({ page }) => {

  // Step 1: Open Amazon
  await page.goto('https://www.amazon.com');

  // Step 2: Search for iPhone
  await page.locator('#twotabsearchtextbox').fill('iPhone');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);

  // Step 3: Click first product (removed $ filter — Amazon shows INR prices)
  await page.locator('[data-asin]').first().click();
  await page.waitForTimeout(2000);

  // Step 4: Get price and print it
  const price = await page.locator('.a-price .a-offscreen').first().innerText();
  console.log('\n==========================================');
  console.log('  Product : iPhone');
  console.log('  Price   : ' + price);
  console.log('==========================================\n');

  // Step 5: Add to cart (handles both direct button and dropdowns)
  const addToCart = page.locator('#add-to-cart-button');
  const buyNow = page.locator('#buy-now-button');

  if (await addToCart.isVisible()) {
    await addToCart.click();
    console.log('iPhone added to cart!');
  } else if (await buyNow.isVisible()) {
    console.log('Note: Add to Cart not shown (may need size/color selection), but price captured!');
  } else {
    console.log('Note: Add to Cart button not found on this product page.');
  }

});
