document.getElementById("navbar").innerHTML = `
<div class="left-sidebar" id="leftSidebar">
  <div class="sidebar-header">
    <h3><i class="bi bi-soundwave"></i> English Pronunciation Practice</h3>
  </div>

  <div class="sidebar-section">
    <a href="/index.html" class="sidebar-link active">
      <i class="bi bi-house-door"></i> Home
    </a>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-title">Economist Audio</div>
    <div class="sidebar-dropdown close">
      <button
        class="sidebar-dropdown-toggle"
        type="button"
        aria-expanded="true"
        aria-controls="sidebar-E2027"
      >
        <span class="toggle-label">
          <i class="bi bi-calendar3"></i>
          2027
        </span>
        <i class="bi bi-chevron-right toggle-icon"></i>
      </button>
      <div id="sidebar-E2027" class="sidebar-submenu">
        <a href="/eng/pron/270101/index.html" class="sidebar-link">
          <i class="bi bi-calendar"></i> Economist 01/01/27
        </a>
      </div>
    </div>
    <div class="sidebar-dropdown close">
      <button
        class="sidebar-dropdown-toggle"
        type="button"
        aria-expanded="true"
        aria-controls="sidebar-E2026"
      >
        <span class="toggle-label">
          <i class="bi bi-calendar3"></i>
          2026
        </span>
        <i class="bi bi-chevron-right toggle-icon"></i>
      </button>
      <div id="sidebar-E2026" class="sidebar-submenu">
        <a href="/eng/pron/261228/index.html" class="sidebar-link">
          <i class="bi bi-calendar"></i> Economist 12/28/26
        </a>
      </div>
    </div>
    <div class="sidebar-dropdown close">
      <button
        class="sidebar-dropdown-toggle"
        type="button"
        aria-expanded="true"
        aria-controls="sidebar-E2025"
      >
        <span class="toggle-label">
          <i class="bi bi-calendar3"></i>
          2025
        </span>
        <i class="bi bi-chevron-right toggle-icon"></i>
      </button>
      <div id="sidebar-E2025" class="sidebar-submenu">
        <a href="/eng/pron/251218/index.html" class="sidebar-link">
          <i class="bi bi-calendar"></i> Economist 12/18/25
        </a>
      </div>
    </div>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-title">Other English Resources</div>
    <a href="/english.html" class="sidebar-link">
      <i class="bi bi-journal-text"></i> English Main
    </a>
    <a href="/eng/enunciation/e/index.html" class="sidebar-link">
      <i class="bi bi-megaphone"></i> English Enunciation
    </a>
  </div>
</div>
`;
