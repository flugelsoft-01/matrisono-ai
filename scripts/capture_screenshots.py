import os
import subprocess
import time
from playwright.sync_api import sync_playwright

APP_DIR = "/Users/kalyan/Downloads/2027/NESFIC2026/D-24-Obstetric-Ultrasound-Screening/app"
OUT_DIR = "/Users/kalyan/Downloads/2027/NESFIC2026/D-24-Obstetric-Ultrasound-Screening/proposal/screenshots"
os.makedirs(OUT_DIR, exist_ok=True)

proc = subprocess.Popen(
    ["npm", "run", "preview", "--", "--port", "4173", "--host", "127.0.0.1"],
    cwd=APP_DIR,
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
)

try:
    time.sleep(2.5)
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            headless=True,
        )
        page = browser.new_page(viewport={"width": 1360, "height": 900})
        page.goto("http://127.0.0.1:4173", wait_until="networkidle")
        time.sleep(0.6)

        # 1. Operator workspace with High-Risk Preset active
        page.get_by_role("button", name="High-Risk Preset", exact=True).click()
        time.sleep(0.4)
        page.screenshot(path=os.path.join(OUT_DIR, "01_operator_workspace.png"), full_page=False)

        # 2. Hub Specialist Tele-Review
        page.get_by_role("button", name="Hub Specialist", exact=True).click()
        time.sleep(0.4)
        page.screenshot(path=os.path.join(OUT_DIR, "02_specialist_queue.png"), full_page=False)

        # 3. Clinical Report Modal
        page.get_by_role("button", name="Preview Clinical Report", exact=True).click()
        time.sleep(0.4)
        page.screenshot(path=os.path.join(OUT_DIR, "03_clinical_report.png"), full_page=False)
        page.locator("button:has(svg.lucide-x)").click()
        time.sleep(0.3)

        # 4. NHM Pilot & Audit Dashboard
        page.get_by_role("button", name="NHM Pilot & Audit", exact=True).click()
        time.sleep(0.4)
        page.screenshot(path=os.path.join(OUT_DIR, "04_nhm_pilot_audit.png"), full_page=False)

        # 5. Tutorial Modal
        page.get_by_role("button", name="Tutorial", exact=True).click()
        time.sleep(0.4)
        page.screenshot(path=os.path.join(OUT_DIR, "05_tutorial_modal.png"), full_page=False)

        browser.close()
    print("Captured 5 screenshots successfully.")
finally:
    proc.terminate()
    proc.wait(timeout=5)
