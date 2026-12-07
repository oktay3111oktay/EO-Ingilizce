"""Isolated mobile regression, using typed responses; no microphone or private user records."""
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("APP_URL", "http://127.0.0.1:8765/")
with sync_playwright() as p, TemporaryDirectory() as tmp:
    b = p.chromium.launch(args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width":390,"height":844}, is_mobile=True,
                        has_touch=True, accept_downloads=True)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("dialog", lambda d: d.accept())
    def route(name, selector):
        page.goto(BASE + "#" + name)
        page.locator(selector).first.wait_for(state="visible")
    def click(action, val=None):
        s = '[data-act="'+action+'"]'
        if val is not None:
            s += '[data-val="'+val+'"]'
        page.locator(s).first.click()
    route("home", ".mode-grid")
    expect(page.locator("h1")).to_have_text("Modes")
    route("coach", "#problem")
    page.locator("#problem").fill("Would have, could have ve should have")
    click("detect")
    expect(page.locator("#lessonChoice")).to_contain_text("Would")
    page.locator("#lessonChoice").select_option("modal")
    click("coach-prepare")
    page.locator("#coachQuiz").wait_for()
    page.locator('#coachQuiz [data-val="2"]').click()
    click("coach-reveal")
    click("coach-reinforce")
    expect(page.locator("#coachQuiz")).to_contain_text("Reinforcement question")
    click("coach-answer", "1")
    expect(page.locator("#coachQuiz")).to_contain_text("Correct!")
    route("grammar", ".grammar-topics")
    page.locator('[data-act="grammar-open"][data-val="lesson:academy-be"]').evaluate("(e)=>{e.closest('details').open=true}")
    click("grammar-open", "lesson:academy-be")
    click("grammar-start")
    page.locator("#grammarAnswer").fill("invalid answer")
    click("grammar-check")
    expect(page.locator("#grammarTask")).to_contain_text("Try again")
    click("grammar-reveal")
    expect(page.locator("#grammarTask")).to_contain_text("Reference answer shown")
    route("live", "#tutorLesson")
    page.locator("#tutorLesson").select_option("academy-can")
    click("tutor-start")
    page.locator("#tutorAnswer").wait_for()
    page.locator("#tutorAnswer").fill("I can to swim.")
    click("tutor-confirm")
    expect(page.locator("#tutorFeedback")).to_contain_text("can swim")
    page.locator("#tutorPracticeAnswer").fill("speak")
    click("tutor-practice")
    expect(page.locator("#tutorPracticeFeedback")).to_contain_text("Correct!")
    click("tutor-next")
    expect(page.locator("#tutorAnswer")).to_have_value("")
    route("library", "#manual")
    page.locator("#manual").fill("audit - denetim")
    click("manual-import")
    page.locator('[data-act="approve"]').first.wait_for()
    click("approve")
    route("stats", ".progress-periods")
    expect(page.locator(".mistake-memory")).to_contain_text("Personal mistake memory")
    route("business", ".card")
    expect(page.locator("main")).to_contain_text("Risk management: mitigation")
    route("exam", "#examMode")
    page.locator("#examMode").select_option("adaptive")
    click("exam-start")
    expect(page.locator("#questionArea")).to_contain_text("Challenge 1/3")
    route("listening", "#scenarioLevel")
    assert page.locator(".scenario-cards > article").count() <= 8
    page.locator("#scenarioLevel").select_option("B2")
    page.locator("#scenarioQuery").fill("internal audit")
    click("scenario-filter")
    expect(page.locator(".scenario-cards")).to_contain_text("Internal audit")
    click("scenario-clear")
    click("scenario-page", "1")
    expect(page.locator(".scenario-pagination")).to_contain_text("Page 2")
    route("speaking", "#scenarioLevel")
    assert page.locator(".scenario-cards > article").count() <= 8
    route("backup", "#restoreFile")
    with page.expect_download() as d:
        click("backup-export")
    filename = str(Path(tmp)/"fixture-backup.zip")
    d.value.save_as(filename)
    assert Path(filename).stat().st_size > 0
    page.locator("#restoreFile").set_input_files(filename)
    click("backup-restore")
    expect(page.locator("#notice")).to_contain_text("Yedek geri yüklendi")
    route("coach", "#problem")
    expect(page.locator("main")).to_contain_text("My programs (1)")
    for name, selector in [("home",".mode-grid"),("coach","#problem"),("grammar",".grammar-topics"),("live","#tutorLesson"),("pronunciation","#target")]:
        route(name, selector)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), name+" horizontal overflow"
    route("home", ".mode-grid")
    page.evaluate("navigator.serviceWorker.ready")
    page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=30000)
    ctx.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    page.locator(".mode-grid").wait_for()
    assert not errors, errors
    print("PASS: mobile navigation, grammar, coach reinforcement, typed tutor, import, backup restore, offline shell; no real microphone tested.")
    b.close()
