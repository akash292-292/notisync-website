(function () {
  // Mobile menu toggle
  const header = document.getElementById("siteHeader");
  const menuBtn = document.getElementById("menuToggle");
  if (header && menuBtn) {
    menuBtn.addEventListener("click", () => {
      header.classList.toggle("menu-open");
      const open = header.classList.contains("menu-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive phone preview tabs on index.html
  const demoPanel = document.getElementById("demoPanel");
  const demoTabs = Array.from(document.querySelectorAll(".demo-tab"));
  const demoToast = document.getElementById("demoToast");

  function setToast(msg) {
    if (!demoToast) return;
    demoToast.textContent = msg;
    setTimeout(() => {
      if (demoToast.textContent === msg) demoToast.textContent = "";
    }, 3200);
  }

  const demoViews = {
    digest: `
      <div class="app-card">
        <div class="app-card-head">
          <span>WhatsApp • Product Team (14 msgs)</span>
          <span class="tag">Work &amp; Team</span>
        </div>
        <p>Jordan and Sam discussed the v1.0.41 release schedule and asked whether you can confirm tonight's deployment slot.</p>
        <div class="card-actions">
          <button type="button" class="mini-btn mini-btn-primary" data-toast="Sent direct reply via Android RemoteInput without opening WhatsApp.">Quick Reply: "Confirmed for 9 PM"</button>
          <button type="button" class="mini-btn" data-toast="Snoozed reminder set for 2 hours.">Snooze 2h</button>
        </div>
      </div>
      <div class="app-card">
        <div class="app-card-head">
          <span>Gmail • Alex Morgan (ABC Corp)</span>
          <span class="tag tag-green">Auto-Resolved</span>
        </div>
        <p>Weekly standups canceled until Friday. Pending task automatically marked complete.</p>
        <div class="card-actions">
          <button type="button" class="mini-btn" data-toast="Muted digest noise for promotional apps.">Quiet Mute</button>
          <button type="button" class="mini-btn" data-toast="Deep-linked directly into Gmail thread.">Open Gmail Thread</button>
        </div>
      </div>
    `,
    radar: `
      <div class="app-card">
        <div class="app-card-head">
          <span>OTP Verification Code • 482910</span>
          <span class="tag tag-green">1-Tap Radar</span>
        </div>
        <p>Detected in Messages from your bank. Expires in 10 minutes.</p>
        <div class="card-actions">
          <button type="button" class="mini-btn mini-btn-primary" data-toast="Copied OTP 482910 to clipboard locally.">Copy 482910</button>
        </div>
      </div>
      <div class="app-card">
        <div class="app-card-head">
          <span>Credit Card Bill Due • ₹14,250</span>
          <span class="tag tag-amber">Due Dec 22</span>
        </div>
        <p>Surfaced automatically on Dashboard Smart Radar Strip alongside delivery tracking.</p>
        <div class="card-actions">
          <button type="button" class="mini-btn" data-toast="Added bill reminder via WorkManager.">Remind Tonight</button>
        </div>
      </div>
    `,
    assistant: `
      <div class="app-card">
        <div class="app-card-head">
          <span>Ask &amp; Act • Voice or Text Command</span>
          <span class="tag">Clarification</span>
        </div>
        <p><strong>You asked:</strong> "Send hi on WhatsApp to Maya"</p>
        <p style="margin-top:6px;"><strong>NotiSync AI:</strong> Found 2 matching contacts. Which full name did you mean?</p>
        <div class="card-actions">
          <button type="button" class="mini-btn mini-btn-primary" data-toast="Resolved Maya Chen -> Ready to send via WhatsApp.">Maya Chen</button>
          <button type="button" class="mini-btn" data-toast="Resolved Maya K -> Ready to send via WhatsApp.">Maya K</button>
          <button type="button" class="mini-btn" data-toast="Voice mic listening via RecognizerIntent.">🎙️ Voice Mic</button>
        </div>
      </div>
      <div class="app-card">
        <div class="app-card-head">
          <span>Supported Commands</span>
          <span class="tag tag-green">Offline</span>
        </div>
        <p>Schedule Calendar meetings, draft emails, reply in active chats, create tasks, uninstall apps, or delete local files.</p>
      </div>
    `,
    docs: `
      <div class="app-card">
        <div class="app-card-head">
          <span>Share Sheet -> Summarize PDF</span>
          <span class="tag tag-green">100% Local</span>
        </div>
        <p><strong>Apply_to_Y_Combinator.pdf</strong> (extracted offline via PDFBox Android — zero file uploads).</p>
        <p style="margin-top:6px;">Summary: Application draft sections for founders, product progress, tech stack, competitors, and equity breakdown ready for review.</p>
        <div class="card-actions">
          <button type="button" class="mini-btn mini-btn-primary" data-toast="Document summary copied offline.">Copy Summary</button>
          <button type="button" class="mini-btn" data-toast="Supports .pdf, .docx, and .txt files.">PDF / DOCX / TXT</button>
        </div>
      </div>
    `
  };

  function bindPanelButtons() {
    if (!demoPanel) return;
    demoPanel.querySelectorAll("[data-toast]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setToast(btn.getAttribute("data-toast"));
      });
    });
  }

  if (demoPanel && demoTabs.length) {
    const activateTab = (key) => {
      demoTabs.forEach((t) => t.classList.toggle("active", t.getAttribute("data-demo") === key));
      demoPanel.innerHTML = demoViews[key] || demoViews.digest;
      bindPanelButtons();
    };
    demoTabs.forEach((tab) => {
      tab.addEventListener("click", () => activateTab(tab.getAttribute("data-demo")));
    });
    activateTab("digest");
  }

  // Account Deletion email builder on delete-account.html
  const deleteForm = document.getElementById("deleteRequestForm");
  if (deleteForm) {
    deleteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (document.getElementById("accountEmail")?.value || "").trim();
      const reason = (document.getElementById("accountReason")?.value || "").trim();
      const subject = encodeURIComponent("NotiSync AI Account Deletion Request");
      const body = encodeURIComponent(
        `Hello NotiSync Team,\n\nPlease delete my synced account data for:\nEmail: ${email || "<enter Google email>"}\nNotes: ${reason || "Delete synced Supabase record."}\n\nThank you.`
      );
      window.location.href = `mailto:support@notisync.ai?subject=${subject}&body=${body}`;
    });
  }
})();
