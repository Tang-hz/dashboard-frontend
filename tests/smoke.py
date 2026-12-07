"""Vue 看板骨架的真实浏览器烟雾测试；运行前启动 npm run dev。"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE_URL = os.environ.get("DASHBOARD_BASE_URL", "http://127.0.0.1:5174")
PREVIEW_DIR = Path("previews")
PREVIEW_DIR.mkdir(exist_ok=True)


def assert_no_horizontal_overflow(page, label: str) -> None:
    dimensions = page.evaluate("""() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth
    })""")
    assert dimensions["scroll"] <= dimensions["client"] + 1, (label, dimensions)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000})
    console_errors: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)
    page.on("pageerror", lambda error: console_errors.append(str(error)))

    page.goto(f"{BASE_URL}/#/overview")
    page.wait_for_selector("h1:text-is('月度总览')")
    assert page.locator(".stat-value").all_text_contents() == ["—", "—", "—", "—"]
    assert page.get_by_text("尚未生成月度趋势").is_visible()
    assert page.get_by_text("尚未生成意图分布").is_visible()
    assert page.locator("#monthly-trend-chart").count() == 0
    assert page.locator("#intent-distribution-chart").count() == 0
    assert page.locator(".sidebar").evaluate("el => getComputedStyle(el).position") == "sticky"
    assert_no_horizontal_overflow(page, "desktop-overview")
    page.screenshot(path=PREVIEW_DIR / "vue-overview-desktop.png", full_page=True)

    page.select_option("#overview-intent", label="提醒缺失")
    assert page.locator("#overview-intent").input_value() == "提醒缺失"
    page.locator("form[data-form='overview'] button[data-action='reset-filters']").click()
    assert page.locator("#overview-intent").input_value() == ""

    page.locator(".sidebar a[href='#/association']").click()
    page.wait_for_selector("h1:text-is('特征关联')")
    assert page.get_by_text("尚未生成热力图").is_visible()
    assert page.locator("#feature-intent-heatmap").count() == 0
    assert_no_horizontal_overflow(page, "desktop-association")

    page.locator(".sidebar a[href='#/details']").click()
    page.wait_for_selector("h1:text-is('明细查询')")
    assert page.locator("#detail-empty-state").is_visible()
    assert page.locator("#complaint-detail-table").count() == 0
    assert_no_horizontal_overflow(page, "desktop-details")

    page.locator(".sidebar a[href='#/data']").click()
    page.wait_for_selector("h1:text-is('数据管理')")
    assert page.locator("#file-empty-state").is_visible()
    page.locator("#monthly-files").set_input_files({
        "name": "empty-month.csv",
        "mimeType": "text/csv",
        "buffer": "投诉意图,主套价格区间,付费方式,在网时长,客户品牌\n".encode("utf-8"),
    })
    assert page.get_by_text("empty-month.csv").is_visible()
    assert page.get_by_text("待校验", exact=True).is_visible()
    assert page.get_by_text("已选择 1 个文件").is_visible()
    page.locator("button[data-action='import-files']").click()
    assert page.get_by_text("数据解析模块尚未接入", exact=False).is_visible()
    page.screenshot(path=PREVIEW_DIR / "vue-data-selected.png", full_page=True)
    page.get_by_label("移除 empty-month.csv").click()
    assert page.locator("#file-empty-state").is_visible()
    page.get_by_label("关闭错误提示").click()
    assert page.locator(".global-alert").count() == 0

    page.goto(f"{BASE_URL}/#/overview")
    page.wait_for_selector("h1:text-is('月度总览')")
    for width in (768, 375):
        page.set_viewport_size({"width": width, "height": 900})
        assert_no_horizontal_overflow(page, f"responsive-{width}")
        assert page.get_by_text("尚未生成月度趋势").is_visible()
    page.screenshot(path=PREVIEW_DIR / "vue-overview-mobile.png", full_page=True)

    assert not console_errors, console_errors
    print("PASS: 4 routes, empty-data contracts, filter/reset, file select/import/remove, desktop/mobile overflow")
    print("PASS: console errors = 0")
    print("Screenshots: previews/vue-overview-desktop.png, vue-data-selected.png, vue-overview-mobile.png")
    browser.close()
