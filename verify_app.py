from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    # 1. Navigate to the dashboard
    page.goto("http://localhost:3000")

    # 2. Check for key elements on the dashboard
    expect(page.get_by_text("Breast Cancer Diagnostic Workflow")).to_be_visible()

    # 3. Test Tooltips
    # Hover over "Tissue Composition"
    page.get_by_text("Tissue Composition").hover()
    expect(page.get_by_text("Refers to the physical makeup")).to_be_visible()
    print("Tooltip verified")

    # 4. Test Chat Widget
    # Open Chat
    # Find the button.
    # It's inside a div with class 'fixed bottom-4 right-4'.
    page.locator(".fixed.bottom-4.right-4 button").click()
    print("Chat widget opened")

    # 5. Check if chat window is open
    expect(page.get_by_role("heading", name="AI Assistant")).to_be_visible()

    # The 'Educational Purposes Only' text in the chat header
    expect(page.locator(".bg-blue-600").get_by_text("Educational Purposes Only")).to_be_visible()

    # 6. Send a message
    page.get_by_placeholder("Ask about terms or interface...").fill("What is Margin Type?")

    # Click send button (it's a button type=submit)
    page.locator("button[type='submit']").click()
    print("Message sent")

    # 7. Wait for response
    # The response should contain "describes the edge or border".
    expect(page.get_by_text("describes the edge or border")).to_be_visible(timeout=20000)
    print("Response received")

    # 8. Take screenshot
    page.screenshot(path="verification_screenshot.png", full_page=True)
    print("Screenshot taken")

    browser.close()

with sync_playwright() as p:
    run(p)
