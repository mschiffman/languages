const pathParts = window.location.pathname.split("/").filter(Boolean);
const enunIndex = pathParts.indexOf("enunciation");

const rootParts = enunIndex >= 2 ? pathParts.slice(0, enunIndex - 1) : [];
const rootPrefix = `/${rootParts.join("/")}${rootParts.length ? "/" : ""}`;
const enunPrefix =
  enunIndex >= 0 ? `/${pathParts.slice(0, enunIndex + 1).join("/")}/` : "/";

const homePath = `${rootPrefix}index.html`;

document.getElementById("navbar").innerHTML = `
  <div class="left-sidebar" id="leftSidebar">
    <div class="sidebar-header">
      <h3><i class="bi bi-soundwave"></i> English Pronunciation</h3>
      <button class="close-sidebar-btn" id="closeSidebarBtn" type="button" aria-label="Close navigation">
        <i class="bi bi-x-lg"></i>
      </button>
    </div>

    <div class="sidebar-section">
      <a href="${homePath}" class="sidebar-link active">
        <i class="bi bi-house-door"></i> Home
      </a>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-title">English Sounds</div>
      <div class="sidebar-dropdown close">
        <button
          class="sidebar-dropdown-toggle"
          type="button"
          aria-expanded="true"
          aria-controls="monophthongs"
        >
          <span class="toggle-label">
            <i class="bi bi-calendar3"></i>
            Monophthongs
          </span>
          <i class="bi bi-chevron-right toggle-icon"></i>
        </button>
        <div id="monophthongs" class="sidebar-submenu">
          <a href="${enunPrefix}e/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /e/ best
          </a>
          <a href="${enunPrefix}ae/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /æ/ dam
          </a>
          <a href="${enunPrefix}i/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɪ/ bit
          </a>
          <a href="${enunPrefix}ii/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /iː/ beat
          </a>
          <a href="${enunPrefix}u/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ʌ/ cup
          </a>
          <a href="${enunPrefix}aa/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɑː/ father
          </a>
          <a href="${enunPrefix}o/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɒ/ hot
          </a>
          <a href="${enunPrefix}aw/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɔː/ caught
          </a>
          <a href="${enunPrefix}uh/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ʊ/ book
          </a>
          <a href="${enunPrefix}uu/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /uː/ boot
          </a>
          <a href="${enunPrefix}er/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɜː/ err
          </a>
          <a href="${enunPrefix}schwa/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ə/ about
          </a>
        </div>
      </div>
      <div class="sidebar-dropdown close">
        <button
          class="sidebar-dropdown-toggle"
          type="button"
          aria-expanded="true"
          aria-controls="diphthongs"
        >
          <span class="toggle-label">
            <i class="bi bi-calendar3"></i>
            Diphthongs
          </span>
          <i class="bi bi-chevron-right toggle-icon"></i>
        </button>
        <div id="diphthongs" class="sidebar-submenu">
          <a href="${enunPrefix}ei/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /eɪ/ bay
          </a>
          <a href="${enunPrefix}ai/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /aɪ/ buy
          </a>
          <a href="${enunPrefix}oi/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɔɪ/ oil
          </a>
          <a href="${enunPrefix}ou/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /oʊ/ go
          </a>
          <a href="${enunPrefix}au/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /aʊ/ mouth
          </a>
          <a href="${enunPrefix}ea/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /eə/ hair
          </a>
          <a href="${enunPrefix}ia/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ɪə/ ear
          </a>
          <a href="${enunPrefix}ua/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ʊə/ poor
          </a>
        </div>
      </div>
      <div class="sidebar-dropdown close">
        <button
          class="sidebar-dropdown-toggle"
          type="button"
          aria-expanded="true"
          aria-controls="consonants"
        >
          <span class="toggle-label">
            <i class="bi bi-calendar3"></i>
            Consonants
          </span>
          <i class="bi bi-chevron-right toggle-icon"></i>
        </button>
        <div id="consonants" class="sidebar-submenu">
          <a href="${enunPrefix}r/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /r/ red
          </a>
          <a href="${enunPrefix}th/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /θ/ think
          </a>
          <a href="${enunPrefix}dh/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> /ð/ this
          </a>
        </div>
      </div>
      <div class="sidebar-dropdown close">
        <button
          class="sidebar-dropdown-toggle"
          type="button"
          aria-expanded="true"
          aria-controls="word-endings"
        >
          <span class="toggle-label">
            <i class="bi bi-calendar3"></i>
            Word Endings
          </span>
          <i class="bi bi-chevron-right toggle-icon"></i>
        </button>
        <div id="word-endings" class="sidebar-submenu">
          <a href="${enunPrefix}end-y/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> -y happy
          </a>
          <a href="${enunPrefix}end-ry/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> -ry hungry
          </a>
          <a href="${enunPrefix}end-ly/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> -ly quickly
          </a>
          <a href="${enunPrefix}end-ing/index.html" class="sidebar-link">
            <i class="bi bi-headphones"></i> -ing morning
          </a>
        </div>
      </div>
    </div>
  </div>
`;
