// Select elements
const filterButtons = document.querySelectorAll(".thread-filters button");
const threads = Array.from(document.querySelectorAll(".thread-item"));
const expandBtn = document.querySelector(".expand-btn");
const threadList = document.querySelector(".thread-list");
const backToTopBtn = document.getElementById("backToTopBtn");

let expanded = false;

// Convert relative time text (e.g., "2 hours ago") to minutes
function parseTimeAgo(text) {
  const num = parseInt(text.match(/\d+/));
  if (isNaN(num)) return 999999;

  if (text.includes("min")) return num;
  if (text.includes("hour")) return num * 60;
  if (text.includes("day")) return num * 1440;
  if (text.includes("week")) return num * 10080;

  return 999999; // fallback
}

// Sort threads by most recent
function sortThreads() {
  threads.sort((a, b) => {
    const timeA = parseTimeAgo(a.querySelector(".post-time").textContent);
    const timeB = parseTimeAgo(b.querySelector(".post-time").textContent);
    return timeA - timeB; // smaller = newer
  });

  threads.forEach(t => threadList.appendChild(t)); // re-render in sorted order
}

// Show threads based on category filter
function showThreads(category) {
  let visibleCount = 0;

  threads.forEach(thread => {
    const matches = category === "All" || thread.dataset.category === category;

    if (matches) {
      visibleCount++;
      if (!expanded && visibleCount > 3) {
        thread.classList.add("hidden");
      } else {
        thread.classList.remove("hidden");
      }
    } else {
      thread.classList.add("hidden");
    }
  });
}

// Handle filter button clicks
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    expanded = false;
    expandBtn.textContent = "Expand for more";
    showThreads(btn.textContent);
  });
});

// Handle expand/collapse button
expandBtn.addEventListener("click", () => {
  expanded = !expanded;
  expandBtn.textContent = expanded ? "Collapse" : "Expand for more";
  const activeFilter = document.querySelector(".thread-filters button.active").textContent;
  showThreads(activeFilter);
});

// Back to top button
window.onscroll = function () {
  backToTopBtn.style.display = (document.documentElement.scrollTop > 100) ? "block" : "none";
};

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Initialize threads
sortThreads();
showThreads("All");

// Make thread items clickable (no HTML changes).
// Place this at the end of peerSupport.js AFTER the rest of the initialization code
document.addEventListener('DOMContentLoaded', () => {
  const threadItems = Array.from(document.querySelectorAll('.thread-item'));
  if (!threadItems.length) return;

  // base page for thread detail (adjust as needed)
  const baseThreadView = 'threadView.html';

  threadItems.forEach(item => {
    // keyboard accessibility + semantic role
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'link');

    // compute a URL (example: threadView.html?t=slug); change if you use ids
    const title = (item.querySelector('h3')?.textContent || '').trim();
    const slug = encodeURIComponent(title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''));
    const url = `${baseThreadView}?t=${slug}`;

    // prevent interfering with other controls inside the card:
    function isInnerControl(target) {
      return !!target.closest('a, button, input, textarea, label');
    }

    // click / tap
    item.addEventListener('click', (e) => {
      if (isInnerControl(e.target)) return;
      window.location.href = url;
    });

    // keyboard: Enter or Space opens the thread
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (isInnerControl(e.target)) return;
        e.preventDefault();
        item.click();
      }
    });

    // ensure pointer cursor (in case other styles override)
    item.style.cursor = 'pointer';
  });
});
