// lib/playwright/postBatDongSan.ts
import { chromium } from "playwright";

interface PostParams {
  username: string;
  password: string;
  title: string;
  content: string;
  price: string;
  location: string;
}

export async function postBatDongSan({
  username,
  password,
  title,
  content,
  price,
  location,
}: PostParams): Promise<string> {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();

  try {
    // === LOGIN ===
    console.log("Navigating to login page...");
    await page.goto("https://batdongsan.com.vn/sellernet/trang-dang-nhap", {
      waitUntil: "domcontentloaded",
      timeout: 60000, // Tăng thời gian chờ lên 60 giây
    });

    // Kiểm tra sự tồn tại của trường username
    const usernameInput = await page.locator('input[name="username"]').first();
    if (!(await usernameInput.isVisible())) {
      throw new Error(
        "Không tìm thấy trường username. Vui lòng kiểm tra selector hoặc cấu trúc trang web."
      );
    }

    console.log("Filling username...");
    await usernameInput.fill(username, { timeout: 10000 });

    // Kiểm tra sự tồn tại của trường password
    const passwordInput = await page.locator('input[name="password"]').first();
    if (!(await passwordInput.isVisible())) {
      throw new Error(
        "Không tìm thấy trường password. Vui lòng kiểm tra selector hoặc cấu trúc trang web."
      );
    }

    console.log("Filling password...");
    await passwordInput.fill(password, { timeout: 10000 });

    // Kiểm tra nút submit
    const submitButton = await page.locator('button[type="submit"]').first();
    if (!(await submitButton.isVisible())) {
      throw new Error(
        "Không tìm thấy nút submit. Vui lòng kiểm tra selector hoặc cấu trúc trang web."
      );
    }

    console.log("Clicking submit button...");
    await submitButton.click();

    // Chờ đến khi đăng nhập hoàn tất hoặc phát hiện lỗi
    await page.waitForLoadState("networkidle", { timeout: 60000 });
    if (page.url().includes("dang-nhap")) {
      throw new Error(
        "Đăng nhập thất bại - kiểm tra username/password hoặc có CAPTCHA."
      );
    }

    // === ĐĂNG BÀI ===
    console.log("Navigating to post page...");
    await page.goto("https://batdongsan.com.vn/nguoi-ban/dang-tin", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    // Kiểm tra sự tồn tại của trường title
    const titleInput = await page.locator('input[name="title"]').first();
    if (!(await titleInput.isVisible())) {
      throw new Error(
        "Không tìm thấy trường title. Vui lòng kiểm tra selector hoặc cấu trúc trang web."
      );
    }

    console.log("Filling post details...");
    await titleInput.fill(title, { timeout: 10000 });
    await page.fill('textarea[name="description"]', content, {
      timeout: 10000,
    });
    await page.fill('input[name="price"]', price, { timeout: 10000 });
    await page.fill('input[name="location"]', location, { timeout: 10000 });

    // Kiểm tra nút submit bài đăng
    const postSubmitButton = await page
      .locator('button[type="submit"]')
      .first();
    if (!(await postSubmitButton.isVisible())) {
      throw new Error(
        "Không tìm thấy nút submit bài đăng. Vui lòng kiểm tra selector hoặc cấu trúc trang web."
      );
    }

    console.log("Submitting post...");
    await postSubmitButton.click();

    // Chờ redirect tới trang bài viết đã đăng
    await page.waitForLoadState("networkidle", { timeout: 60000 });
    const finalUrl = page.url();

    console.log(`Post successful. Final URL: ${finalUrl}`);
    return finalUrl;
  } catch (error) {
    console.error("postBatDongSan error:", error);
    throw error;
  } finally {
    await context.close();
    await browser.close();
  }
}
