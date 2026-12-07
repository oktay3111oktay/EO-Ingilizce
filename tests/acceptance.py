"""Isolated desktop and mobile route, permission, listening and worker cancellation tests.
No actual model download: a mock worker is used ONLY for UI-state tests."""
import os
from playwright.sync_api import sync_playwright, expect
BASE=os.environ.get("APP_URL","http://127.0.0.1:8765/")
ROUTES={"home":"Modes","legacy-vocab":"Previous vocabulary","coach":"Learning Coach","library":"Source Library","whatsapp":"WhatsApp import",
"vocab":"Vocabulary","engoo":"Engoo","grammar":"Grammar","reading":"Reading / Comprehension","writing":"Writing",
"listening":"Listening","speaking":"Speaking","pronunciation":"Pronunciation","live":"Live Conversation",
"business":"Business English","exam":"Exams","review":"Review","stats":"Progress","settings":"Settings","backup":"Backup"}
with sync_playwright() as p:
    browser=p.chromium.launch(args=["--no-sandbox"])
    for width,height in [(390,844),(1440,900)]:
        ctx=browser.new_context(viewport={"width":width,"height":height})
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.add_init_script("""const OriginalWorker=window.Worker;
        window.Worker=class {
          constructor(url,opts){if(!String(url).includes('local-chat-worker.js'))return new OriginalWorker(url,opts);this.dead=false;this.timers=[];}
          postMessage(d){const t=setTimeout(()=>{if(!this.dead)this.onmessage?.({data:{id:d.id,type:d.type==='prepare'?'ready':'result',text:'Mock reply for UI test only.'}})},d.type==='prepare'?30:1000);this.timers.push(t);}
          terminate(){this.dead=true;this.timers.forEach(clearTimeout);}
        };""")
        def route(name):
            page.goto(BASE+"#"+name)
            expect(page.locator("main")).to_have_attribute("data-page",name)
            expect(page.locator("main")).to_have_attribute("aria-label",ROUTES[name])
            expect(page.locator(".player")).to_have_count(0)
            expect(page.locator("#pause, #stop, #repeat, #selection")).to_have_count(0)
            assert page.evaluate("parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom) < 80")
            if name == "home":
                expect(page.locator("main h1")).to_have_text("Modes")
                expect(page.locator(".mode-grid .mode-tile")).to_have_text(["Vocabulary","Engoo","Review","Progress","Live Conversation","Learning Coach"])
                expect(page.locator(".be-depts")).to_have_count(0)
                expect(page.locator(".mode-grid .premium-icon")).to_have_count(6)
                expect(page.locator(".mode-grid .mode-feature")).to_have_count(2)
                expect(page.locator('#nav a[href="#reading"], #nav a[href="#writing"], #nav a[href="#listening"], #nav a[href="#pronunciation"], #nav a[href="#business"], #nav a[href="#grammar"], #nav a[href="#speaking"], #nav a[href="#exam"]')).to_have_count(0)
                expect(page.locator('#nav a[href="#engoo"]')).to_have_count(1)
            elif name == "engoo":
                expect(page.locator(".engoo-panel a")).to_have_attribute("href","https://engoo.com/app/materials/en")
                expect(page.locator(".engoo-article")).to_have_count(26)
                expect(page.locator("#engooDepartment option")).to_have_count(23)
                expect(page.locator(".engoo-filters")).to_have_count(0)
                assert page.evaluate("document.querySelector('.engoo-article').getBoundingClientRect().bottom <= innerHeight"), "First Engoo article should be visible without scrolling"
                page.locator("#engooDepartment").select_option("audit")
                expect(page.locator(".engoo-article")).to_have_count(4)
                page.locator("#engooLevel").select_option("9")
                expect(page.locator(".engoo-article")).to_have_count(1)
                page.locator("#engooSearch").fill("nonexistent article")
                expect(page.locator(".engoo-article")).to_have_count(0)
                page.locator("#engooSearch").fill("")
                page.locator("#engooLevel").select_option("all")
                page.locator("#engooDepartment").select_option("all")
                expect(page.locator(".engoo-article")).to_have_count(26)
                expect(page.locator("main h1")).to_have_count(0)
                expect(page.locator("main .back-link")).to_be_visible()
            elif name == "vocab":
                expect(page.locator(".be-depts .be-dept")).to_have_count(22)
                expect(page.locator(".be-dept .premium-icon")).to_have_count(22)
                assert page.evaluate("""() => {const ids=[...document.querySelectorAll(\'.premium-icon [id]\')].map(x=>x.id);return new Set(ids).size===ids.length}""")
                expect(page.locator(".be-archive-link")).to_be_visible()
                expect(page.locator("main h1")).to_have_count(0)
                expect(page.locator("main .back-link")).to_be_visible()
            else:
                expect(page.locator("main h1")).to_have_count(0)
                expect(page.locator("main .back-link")).to_be_visible()
        def click(action):
            page.locator('[data-act="'+action+'"]').first.click()
        for name in ROUTES:
            route(name)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"),(width,name,"overflow")
        route("settings")
        expect(page.locator("#deviceDiagnostics")).to_contain_text("Device readiness")
        expect(page.locator("#remoteASR")).not_to_be_checked()
        expect(page.locator("#remoteTTS")).not_to_be_checked()
        click("diagnostic-storage")
        expect(page.locator("#deviceStorage")).not_to_be_empty()
        route("library")
        page.locator("#manual").fill("audit - denetim\nstock - stok")
        click("manual-import")
        page.locator('[data-act="approve"]').first.wait_for()
        click("approve")
        page.locator('[data-act="approve"]').first.wait_for()
        click("approve")
        route("legacy-vocab")
        expect(page.locator("#vlist > article")).to_have_count(1)
        expect(page.locator("#vocabPosition")).to_have_text("1 / 2")
        # Pager must occupy its own normal-flow row, never the global overlay menu.
        assert page.evaluate("""() => {
          const p=document.querySelector('.vocab-pager'), card=document.querySelector('.vocab-focus'), image=card.querySelector('.card-visual'), content=card.querySelector('.vocab-content');
          const r=p.getBoundingClientRect(),c=card.getBoundingClientRect(),i=image.getBoundingClientRect(),d=content.getBoundingClientRect();
          return getComputedStyle(p).position==='static' && r.height>0 && r.height<90 && r.top>=i.bottom-1 && r.bottom<=d.top+1 && r.left>=c.left && r.right<=c.right+1;
        }"""), "Vocabulary pager overlays the card"
        expect(page.locator("#nav")).not_to_have_class("open")
        expect(page.locator("#vocabOptions")).to_have_count(0)
        expect(page.locator("#vlist .vocab-definition").first).to_be_visible()
        expect(page.locator("#vlist").get_by_text("English definition", exact=True)).to_have_count(0)
        expect(page.locator("#vlist .vocab-head [data-act='say']")).to_have_count(1)
        expect(page.locator("#vlist .vocab-content [data-act='say']")).to_have_count(0)
        expect(page.locator("#vlist").get_by_text("Content audit", exact=True)).to_have_count(0)
        expect(page.locator("#vlist").get_by_text("Edit card", exact=True)).to_have_count(0)
        expect(page.locator('[aria-label="Previous card"]')).to_be_disabled()
        first=page.locator("#vlist h2").inner_text()
        page.locator('[aria-label="Next card"]').click()
        expect(page.locator("#vocabPosition")).to_have_text("2 / 2")
        assert page.locator("#vlist h2").inner_text()!=first
        expect(page.locator('[aria-label="Next card"]')).to_be_disabled()
        page.locator('[aria-label="Previous card"]').click()
        expect(page.locator("#vlist h2")).to_have_text(first)
        expect(page.locator("#vlist .translation")).not_to_have_attribute("open","")
        page.locator("#vlist .translation summary").first.click()
        expect(page.locator("#vlist .translation").first).to_have_attribute("open","")
        expect(page.locator("#vlist .translation").first).to_have_attribute("open","")
        expect(page.locator("#modeNotes")).to_have_count(0)
        expect(page.locator("#vsearch")).to_have_count(0)
        route("exam")
        page.locator("#examMode").select_option("listening-en")
        click("exam-start")
        expect(page.locator("#freeAnswer")).to_be_disabled()
        expect(page.locator("#questionResult")).to_contain_text("Listen before answering")
        route("live")
        expect(page.locator("#localChatPanel")).to_contain_text("Personal AI Tutor")
        expect(page.locator(".conversation-platform")).to_have_count(15)
        page.locator(".tutor-help summary").click()
        click("local-chat-prepare")
        expect(page.locator("#localChatStatus")).to_contain_text("Ready")
        page.locator("#localChatInput").fill("I enjoy English.")
        click("local-chat-send")
        expect(page.locator("#localChatStatus")).to_contain_text("Generating")
        click("local-chat-stop")
        expect(page.locator("#localChatStatus")).to_contain_text("stopped")
        expect(page.locator("#localChatInput")).to_have_value("I enjoy English.")
        click("local-chat-send")
        expect(page.locator("#localChatLog")).to_contain_text("Mock reply for UI test only.")
        click("local-chat-reset")
        expect(page.locator("#localChatLog")).to_be_empty()
        route("home")
        page.locator('.mode-tile[href="#vocab"]').click()
        expect(page.locator(".be-dept-count").first).to_have_text("0 / 200 known · 30 ready")
        page.locator('.be-dept[href="#department/audit"]').click()
        expect(page.locator(".be-word-head h2")).to_have_text("audit")
        expect(page.locator(".be-examples li")).to_have_count(3)
        expect(page.locator(".be-word-head [data-act='say']")).to_have_count(1)
        expect(page.locator(".player")).to_have_count(0)
        expect(page.locator(".be-progress")).to_contain_text("0 / 200 known")
        expect(page.locator(".be-extra")).to_be_disabled()
        click("be-rating")
        expect(page.locator(".be-word-head h2")).to_have_text("finding")
        page.reload()
        expect(page.locator(".be-word-head h2")).to_have_text("finding")
        page.goto(BASE+"#archive")
        expect(page.locator(".be-archive-word")).to_contain_text("audit")
        click("be-restore")
        expect(page.locator(".be-archive-word")).to_have_count(0)
        page.goto(BASE+"#department/audit")
        page.locator('[data-act="be-page"][data-val="-1"]').click()
        expect(page.locator(".be-word-head h2")).to_have_text("audit")
        assert not errors,errors
        print("PASS",width,"all 18 non-photo routes, permissions, listening gate, simulated worker cancellation")
        ctx.close()
    browser.close()
