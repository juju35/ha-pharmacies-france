"""Exercise the filters, the popup, favourite persistence, escaping, unknown records and narrow cards."""

import os
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path("custom_components/pharmacies_france/frontend")
with sync_playwright() as pw:
    browser = getattr(pw, os.getenv("ENGINE", "chromium")).launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 320, "height": 620})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.clock.set_fixed_time("2030-01-08T18:35:00+01:00")
    page.route("https://demo.test/**", lambda r: r.fulfill(content_type="text/html", body="<main></main>"))
    page.route(
        "**/pharmacies_france/*.json*",
        lambda r: r.fulfill(path=root / r.request.url.split("/")[-1].split("?")[0], content_type="application/json"),
    )
    page.goto("https://demo.test/")
    page.add_script_tag(path=str(root / "pharmacies-france-card.js"))
    page.add_script_tag(path="scripts/mock.js")
    page.evaluate("""()=>{
      const h=window.demo(false),list=h.states['sensor.demo'].attributes.locations;
      list[3].name='<img src=x>';
      for(let i=5;i<9;i++)list.push({id:String(i),name:'Pharmacie '+i,km:i,status:null});
      window.el=document.createElement('pharmacies-france-card');
      el.setConfig({entity:'sensor.demo'});el.hass=h;document.body.append(el);
    }""")
    rows, popup = page.locator("button.row"), page.locator(".modal")
    assert not page.locator("img").count()
    # Five, then the others
    assert rows.count() == 5
    page.locator(".more").click()
    assert rows.count() == 8
    page.locator(".more").click()
    assert rows.count() == 5
    # A popup, closed by its button, Escape, its backdrop or a click elsewhere
    for close in (
        lambda: page.locator(".close").click(),
        lambda: page.keyboard.press("Escape"),
        lambda: page.locator(".backdrop").click(position={"x": 3, "y": 300}),
        lambda: page.evaluate("document.body.click()"),
    ):
        rows.first.click()
        assert popup.count() == 1
        close()
        assert popup.count() == 0
    # From the keyboard, the focus comes back to the row
    rows.nth(1).focus()
    page.keyboard.press("Enter")
    focused = "el.shadowRoot.activeElement?.dataset.key"
    assert page.evaluate(focused) == "close"
    page.keyboard.press("Escape")
    assert page.evaluate(focused) == "row-2"
    # The favourite comes first, and is kept
    rows.nth(1).click()
    assert page.locator("a.act[href*='destination=48.2,-1.6']").count() == 1
    page.locator("[data-action=favourite]").click()
    assert page.locator("[data-action=favourite]").get_attribute("aria-pressed") == "true"
    page.keyboard.press("Escape")
    assert rows.first.get_attribute("data-arg") == "2"
    assert page.evaluate("localStorage.getItem('pharmacies-france:sensor.demo')") == "2"
    for choice, count in (("open", 2), ("accessible", 2), ("all", 5)):
        page.locator(f"[data-arg={choice}]").click()
        assert rows.count() == count
    # What is clicked under an unfolded mini card stays under the pointer
    shift = page.evaluate("""async()=>{
      const mini=document.createElement('pharmacies-france-mini-card'),below=document.createElement('button');
      mini.setConfig({entity:'sensor.demo'});mini.hass=el.hass;
      mini.style.cssText='display:block;margin-top:1500px';below.textContent='Below';below.style.cssText='display:block;margin-bottom:2000px';
      el.before(mini,below);
      mini.shadowRoot.querySelector('.expand').click();
      below.scrollIntoView({block:'center'});
      const at=below.getBoundingClientRect().top;
      below.click();
      const moved=below.getBoundingClientRect().top-at,folded=!mini.expanded;
      mini.remove();below.remove();scrollTo(0,0);
      return folded?Math.round(moved):'not folded'}""")
    assert shift == 0, shift
    # Nothing leaves the card, in long languages and narrow
    for name in ("en", "fr", "de", "el", "ru", "hu"):
        page.evaluate("name=>{el.hass={...el.hass,language:name}}", name)
        page.wait_for_timeout(100)
        for width in (210, 280, 320, 480):
            page.set_viewport_size({"width": width, "height": 900})
            for opened in (False, True):
                if opened:
                    rows.nth(1).click()
                out = page.evaluate("""()=>{
                  const card=el.getBoundingClientRect();
                  const bad=n=>{const r=n.getBoundingClientRect();return r.width&&r.right>card.right+1};
                  return [...el.shadowRoot.querySelectorAll('section *,.modal *')].filter(bad)
                    .map(n=>n.textContent)}""")
                assert not out, (name, width, out)
            page.keyboard.press("Escape")
    # A minute goes by, the page scrolled to its end: nothing moves, the header and its loops stay. Without the scroll
    # anchoring of Chromium, which hides a jump. The classic header puts the pill on its own line
    page.set_viewport_size({"width": 400, "height": 500})
    for illustrated in (True, False):
        for tag in ("pharmacies-france-card", "pharmacies-france-mini-card"):
            page.clock.set_fixed_time("2030-01-08T18:35:00+01:00")
            page.evaluate(
                """([tag,illustration])=>{
              document.scrollingElement.style.overflowAnchor='none';
              const before=document.createElement('div');before.style.height='900px';
              window.el=document.createElement(tag);
              el.setConfig({entity:'sensor.demo',illustration,title:'The longest title that a card has ever had'});
              el.hass=window.demo(false);
              document.body.replaceChildren(before,el);
            }""",
                [tag, illustrated],
            )
            page.wait_for_timeout(150)
            page.evaluate("()=>{scrollTo(0,1e6);window.was=[scrollY,el.shadowRoot.querySelector('header')]}")
            page.clock.set_fixed_time("2030-01-08T18:36:00+01:00")
            page.evaluate("()=>{el.hass={...el.hass}}")
            page.wait_for_timeout(100)
            assert "54 min" in page.evaluate("el.shadowRoot.textContent")
            now = "scrollY===was[0]&&el.shadowRoot.querySelector('header')===was[1]&&!el.style.minHeight"
            assert page.evaluate(now), (tag, illustrated)
    # Opened from the end of a long list, the popup is on the screen; the same favourite on two cards
    page.evaluate("""()=>{
      const h=window.demo(false),list=h.states['sensor.demo'].attributes.locations;
      for(let i=5;i<25;i++)list.push({...list[0],id:String(i),name:'Pharmacie '+i,km:i});
      window.el=document.createElement('pharmacies-france-card');
      window.other=document.createElement('pharmacies-france-mini-card');
      for(const card of [el,other]){card.setConfig({entity:'sensor.demo'});card.hass=h}
      document.body.replaceChildren(other,el);
    }""")
    page.locator(".more").click()
    rows.last.click()
    box = popup.bounding_box()
    assert 0 <= box["y"] < 250, box
    page.locator("[data-action=favourite]").click()
    assert page.evaluate("el.favourite==='24'&&other.favourite==='24'")
    page.keyboard.press("Escape")
    assert not errors, errors
    browser.close()
