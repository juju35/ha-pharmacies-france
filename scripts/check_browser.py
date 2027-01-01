"""Exercise both filter paths, favourite persistence, escaping and unknown records."""

import os
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path("custom_components/pharmacies_france/frontend")
with sync_playwright() as pw:
    browser = getattr(pw, os.getenv("ENGINE", "chromium")).launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 320, "height": 620})
    page.route("https://demo.test/**", lambda r: r.fulfill(content_type="text/html", body="<main></main>"))
    page.goto("https://demo.test/")
    page.add_script_tag(path=str(root / "pharmacies-france-card.js"))
    page.add_script_tag(path="scripts/mock.js")
    page.evaluate("""()=>{
      const h=window.demo(false);h.language='en';
      h.states['sensor.demo'].attributes.locations[2].name='<img src=x>';
      window.el=document.createElement('pharmacies-france-card');
      el.setConfig({entity:'sensor.demo'});el.hass=h;document.body.append(el);
    }""")
    assert page.locator("details").count() == 3
    assert not page.locator("img").count()
    page.locator("summary").nth(1).click()
    page.locator("[data-favourite]").nth(1).click()
    assert page.locator("[data-favourite]").first.get_attribute("aria-pressed") == "true"
    for choice in ("open", "accessible"):
        page.locator("select").select_option(choice)
        assert page.locator("details").count() == 1
    assert page.evaluate("document.documentElement.scrollWidth<=320")
    browser.close()
