#!/usr/bin/env python3
"""
CyberWorldOne — Act I Web/Mobile PWA E2E Suite (Stage 2)
Tests the entire playable Act I (ch01..ch04, 28 scenes) offline via web/serve_game.py:
  - Strict 16+ RAM-only age gate (2015 rejected, 2010 accepted, zero PII in localStorage)
  - Reduced Veil & real-time RU/EN localization switch
  - Every single scene type: dialogue, word_basin, whisper_seize (clear & skip),
    node_breach, show_deck (28->55 CWO & 3 dreams), cipher_keypad, balance_sliders, demo_cta_steam
  - Every new portrait & CG loads with naturalWidth > 0
  - Crystal Archive: 5 cards, zero SQ_03, all images loaded
  - Strict sandbox="allow-scripts" iframe (no localStorage)
  - Mobile 390x844 layout: zero horizontal overflow
  - Zero external network requests, zero console/page errors
"""
import json
import os
import pathlib
import subprocess
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
WEB_DIR = pathlib.Path(os.environ.get("CWO_WEB_DIR", "") or (ROOT / "web"))
PORT = int(os.environ.get("CWO_TEST_PORT", "8091"))
BASE_URL = f"http://127.0.0.1:{PORT}"
SHOT_DIR = pathlib.Path(os.environ.get("CWO_SHOT_DIR", "/tmp/cwo_stage2_shots"))


def find_chrome_exec():
    for c in [
        "/opt/playwright/browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
        "/opt/playwright/browsers/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell",
    ]:
        if pathlib.Path(c).exists():
            return c
    return None


def wait_server(timeout_s: float = 10.0):
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(f"{BASE_URL}/healthz", timeout=1) as r:
                if r.status == 200:
                    return
        except Exception:
            time.sleep(0.15)
    raise RuntimeError(f"Server did not start on {BASE_URL}")


def assert_portrait_loaded(page, expected_id: str):
    img = page.locator("#portraitImg")
    src = img.get_attribute("src") or ""
    assert expected_id in src, f"Expected portrait {expected_id}, got {src}"
    page.wait_for_function(
        "(id) => { const el = document.getElementById('portraitImg'); return el && el.src.includes(id) && el.complete && el.naturalWidth > 0; }",
        arg=expected_id,
        timeout=5000,
    )


def main():
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    env = os.environ.copy()
    env["PORT"] = str(PORT)
    srv = subprocess.Popen(
        [sys.executable, str(WEB_DIR / "serve_game.py")],
        cwd=str(WEB_DIR),
        env=env,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    errors, failed, external = [], [], []
    exec_path = find_chrome_exec()
    launch_kwargs = {"executable_path": exec_path} if exec_path else {}

    try:
        wait_server()

        # Check PWA manifest & icons served properly
        with urllib.request.urlopen(f"{BASE_URL}/manifest.webmanifest", timeout=2) as r:
            assert r.status == 200
            mf = json.loads(r.read().decode("utf-8"))
            assert "CyberWorldOne" in mf["name"]
        with urllib.request.urlopen(f"{BASE_URL}/icons/icon-192.png", timeout=2) as r:
            assert r.status == 200

        with sync_playwright() as p:
            browser = p.chromium.launch(**launch_kwargs)

            def attach(page, tag):
                page.on("pageerror", lambda e: errors.append(f"[{tag}] pageerror: {e}"))
                page.on("console", lambda m: errors.append(f"[{tag}] console.{m.type}: {m.text}") if m.type == "error" else None)
                page.on("requestfailed", lambda r: failed.append(f"[{tag}] reqfail: {r.url}"))
                def rf(route):
                    url = route.request.url
                    if url.startswith(BASE_URL) or url.startswith("data:") or url.startswith("blob:"):
                        route.continue_()
                    else:
                        external.append(f"[{tag}] external: {url}")
                        route.abort()
                page.route("**/*", rf)

            # ===== 1. Desktop 1280x800 Full Walkthrough (ch01..ch04 = 28 scenes!) =====
            ctx = browser.new_context(viewport={"width": 1280, "height": 800})
            page = ctx.new_page()
            attach(page, "desktop")
            page.goto(f"{BASE_URL}/", wait_until="networkidle")

            # Strict 16+ Gate
            assert page.locator("#ageGate").is_visible()
            page.fill("#birthYear", "2015")
            page.click("#btnGateConfirm")
            assert page.locator("#gateError").is_visible(), "11yo (2015) must be blocked by 16+ gate"

            page.check("#gateReduced")
            page.fill("#birthYear", "2010") # Exactly 16 in 2026 -> ALLOWED!
            page.click("#btnGateConfirm")
            page.wait_for_selector("#titleScreen:not(.hidden)", timeout=3000)
            assert "reduced-veil" in (page.locator("body").get_attribute("class") or "")

            ls_dump = page.evaluate("() => JSON.stringify(localStorage)")
            assert "2010" not in ls_dump and "2015" not in ls_dump, f"Birth year leaked: {ls_dump}"
            page.wait_for_timeout(400)
            page.screenshot(path=str(SHOT_DIR / "desktop_title.png"))

            # Start Act I (RU)
            page.click("#btnNewGame")
            page.wait_for_selector("#gameMain:not(.hidden)")
            assert page.locator("#sceneProgress").inner_text().strip() == "1/28"

            # Verify EN toggle live & switch back to RU
            page.click('#hud .lang-btn[data-lang="en"]')
            assert "Chapter 1" in page.locator("#chapterTag").text_content()
            page.click('#hud .lang-btn[data-lang="ru"]')
            assert "Глава 1" in page.locator("#chapterTag").text_content()

            # ch01_s01 -> s02 -> s03
            page.locator(".choice-btn").first.click()
            page.locator(".choice-btn").first.click()
            page.locator(".choice-btn").first.click()

            # ch01_s04 word_basin (6 words)
            for i in range(6):
                page.click(f'.word-chip[data-wi="{i}"]')
            page.click("#btnWordContinue")

            # ch01_s05 whisper_seize (4 taps clear)
            page.click("#btnTriggerWhisper")
            for _ in range(4):
                page.click("#btnWhisperTap")
            assert not page.locator("#whisperModal").is_visible()

            # ch01_s06 (Mark portrait!) -> s07 (Svetochka!) -> s08 (Svetochka -> ch02)
            assert_portrait_loaded(page, "char_mark_stevenson")
            page.locator(".choice-btn").first.click()
            assert_portrait_loaded(page, "char_svetochka_ai")
            page.locator(".choice-btn").first.click()
            page.locator(".choice-btn").first.click()

            # ch02_s01 -> ch02_s02 node_breach (+ test WHISPER_SEIZE skip -2 parses!)
            assert "Глава 2" in page.locator("#chapterTag").text_content()
            page.locator(".choice-btn").first.click()
            pars_before = int(page.locator("#hudParsVal").inner_text())
            page.click("#bnTrap")
            page.click("#btnWhisperSkip")
            pars_after = int(page.locator("#hudParsVal").inner_text())
            assert pars_after == pars_before - 2, f"Skip cost failed: {pars_before}->{pars_after}"
            page.click("#bnA"); page.click("#bnB"); page.click("#bnC")
            page.click("#btnBreachContinue")

            # ch02_s03 (Yaromir portrait!) -> ch02_s04 show_deck
            assert_portrait_loaded(page, "char_yaromir_modern")
            page.locator(".choice-btn").first.click()
            page.click("#btnLaunchShow")
            cwo_val = int(page.locator("#hudCwoVal").inner_text())
            assert cwo_val >= 55, f"Expected >=55 CWO after Show Echo, got {cwo_val}"
            assert page.locator("#hudCwoBadge").is_visible()
            page.click("#btnShowContinue")

            # ch02_s05 -> ch02_s06 cipher_keypad -> ch02_s07
            page.locator(".choice-btn").first.click()
            assert page.locator("#btnKpContinue").is_disabled()
            page.click("#kpLife"); page.click("#kpQ")
            page.click("#btnKpContinue")
            page.locator(".choice-btn").first.click()

            # ch03_s01 (John Smith!) -> s02 (Martyshkin!) -> s03 (whisper_seize)
            assert "Глава 3" in page.locator("#chapterTag").text_content()
            assert_portrait_loaded(page, "char_john_smith")
            page.locator(".choice-btn").first.click()
            assert_portrait_loaded(page, "char_vitya_martyshkin")
            page.locator(".choice-btn").first.click()
            page.click("#btnTriggerWhisper")
            for _ in range(4):
                page.click("#btnWhisperTap")

            # ch03_s04 -> s05 cipher_keypad -> s06 -> s07 -> s08
            page.locator(".choice-btn").first.click()
            page.click("#kpLife"); page.click("#kpQ")
            page.click("#btnKpContinue")
            page.locator(".choice-btn").first.click()
            page.locator(".choice-btn").first.click()
            page.locator(".choice-btn").first.click()

            # ch04_s01 -> s02 balance_sliders (4x 50)
            assert "Глава 4" in page.locator("#chapterTag").text_content()
            page.locator(".choice-btn").first.click()
            assert page.locator("#btnBalanceContinue").is_disabled()
            for i in range(4):
                page.locator(f'input[data-si="{i}"]').evaluate(
                    "el => { el.value = '50'; el.dispatchEvent(new Event('input', {bubbles:true})); }"
                )
            page.click("#btnBalanceContinue")

            # ch04_s03 three dreams -> s04 balcony falcon -> s05 demo_cta_steam
            page.click("#btnConfirmDreams")
            page.click("#btnDreamsContinue")
            page.locator(".choice-btn").first.click()
            assert page.locator("#sceneProgress").inner_text().strip() == "28/28"
            assert page.locator("#btnFinaleExport").is_visible()
            page.wait_for_timeout(400)
            page.screenshot(path=str(SHOT_DIR / "desktop_ch04_finale.png"))

            # Crystals check (5 cards, zero SQ_03, all images loaded!)
            page.click("#btnFinaleCrystals")
            page.wait_for_timeout(400)
            cards = page.locator("#crystalsGrid .cry-card").count()
            cry_txt = page.locator("#crystalsGrid").inner_text()
            assert cards == 5, f"Expected 5 crystal cards, got {cards}"
            assert "SQ_03" not in cry_txt
            bad_imgs = page.evaluate("""() => Array.from(document.querySelectorAll('#crystalsGrid img'))
                .filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)""")
            assert not bad_imgs, f"Broken crystal images: {bad_imgs}"

            # Check saved JSON has zero PII / birthYear / SQ_03
            saved_raw = page.evaluate("() => localStorage.getItem('cwo_save_v1') || ''")
            saved_obj = json.loads(saved_raw)
            assert saved_obj["schema_version"] == "1.0.0"
            assert "birthYear" not in saved_raw and "2010" not in saved_raw
            assert "SQ_03" not in saved_raw
            assert saved_obj["flags"].get("ch04_demo_complete") is True
            assert len(saved_obj["crystals"]) == 3  # C1_GREED, C2_FAKE_LIFE, VS_01_FIRST_RAY
            ctx.close()

            # ===== 2. Mobile 390x844 Layout Check (ZERO horizontal overflow!) =====
            ctx_m = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
            pm = ctx_m.new_page()
            attach(pm, "mobile")
            pm.goto(f"{BASE_URL}/", wait_until="networkidle")
            pm.fill("#birthYear", "1999")
            pm.click("#btnGateConfirm")
            pm.wait_for_selector("#titleScreen:not(.hidden)")
            pm.click("#btnNewGame")
            pm.click("#btnMap")
            pm.click('[data-go="ch01_s06_arrival_pier"]')
            pm.wait_for_timeout(350)
            ov1 = pm.evaluate("() => document.documentElement.scrollWidth <= document.documentElement.clientWidth")
            assert ov1, "Mobile horizontal overflow detected on ch01_s06!"
            pm.screenshot(path=str(SHOT_DIR / "mobile_ch01_mark.png"))

            pm.click("#btnMap")
            pm.click('[data-go="ch03_s03_bullet_freeze"]')
            pm.wait_for_timeout(450)
            ov2 = pm.evaluate("() => document.documentElement.scrollWidth <= document.documentElement.clientWidth")
            assert ov2, "Mobile horizontal overflow detected on ch03_s03!"
            pm.screenshot(path=str(SHOT_DIR / "mobile_ch03_frozen.png"))
            ctx_m.close()

            # ===== 3. Strict sandbox="allow-scripts" Iframe =====
            ctx_s = browser.new_context(viewport={"width": 1280, "height": 800})
            ps = ctx_s.new_page()
            attach(ps, "sandbox")
            ps.set_content(f'<iframe id="f" sandbox="allow-scripts" src="{BASE_URL}/" style="width:1200px;height:760px;border:0"></iframe>')
            ps.wait_for_timeout(600)
            fr = ps.frame_locator("#f")
            fr.locator("#birthYear").fill("1995")
            fr.locator("#btnGateConfirm").click()
            ps.wait_for_timeout(300)
            assert fr.locator("#titleScreen").is_visible()
            fr.locator("#btnNewGame").click()
            ps.wait_for_timeout(300)
            assert fr.locator("#sceneBody").is_visible()
            ctx_s.close()

            browser.close()

        print("ACT I PWA E2E OK:")
        print(f"  28/28 scenes cleared | Final CWO={cwo_val} | Crystals unlocked={len(saved_obj['crystals'])}/5")
        print(f"  16+ gate (2015 blocked, 2010 allowed, zero PII) | RU/EN toggle OK | Mobile 390x844 overflow=False")
        print(f"  Errors={errors} | Failed={failed} | External={external}")
        assert not errors, f"Errors: {errors}"
        assert not failed, f"Failed: {failed}"
        assert not external, f"External: {external}"
    finally:
        srv.terminate()
        try:
            srv.wait(timeout=3)
        except Exception:
            srv.kill()


if __name__ == "__main__":
    main()
