"""Reproducible card screenshots with fictional entities only."""

import os
from pathlib import Path

from gif import record_gif
from playwright.sync_api import sync_playwright

root = next(Path("custom_components").glob("*/manifest.json")).parent
slug = root.name.replace("_", "-")
Path("screenshots").mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser = getattr(pw, os.getenv("ENGINE", "chromium")).launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 420, "height": 1200}, device_scale_factor=2)
    if os.getenv("BUILD_ICON"):
        for size, file in [(256, "icon"), (512, "icon@2x"), (256, "logo"), (512, "logo@2x")]:
            page.set_content(
                f"<style>body{{margin:0}}svg{{width:{size}px;height:{size}px}}</style>"
                + (root / "brand/icon.svg").read_text()
            )
            page.locator("svg").screenshot(path=str(root / f"brand/{file}.png"), omit_background=True)
    # The time it is is drawn on the bars
    page.clock.set_fixed_time("2030-01-08T18:35:00+01:00")
    page.route("https://demo.test/**", lambda route: route.fulfill(content_type="text/html", body="<main></main>"))
    page.goto("https://demo.test/")
    page.add_style_tag(content="body{margin:0;font-family:Roboto,Arial,sans-serif}")
    page.add_script_tag(path=str(root / "frontend" / f"{slug}-card.js"))
    page.add_script_tag(path="scripts/mock.js")
    page.evaluate("localStorage.setItem('pharmacies-france:sensor.demo','1')")
    for mode in ("card", "card-hours", "mini", "mini-zoom", "mini-classic"):
        for dark in (False, True):
            page.evaluate(
                """([slug,mode,dark])=>{
              document.body.style.cssText=dark?
                '--card-background-color:#1c1c1c;--secondary-background-color:#282828;--primary-text-color:#e1e1e1;'+
                '--secondary-text-color:#9b9b9b;--divider-color:rgba(225,225,225,.12)':
                '--card-background-color:#fff;--secondary-background-color:#ececec;--primary-text-color:#212121;'+
                '--secondary-text-color:#727272;--divider-color:rgba(0,0,0,.12)';
              const el=document.createElement(slug+(mode.startsWith('card')?'':'-mini')+'-card');
              document.querySelector("main").replaceChildren(el);
              el.setConfig({entity:'sensor.demo',illustration:mode!=='mini-classic'});
              el.hass=window.demo(dark,mode);
              window.card=el;
            }""",
                [slug, mode, dark],
            )
            page.wait_for_timeout(200)
            page.evaluate("window.check()")
            if mode == "card-hours":
                page.locator("button.row").first.click()
                page.mouse.move(0, 1199)
            if mode == "mini-zoom":
                page.locator("button.expand").click()
                assert page.locator("section").count()
                page.mouse.move(0, 1199)
            name = mode + ("-dark" if dark else "")
            page.locator("main").screenshot(path=f"screenshots/{name}.png", animations="disabled")
            if mode == "card":
                record_gif(page, f"{slug}-card", "crosses" + ("-dark" if dark else ""), 4000)
    browser.close()
