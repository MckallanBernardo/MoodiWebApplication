(function () {
  function $(sel) { return document.querySelector(sel); }

  function renderThreadById(id) {
    const thread = THREADS_MAP[id];
    const titleEl = $('#thread-title');
    const bodyEl = $('#thread-body');
    const metaEl = $('#thread-meta');
    const repliesList = $('#replies-list');

    if (!thread) {
      titleEl.textContent = "Thread not found";
      bodyEl.textContent = "Sorry — that thread couldn't be found. You can return to the community threads.";
      metaEl.innerHTML = `<a href="peerSupport.html" class="join-btn">Back to Threads</a>`;
      repliesList.innerHTML = '';
      return;
    }

    titleEl.textContent = thread.title;
    bodyEl.textContent = thread.body;
    metaEl.innerHTML = `<strong>Category:</strong> ${thread.category} &nbsp; • &nbsp; <strong>Posted:</strong> ${thread.postTime}`;

    // Render replies (matching count)
    repliesList.innerHTML = '';
    if (!thread.replies || thread.replies.length === 0) {
      repliesList.innerHTML = `<p style="color:#666; margin-bottom:0.6rem;">No replies yet. Be the first to reply (Moodi+ members only).</p>`;
    } else {
      thread.replies.forEach((rText, idx) => {
        const item = document.createElement('div');
        item.className = 'reply-item';

        const author = document.createElement('p');
        author.className = 'reply-author';
        // simple pseudo-author generation for variety
        author.textContent = `User${(idx % 6) + 1}`;

        const msg = document.createElement('p');
        msg.textContent = rText;

        const time = document.createElement('span');
        time.className = 'reply-time';
        // approximate times based on index (just for UI variety)
        const hoursAgo = (idx + 1) * 2;
        time.textContent = `• ${hoursAgo} hours ago`;

        item.appendChild(author);
        item.appendChild(msg);
        item.appendChild(time);
        repliesList.appendChild(item);
      });
    }
  }

  // Parse query param t
  const params = new URLSearchParams(window.location.search);
  const t = params.get('t');
  const id = t ? decodeURIComponent(t) : null;

  document.addEventListener('DOMContentLoaded', () => {
    renderThreadById(id);

    // Back to top behaviour
    const backToTopBtn = document.getElementById('backToTopBtn');
    window.onscroll = () => {
      if (backToTopBtn) backToTopBtn.style.display = (document.documentElement.scrollTop > 100) ? 'block' : 'none';
    };
    if (backToTopBtn) backToTopBtn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
  });
})();

// Handle posting a reply (locally in UI only)
document.addEventListener("DOMContentLoaded", () => {
  const replyBtn = document.querySelector(".submit-reply-btn");
  const replyInput = document.getElementById("replyInput");
  const repliesList = document.getElementById("replies-list");

  replyBtn.addEventListener("click", () => {
    const text = replyInput.value.trim();
    if (text === "") return;

    // Create reply item
    const wrapper = document.createElement("div");
    wrapper.className = "reply-item";

    const author = document.createElement("p");
    author.className = "reply-author";
    author.textContent = "You";

    const msg = document.createElement("p");
    msg.textContent = text;

    const time = document.createElement("span");
    time.className = "reply-time";
    time.textContent = "• just now";

    wrapper.appendChild(author);
    wrapper.appendChild(msg);
    wrapper.appendChild(time);

    repliesList.appendChild(wrapper);

    // Clear the textarea
    replyInput.value = "";

    // Optional popup (same Moodi style)
    showReplyPopup();
  });
});

// Small Moodi popup for reply posted confirmation
function showReplyPopup() {
  let popup = document.getElementById("replyPopup");

  if (!popup) {
    popup = document.createElement("div");
    popup.id = "replyPopup";
    popup.textContent = "Reply posted!";

    popup.style.position = "fixed";

    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";

    popup.style.background = "#1F6F78";
    popup.style.color = "white";
    popup.style.padding = "1rem 1.6rem";
    popup.style.borderRadius = "1rem";
    popup.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
    popup.style.fontWeight = "600";
    popup.style.fontSize = "1.1rem";
    popup.style.zIndex = "999";
    popup.style.opacity = "0";
    popup.style.transition = "opacity 0.3s ease";
    document.body.appendChild(popup);
  }

  // Show animation
  popup.style.opacity = "1";

  // Hide again
  setTimeout(() => {
    popup.style.opacity = "0";
  }, 1500);
}


