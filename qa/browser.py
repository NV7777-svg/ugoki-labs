"""Chromium smoke test for the real Pages entry points."""
import sys
from pathlib import Path
from urllib.parse import urljoin
import zipfile
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/")+"/"
with sync_playwright() as p:
    b=p.chromium.launch()
    desktop=b.new_context(viewport={"width":1440,"height":900},reduced_motion="reduce",accept_downloads=True)
    page=desktop.new_page()
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    bad=[]
    page.on("response",lambda r: bad.append((r.status,r.url)) if r.url.startswith(base) and r.status>=400 else None)
    for route in ("","library/","playground/","power-bi/","templates/","docs/"):
        response=page.goto(urljoin(base,route),wait_until="domcontentloaded")
        assert response and response.ok, route
        expect(page.locator("main")).to_be_visible()
    page.goto(urljoin(base,"library/"))
    expect(page.locator("#count")).to_have_text("37 of 37 studies")
    page.locator("#q").fill("bar update")
    expect(page.locator("#count")).to_have_text("1 of 37 studies")
    page.locator("#patternGrid a").first.click()
    expect(page.locator("#patternDialog")).to_be_visible()
    page.locator("#patReplay").click()
    page.get_by_role("button",name="Source code",exact=True).click()
    expect(page.locator("#patSource")).to_contain_text("<!doctype html>")
    with page.expect_download() as download:
        page.get_by_role("link",name="Download Power BI files (ZIP)").click()
    assert download.value.suggested_filename=="bar-update.zip"
    with zipfile.ZipFile(download.value.path()) as z: assert z.testzip() is None
    page.get_by_role("button",name="Close motion detail").click()
    page.locator("#q").fill("definitely-no-matching-study")
    expect(page.locator("#count")).to_have_text("0 of 37 studies")
    page.locator("#clear").click()
    expect(page.locator("#count")).to_have_text("37 of 37 studies")
    page.goto(urljoin(base,"playground/"))
    page.locator("#labValues").fill("bad")
    expect(page.locator("#labError")).to_contain_text("Enter seven nonnegative numbers")
    page.locator("#labReset").click()
    expect(page.locator("#labValues")).not_to_have_attribute("aria-invalid","true")
    page.locator("#labEffect").select_option("trend")
    page.locator("#still").click()
    expect(page.locator("#labStatic")).to_be_visible()
    page.goto(urljoin(base,"power-bi/"))
    expect(page.locator("#recipeCount")).to_have_text("8 implementation recipes")
    page.get_by_role("button",name="Open code & setup").first.click()
    expect(page.locator("#recipeDialog")).to_be_visible()
    assert not errors, errors
    assert not bad, bad
    mobile=b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,reduced_motion="reduce")
    mp=mobile.new_page()
    mp.goto(base)
    mp.locator("#menu").click()
    expect(mp.locator("#sheet")).to_be_visible()
    mp.locator("#sheet").get_by_role("link",name="Library",exact=True).click()
    expect(mp.locator("#count")).to_have_text("37 of 37 studies")
    b.close()
print("PASS: six pages; library search, preview, download, reset; playground validation and static view; recipe dialog; mobile navigation")
