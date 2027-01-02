/* GOOGLE PLAY LINKS
   When an app goes live, paste its Google Play link between the quotes and save.
   Empty quotes "" show a "Coming soon" button. A link turns it into a working "Google Play" button. */
window.STORE_LINKS = {
  "luma-lines": "https://play.google.com/store/apps/details?id=com.ddgames.glowwithflow",
  "glide-maze": "https://play.google.com/store/apps/details?id=com.doubledot.glidemaze",
  "trust-the-floor": "https://play.google.com/store/apps/details?id=com.doubledot.trustthefloor",
  "fill-or-spill": "https://play.google.com/store/apps/details?id=com.doubledot.fillorspill",
  "letter-pop": "https://play.google.com/store/apps/details?id=com.ddgames.letterpop",
  "lily-lagoon": "",
  "toot-toot-flush": "",
  "find-the-difference-game": "",
  "vidzippy": "https://play.google.com/store/apps/details?id=com.doubledot.vidzippy",
  "story-saver": "https://play.google.com/store/apps/details?id=com.doubledot.storysaver",
  "status-save-plus": "https://play.google.com/store/apps/details?id=com.statussaveplus.app",
  "pinitdown": "https://play.google.com/store/apps/details?id=com.doubledot.pinitdown",
  "alarm-fart": "https://play.google.com/store/apps/details?id=com.alarmfart.clock",
  "gangway": "",
  "kleen": "",
  "blaztrip": "",
  "who-use-my-wifi": "",
  "threads-hd": "",
  "video-download-no-watermark": ""
};

document.querySelectorAll("[data-store]").forEach(function (b) {
  var link = (window.STORE_LINKS[b.dataset.store] || "").trim(), live = link.indexOf("https://play.google.com/") === 0;
  b.classList.toggle("is-soon", !live);
  b.querySelector("span").textContent = live ? "Google Play" : "Coming soon";
  if (live) { b.href = link; b.target = "_blank"; b.rel = "noopener"; b.removeAttribute("aria-disabled"); b.removeAttribute("role"); }
  else { b.removeAttribute("href"); b.setAttribute("role", "link"); b.setAttribute("aria-disabled", "true"); }
  b.setAttribute("aria-label", b.dataset.name + (live ? " on Google Play" : ", coming soon to Google Play"));
});
