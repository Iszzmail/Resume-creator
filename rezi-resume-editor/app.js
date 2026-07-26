// app.js

/**
 * 1. RESUME DATA MODEL
 */
const DEFAULT_RESUME = {
  header: {
    name: 'Mohammed Ismail',
    title: 'Senior Integration Specialist',
    email: 'ismailmmohammed96@gmail.com',
    phone: '9840406451',
    linkedin: 'https://www.linkedin.com/in/izsmail/',
    portfolio: 'iszzmail.github.io/MyPortfolio-Website/'
  },
  summary: 'Senior Integration Specialist with 6+ years of experience architecting and troubleshooting complex API and SaaS integrations for enterprise clients. Specialized in AI-powered workflow automation, building and troubleshooting MCP (Model Context Protocol) connectors between ZoomInfo and Claude, ChatGPT, and Microsoft Copilot to power next-generation enrichment workflows. Deep expertise across leading CRM platforms including Salesforce, HubSpot, Dynamics 365, Marketo, Outreach, and Bullhorn, with a strong track record in REST API troubleshooting, OAuth 2.0/PKCE authentication, and webhook configuration.',
  skills: [
    { category: 'Core Expertise', items: 'REST API · Webhooks · OAuth 2.0 · PKCE · SSO · PKI · JSON · Salesforce · HubSpot · Dynamics 365 · Marketo · Salesloft' },
    { category: 'Automation & AI', items: 'Zapier · N8N · Clay · MuleSoft MCP Configuration & Troubleshooting · Claude ChatGPT · Microsoft Copilot · AI Agents' },
    { category: 'Cloud, Data & Tools', items: 'AWS · GCP · Snowflake · Datadog · Amplitude · Postman · Jira · Confluence · GitHub' },
    { category: 'Languages', items: 'Python · JavaScript · SQL · SOQL · HTML' }
  ],
  education: [
    { degree: 'Masters in Information Technology', institution: 'The New College', location: 'Chennai', year: '2019' }
  ],
  experience: [
    {
      title: 'Senior Integration Specialist',
      company: 'ZoomInfo',
      location: 'Chennai',
      startDate: 'May 2022',
      endDate: 'Present',
      bullets: [
        'Architected end-to-end REST API, webhook, and OAuth 2.0/PKCE integrations for 500+ enterprise clients across Salesforce, HubSpot, Dynamics 365, Marketo, Outreach, and Bullhorn.',
        'Built and maintain MCP (Model Context Protocol) connectors linking ZoomInfo to Claude, ChatGPT, and Microsoft Copilot, enabling AI-driven enrichment workflows on top of CRM data.',
        'Built custom automation workflows using Zapier and n8n to automate lead lifecycle management across Salesforce and HubSpot, reducing manual handoff steps for client onboarding.',
        'Primary escalation point for complex authentication failures (OAuth, PKCE, SSO), consistently resolving escalations within SLA.Documented recurring API failure patterns into Confluence runbooks adopted across 3-5 teams including Account Management and Customer Success, reducing escalations and cutting resolution time on common issues.'
      ]
    },
    {
      title: 'Product Specialist',
      company: 'Bolt',
      location: 'Bangalore',
      startDate: 'September 2021',
      endDate: 'April 2022',
      bullets: [
        'Primary technical point of contact for API/SDK issues across 500+ pilot-phase enterprise clients during onboarding.',
        'Wrote API and SDK documentation for pilot clients; documentation cited as a contributing factor in a reported 25% increase in pilot-to-paid conversion.',
        'Identified and resolved 50+ critical SDK bugs through structured Jira reporting with engineering, improving stability for 500+ users.'
      ]
    },
    {
      title: 'Senior Associate',
      company: 'Wipro',
      location: 'Chennai',
      startDate: 'June 2019',
      endDate: 'August 2021',
      bullets: [
        'Maintained an 85% SLA adherence rate by managing 20-25 daily client cases and configuring Salesforce enterprise applications for 200+ MasterCard users.',
        'Resolved complex Salesforce configuration and dispute-processing issues by troubleshooting case-level errors and applying structured root-cause analysis, ensuring accurate and timely case closures.'
      ]
    }
  ],
  projects: [
    {
      title: 'Salesforce Case List View Enhancer',
      company: 'ZoomInfo',
      link: 'github.com/Iszzmail/Salesforce-Colorizer-with-Auto-Refresh-First-response-timer',
      startDate: 'January 2026',
      endDate: 'February 2026',
      bullets: [
        'Built a Chrome extension with SLA color coding and live timers for the Salesforce Case list view, cutting manual triage time by 50% and speeding first-response time for support teams.'
      ]
    },
    {
      title: 'Smart Jira Triage Dashboard',
      company: 'ZoomInfo',
      link: 'github.com/Iszzmail/Smart-Jira-Triage-Dashboard/tree/main',
      startDate: 'February 2025',
      endDate: 'March 2025',
      bullets: [
        'Built an automated middleware dashboard that de-duplicates Jira exports and surfaces new comments in real time, using stateful Mark Read logic to eliminate duplicate follow-ups — saving 2+ hours per week.'
      ]
    }
  ]
};

/**
 * 2. APP STATE
 */
let state = {
  resume: JSON.parse(JSON.stringify(DEFAULT_RESUME)),
  coverLetter: '',
  activeSection: 'header',
  theme: 'dark',
  zoom: 100,
  isDirty: false
};

/**
 * 8. UTILITY FUNCTIONS
 */
const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

const saveToLocalStorage = () => {
  localStorage.setItem('rezi_resume_data', JSON.stringify(state.resume));
  localStorage.setItem('rezi_cover_letter', state.coverLetter || '');
};

const debouncedSave = debounce(saveToLocalStorage, 300);

const loadFromLocalStorage = () => {
  const data = localStorage.getItem('rezi_resume_data');
  if (data) {
    try {
      state.resume = JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse local storage data');
    }
  }
  const theme = localStorage.getItem('rezi_theme');
  if (theme) {
    state.theme = theme;
  }
  const cover = localStorage.getItem('rezi_cover_letter');
  if (cover) {
    state.coverLetter = cover;
  }
};

const escapeHtml = (str) => {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  let html = div.innerHTML;
  // Allow basic rich text bolding
  html = html.replace(/&lt;b&gt;/g, '<b>').replace(/&lt;\/b&gt;/g, '</b>');
  html = html.replace(/&lt;strong&gt;/g, '<strong>').replace(/&lt;\/strong&gt;/g, '</strong>');
  return html;
};

// Build a clickable link from a URL/handle. Returns { href, label }.
// href always has a scheme; label is the URL with the scheme/trailing slash trimmed for display.
const buildLink = (raw) => {
  const val = (raw || '').trim();
  if (!val) return null;
  const href = /^https?:\/\//i.test(val) ? val : `https://${val}`;
  const label = val.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  return { href: escapeHtml(href), label: escapeHtml(label) };
};

// Update State helper
const updateStateAndRender = (updateFn) => {
  updateFn();
  state.isDirty = true;
  renderPreview();
  debouncedSave();
};

/**
 * 8b. AI IMPORT PARSER
 * Parses the marked output produced by the Gemini Gem:
 *   ===SUMMARY===        ... text ...
 *   ===SKILLS===         Category: item · item
 *   ===EXPERIENCE:ZoomInfo===  - bullet
 *   ===COVER_LETTER===   ... (ignored for the resume) ...
 *   ===END===
 * Returns { summary, skills, zoomBullets, coverLetter, found:{...} }.
 * Tolerant of extra whitespace, markdown bold, and mixed bullet chars.
 */
const parseGemImport = (raw) => {
  const text = (raw || '').replace(/\r\n/g, '\n');

  // Grab the content between a marker and the next marker (or end of text).
  const grab = (markerRegex) => {
    const m = text.match(markerRegex);
    if (!m) return null;
    const start = m.index + m[0].length;
    // next marker line, or END, or end-of-string
    const rest = text.slice(start);
    // next marker line: === ... === (allow surrounding whitespace, any case)
    const nextMarker = rest.search(/\n\s*===\s*[A-Za-z_:][^\n]*===/);
    const chunk = nextMarker === -1 ? rest : rest.slice(0, nextMarker);
    return chunk.trim();
  };

  const stripMd = (s) => s.replace(/\*\*/g, '').replace(/<\/?b>/gi, '').trim();

  const found = {};

  // SUMMARY
  let summary = grab(/===\s*SUMMARY\s*===/i);
  if (summary) { summary = stripMd(summary.replace(/\n+/g, ' ')); found.summary = true; }

  // SKILLS -> array of { category, items }
  let skills = null;
  const skillsBlock = grab(/===\s*SKILLS\s*===/i);
  if (skillsBlock) {
    skills = skillsBlock
      .split('\n')
      .map(l => stripMd(l))
      .filter(Boolean)
      .map(line => {
        const idx = line.indexOf(':');
        if (idx === -1) return { category: '', items: line.trim() };
        return {
          category: line.slice(0, idx).trim(),
          items: line.slice(idx + 1).trim()
        };
      })
      .filter(s => s.category || s.items);
    if (skills.length) found.skills = true; else skills = null;
  }

  // ZoomInfo experience bullets -> array of strings
  let zoomBullets = null;
  const zoomBlock = grab(/===\s*EXPERIENCE\s*:\s*ZoomInfo\s*===/i);
  if (zoomBlock) {
    zoomBullets = zoomBlock
      .split('\n')
      .map(l => stripMd(l).replace(/^[-•*•]\s*/, '').trim())
      .filter(Boolean);
    if (zoomBullets.length) found.zoomBullets = true; else zoomBullets = null;
  }

  // Cover letter (informational only)
  const coverLetter = grab(/===\s*COVER_LETTER\s*===/i);
  if (coverLetter) found.coverLetter = true;

  return { summary, skills, zoomBullets, coverLetter, found };
};

/**
 * 3. INITIALIZATION (DOMContentLoaded)
 */
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();
  applyTheme();
  renderApp();
  setupEventListeners();
  renderEditor(state.activeSection);
  renderPreview();
});

const applyTheme = () => {
  if (state.theme === 'dark') {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  } else {
    document.documentElement.classList.add('light');
    document.documentElement.classList.remove('dark');
  }
  const themeToggleText = document.querySelector('#theme-toggle span:last-child');
  if (themeToggleText) {
    themeToggleText.textContent = state.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
};

/**
 * 4. renderApp() — Build the full UI
 */
const renderApp = () => {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const ICONS = {
    doc: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
    user: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    fileText: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
    zap: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    grad: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>',
    briefcase: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
    code: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    moon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',
    minus: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    download: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    trash: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
    arrowUp: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>',
    arrowDown: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    sparkles: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"></path></svg>',
    close: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
  };
  window.ICONS = ICONS; // expose for reuse

  appRoot.innerHTML = `
    <div id="sidebar" class="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-logo">
          ${ICONS.doc}
          <span>ResumeAI</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <div class="nav-item ${state.activeSection === 'header' ? 'active' : ''}" data-section="header">
          <span class="nav-icon">${ICONS.user}</span>
          <span class="nav-label">Header</span>
        </div>
        <div class="nav-item ${state.activeSection === 'summary' ? 'active' : ''}" data-section="summary">
          <span class="nav-icon">${ICONS.fileText}</span>
          <span class="nav-label">Summary</span>
        </div>
        <div class="nav-item ${state.activeSection === 'skills' ? 'active' : ''}" data-section="skills">
          <span class="nav-icon">${ICONS.zap}</span>
          <span class="nav-label">Skills</span>
        </div>
        <div class="nav-item ${state.activeSection === 'education' ? 'active' : ''}" data-section="education">
          <span class="nav-icon">${ICONS.grad}</span>
          <span class="nav-label">Education</span>
        </div>
        <div class="nav-item ${state.activeSection === 'experience' ? 'active' : ''}" data-section="experience">
          <span class="nav-icon">${ICONS.briefcase}</span>
          <span class="nav-label">Experience</span>
        </div>
        <div class="nav-item ${state.activeSection === 'projects' ? 'active' : ''}" data-section="projects">
          <span class="nav-icon">${ICONS.code}</span>
          <span class="nav-label">Projects</span>
        </div>
      </nav>
      <div class="sidebar-footer">
        <button id="theme-toggle" class="theme-toggle">
          <span class="theme-icon">${ICONS.moon}</span>
          <span>${state.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </div>
    <div id="main-content" class="main-content">
      <div id="toolbar" class="toolbar">
        <div class="toolbar-left">
          <span class="toolbar-breadcrumb">Resume Editor</span>
          <span class="toolbar-separator">›</span>
          <span id="section-title" class="toolbar-section-title">${state.activeSection.charAt(0).toUpperCase() + state.activeSection.slice(1)}</span>
        </div>
        <div class="toolbar-right">
          <div class="toolbar-actions">
            <div class="zoom-controls">
              <button id="toggle-bold" class="btn-icon" title="Bold Selected Text" style="font-weight: 700; font-family: serif; font-size: 15px;">B</button>
              <button id="toggle-block-letters" class="btn-icon" title="Uppercase Selected Text" style="font-weight: 600; font-size: 14px;">Aa</button>
            </div>
            <div class="zoom-controls">
              <button id="zoom-out" class="btn-icon" title="Zoom Out">${ICONS.minus}</button>
              <span id="zoom-level">${state.zoom}%</span>
              <button id="zoom-in" class="btn-icon" title="Zoom In">${ICONS.plus}</button>
            </div>
            <button id="import-btn" class="btn btn-import" title="Paste tailored text from your AI Gem">
              ${ICONS.sparkles}
              <span>Import from AI</span>
            </button>
            <button id="cover-letter-btn" class="btn btn-import" title="Download the imported cover letter as a PDF">
              ${ICONS.fileText}
              <span>Cover Letter</span>
            </button>
            <button id="download-btn" class="btn btn-primary">
              ${ICONS.download}
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
      <div class="content-area">
        <div id="editor-panel" class="editor-panel">
          <div id="editor-content"></div>
        </div>
        <div id="preview-panel" class="preview-panel">
          <div class="preview-container">
            <div id="resume-preview" class="resume-preview" style="transform: scale(${state.zoom / 100})">
              <!-- Resume preview rendered here -->
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
};

const setupEventListeners = () => {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const section = e.currentTarget.dataset.section;
      state.activeSection = section;
      
      document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
      e.currentTarget.classList.add('active');
      
      document.getElementById('section-title').textContent = section.charAt(0).toUpperCase() + section.slice(1);
      renderEditor(section);
    });
  });

  // Zoom
  document.getElementById('zoom-in').addEventListener('click', () => {
    if (state.zoom < 200) {
      state.zoom += 10;
      updateZoom();
    }
  });

  document.getElementById('zoom-out').addEventListener('click', () => {
    if (state.zoom > 50) {
      state.zoom -= 10;
      updateZoom();
    }
  });


  // Theme
  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('rezi_theme', state.theme);
    applyTheme();
  });

  // Block Letters (Uppercase Selected Text)
  const blockBtn = document.getElementById('toggle-block-letters');
  if (blockBtn) {
    blockBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const activeElement = document.activeElement;
      if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
        const start = activeElement.selectionStart;
        const end = activeElement.selectionEnd;
        if (start !== end) {
          const selectedText = activeElement.value.substring(start, end);
          const isUpper = selectedText === selectedText.toUpperCase();
          const newText = isUpper ? selectedText.toLowerCase() : selectedText.toUpperCase();
          activeElement.setRangeText(newText, start, end, 'select');
          activeElement.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    });
  }

  // Bold Selected Text
  const boldBtn = document.getElementById('toggle-bold');
  if (boldBtn) {
    boldBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const activeElement = document.activeElement;
      if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
        const start = activeElement.selectionStart;
        const end = activeElement.selectionEnd;
        if (start !== end) {
          const selectedText = activeElement.value.substring(start, end);
          
          // Basic toggle logic: if it already starts with <b> and ends with </b>, remove them
          if (selectedText.startsWith('<b>') && selectedText.endsWith('</b>')) {
            activeElement.setRangeText(selectedText.slice(3, -4), start, end, 'select');
          } else {
            activeElement.setRangeText(`<b>${selectedText}</b>`, start, end, 'select');
          }
          activeElement.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    });
  }

  // Download PDF
  document.getElementById('download-btn').addEventListener('click', () => {
    const previewContainer = document.getElementById('resume-preview');
    const element = previewContainer ? previewContainer.querySelector('.resume-page') : null;
    if (!element) return;

    // The preview uses transform:scale() for zoom and the page is absolutely
    // positioned with a fixed 297mm height + overflow:hidden. html2canvas can't
    // capture that reliably (it clones the node out of context → blank page).
    // Neutralize both just for the export, then restore everything afterward.
    const originalTransform = previewContainer.style.transform;
    const saved = {
      position: element.style.position,
      left: element.style.left,
      top: element.style.top,
      height: element.style.height,
      overflow: element.style.overflow,
      boxShadow: element.style.boxShadow
    };

    const restore = () => {
      previewContainer.style.transform = originalTransform;
      element.style.position = saved.position;
      element.style.left = saved.left;
      element.style.top = saved.top;
      element.style.height = saved.height;
      element.style.overflow = saved.overflow;
      element.style.boxShadow = saved.boxShadow;
    };

    previewContainer.style.transform = 'none';
    element.style.position = 'static';
    element.style.left = 'auto';
    element.style.top = 'auto';
    element.style.height = 'auto';      // let content define height (multi-page safe)
    element.style.overflow = 'visible'; // don't clip content during capture
    element.style.boxShadow = 'none';   // shadow bleeds into the rendered image

    // Add downloading state
    const btn = document.getElementById('download-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span>Generating...</span>';
    btn.disabled = true;

    const opt = {
      margin: [10, 0],
      filename: `Resume - ${state.resume.header.name}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: 'css', avoid: ['.resume-header', '.experience-entry', '.project-entry', '.skills-category', '.education-entry'] }
    };

    const done = () => {
      restore();
      btn.innerHTML = originalText;
      btn.disabled = false;
    };

    try {
      html2pdf().set(opt).from(element).save().then(done).catch((err) => {
        done();
        alert("PDF Error: " + (err.message || err));
      });
    } catch (err) {
        done();
        alert("Sync PDF Error: " + (err.message || err));
    }
  });

  // Import from AI (Gem output)
  const importBtn = document.getElementById('import-btn');
  if (importBtn) {
    importBtn.addEventListener('click', openImportModal);
  }

  // Cover letter PDF download
  const clBtn = document.getElementById('cover-letter-btn');
  if (clBtn) {
    updateCoverLetterBtnState();
    clBtn.addEventListener('click', () => downloadCoverLetterPdf(clBtn));
  }
};

// Enable/disable the toolbar cover-letter button based on whether one exists.
const updateCoverLetterBtnState = () => {
  const clBtn = document.getElementById('cover-letter-btn');
  if (!clBtn) return;
  const has = !!(state.coverLetter && state.coverLetter.trim());
  clBtn.disabled = !has;
  clBtn.title = has
    ? 'Download the imported cover letter as a PDF'
    : 'No cover letter yet — import one from your AI Gem first';
};

/**
 * 4b. AI IMPORT MODAL
 */
const findZoomInfoIndex = () => {
  return state.resume.experience.findIndex(
    e => (e.company || '').trim().toLowerCase() === 'zoominfo'
  );
};

const closeImportModal = () => {
  const overlay = document.getElementById('import-overlay');
  if (overlay) overlay.remove();
  document.removeEventListener('keydown', importEscHandler);
};

const importEscHandler = (e) => {
  if (e.key === 'Escape') closeImportModal();
};

const openImportModal = () => {
  closeImportModal(); // guard against duplicates

  const overlay = document.createElement('div');
  overlay.id = 'import-overlay';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3>${window.ICONS.sparkles} Import from AI</h3>
        <button class="btn-icon" id="import-close" title="Close">${window.ICONS.close}</button>
      </div>
      <div class="modal-body">
        <p class="modal-hint">Paste the full response from your Gemini Gem below. Only <b>Summary</b>, <b>Skills</b>, and your <b>ZoomInfo</b> experience will be updated — the cover letter and everything else are left untouched.</p>
        <textarea id="import-textarea" class="form-control" rows="10" placeholder="Paste the ===SUMMARY=== / ===SKILLS=== / ===EXPERIENCE:ZoomInfo=== block here..."></textarea>
        <div id="import-preview" class="import-preview"></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="import-cancel">Cancel</button>
        <button class="btn btn-secondary" id="import-parse">Preview Changes</button>
        <button class="btn btn-primary" id="import-apply" disabled>Apply to Resume</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.addEventListener('keydown', importEscHandler);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeImportModal();
  });
  document.getElementById('import-close').onclick = closeImportModal;
  document.getElementById('import-cancel').onclick = closeImportModal;

  const textarea = document.getElementById('import-textarea');
  const previewEl = document.getElementById('import-preview');
  const applyBtn = document.getElementById('import-apply');
  let lastParsed = null;

  const renderImportPreview = () => {
    const parsed = parseGemImport(textarea.value);
    lastParsed = parsed;
    const { summary, skills, zoomBullets, found } = parsed;

    const anything = found.summary || found.skills || found.zoomBullets;
    applyBtn.disabled = !anything;

    if (!textarea.value.trim()) {
      previewEl.innerHTML = '';
      return;
    }
    if (!anything) {
      previewEl.innerHTML = `<div class="import-warn">No recognizable sections found. Make sure the text contains the <code>===SUMMARY===</code>, <code>===SKILLS===</code>, or <code>===EXPERIENCE:ZoomInfo===</code> markers from your Gem.</div>`;
      return;
    }

    const zoomIdx = findZoomInfoIndex();
    let html = '<div class="import-preview-title">These changes will be applied:</div>';

    if (found.summary) {
      html += `<div class="import-block"><span class="import-badge ok">Summary</span><p>${escapeHtml(summary)}</p></div>`;
    }
    if (found.skills) {
      html += `<div class="import-block"><span class="import-badge ok">Skills (${skills.length} categories)</span><ul>` +
        skills.map(s => `<li><b>${escapeHtml(s.category)}:</b> ${escapeHtml(s.items)}</li>`).join('') +
        `</ul></div>`;
    }
    if (found.zoomBullets) {
      if (zoomIdx === -1) {
        html += `<div class="import-block"><span class="import-badge warn">ZoomInfo bullets</span><div class="import-warn">No experience entry with company "ZoomInfo" was found, so these bullets can't be applied. Rename an experience entry's Company to "ZoomInfo" first.</div></div>`;
      } else {
        html += `<div class="import-block"><span class="import-badge ok">ZoomInfo experience (${zoomBullets.length} bullets)</span><ul>` +
          zoomBullets.map(b => `<li>${escapeHtml(b)}</li>`).join('') +
          `</ul></div>`;
      }
    }
    if (found.coverLetter) {
      html += `<div class="import-block"><span class="import-badge ok">Cover Letter</span><p class="import-note">Saved on import. Download it as its own PDF from the <b>Cover Letter</b> button in the toolbar, or here after applying.</p></div>`;
    }
    previewEl.innerHTML = html;
  };

  document.getElementById('import-parse').onclick = renderImportPreview;
  textarea.addEventListener('input', () => {
    // live-preview but keep it cheap
    renderImportPreview();
  });

  applyBtn.onclick = () => {
    if (!lastParsed) return;
    const { summary, skills, zoomBullets, found } = lastParsed;
    const zoomIdx = findZoomInfoIndex();

    updateStateAndRender(() => {
      if (found.summary) state.resume.summary = summary;
      if (found.skills) state.resume.skills = skills;
      if (found.zoomBullets && zoomIdx !== -1) {
        state.resume.experience[zoomIdx].bullets = zoomBullets;
      }
      if (found.coverLetter) state.coverLetter = lastParsed.coverLetter;
    });

    closeImportModal();
    // Refresh the editor panel so the currently-open section reflects new data
    renderEditor(state.activeSection);
    updateCoverLetterBtnState();
  };

  textarea.focus();
};

/**
 * 4c. COVER LETTER PDF EXPORT
 * Renders the stored cover letter on a resume-matched A4 page and exports it
 * as its own PDF. Builds the page off-screen so it never disturbs the editor.
 */
const buildCoverLetterHtml = () => {
  const h = state.resume.header;
  const contacts = [h.email, h.phone, h.linkedin, h.portfolio]
    .filter(Boolean)
    .map(c => `<span class="cl-contact-item">${escapeHtml(c)}</span>`)
    .join('<span class="cl-dot">·</span>');

  // Split the letter into paragraphs on blank lines; preserve single newlines as breaks.
  const paragraphs = (state.coverLetter || '')
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

  return `
    <div class="cover-letter-page">
      <div class="cl-header">
        <h1 class="cl-name">${escapeHtml(h.name)}${h.title ? ` - ${escapeHtml(h.title)}` : ''}</h1>
        <div class="cl-contacts">${contacts}</div>
      </div>
      <div class="cl-body">${paragraphs}</div>
    </div>
  `;
};

const downloadCoverLetterPdf = (triggerBtn) => {
  if (!state.coverLetter || !state.coverLetter.trim()) {
    alert('No cover letter yet. Import one from your AI Gem first.');
    return;
  }

  // Render off-screen so it doesn't flash in the UI.
  const holder = document.createElement('div');
  holder.style.position = 'fixed';
  holder.style.left = '-9999px';
  holder.style.top = '0';
  holder.innerHTML = buildCoverLetterHtml();
  document.body.appendChild(holder);
  const element = holder.querySelector('.cover-letter-page');

  let originalText;
  if (triggerBtn) {
    originalText = triggerBtn.innerHTML;
    triggerBtn.innerHTML = '<span>Generating...</span>';
    triggerBtn.disabled = true;
  }

  const cleanup = () => {
    holder.remove();
    if (triggerBtn) {
      triggerBtn.innerHTML = originalText;
      triggerBtn.disabled = false;
    }
  };

  const opt = {
    margin: [15, 0],
    filename: `Cover Letter - ${state.resume.header.name}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true, backgroundColor: '#ffffff' },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: 'css' }
  };

  try {
    html2pdf().set(opt).from(element).save().then(cleanup).catch((err) => {
      cleanup();
      alert('Cover Letter PDF Error: ' + (err.message || err));
    });
  } catch (err) {
    cleanup();
    alert('Cover Letter PDF Error: ' + (err.message || err));
  }
};

const updateZoom = () => {
  document.getElementById('zoom-level').textContent = `${state.zoom}%`;
  document.getElementById('resume-preview').style.transform = `scale(${state.zoom / 100})`;
};

/**
 * 5. SECTION EDITORS — renderEditor(section)
 */
const renderEditor = (section) => {
  const container = document.getElementById('editor-content');
  if (!container) return;

  container.innerHTML = '';
  
  const createFormGroup = (label, value, onInput, placeholder = '') => {
    const group = document.createElement('div');
    group.className = 'form-group';
    group.innerHTML = `<label>${label}</label>`;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = value || '';
    input.placeholder = placeholder;
    input.className = 'form-control';
    input.addEventListener('input', (e) => onInput(e.target.value));
    group.appendChild(input);
    return group;
  };

  const createTextAreaGroup = (label, value, onInput, placeholder = '') => {
    const group = document.createElement('div');
    group.className = 'form-group';
    group.innerHTML = `<label>${label}</label>`;
    const textarea = document.createElement('textarea');
    textarea.value = value || '';
    textarea.placeholder = placeholder;
    textarea.className = 'form-control';
    textarea.rows = 5;
    textarea.addEventListener('input', (e) => onInput(e.target.value));
    group.appendChild(textarea);
    return group;
  };

  if (section === 'header') {
    const data = state.resume.header;
    const form = document.createElement('div');
    form.className = 'editor-form';
    
    form.appendChild(createFormGroup('Full Name', data.name, (val) => updateStateAndRender(() => data.name = val)));
    form.appendChild(createFormGroup('Professional Title', data.title, (val) => updateStateAndRender(() => data.title = val)));
    form.appendChild(createFormGroup('Email', data.email, (val) => updateStateAndRender(() => data.email = val)));
    form.appendChild(createFormGroup('Phone', data.phone, (val) => updateStateAndRender(() => data.phone = val)));
    form.appendChild(createFormGroup('LinkedIn', data.linkedin, (val) => updateStateAndRender(() => data.linkedin = val)));
    form.appendChild(createFormGroup('Portfolio / Website', data.portfolio, (val) => updateStateAndRender(() => data.portfolio = val)));
    
    container.appendChild(form);
  } 
  else if (section === 'summary') {
    const form = document.createElement('div');
    form.className = 'editor-form';
    form.appendChild(createTextAreaGroup('Professional Summary', state.resume.summary, (val) => updateStateAndRender(() => state.resume.summary = val)));
    container.appendChild(form);
  }
  else if (section === 'skills') {
    const renderSkillsEditor = () => {
        container.innerHTML = '';
        const list = document.createElement('div');
        list.className = 'editor-list';
        
        state.resume.skills.forEach((skill, index) => {
            const card = document.createElement('div');
            card.className = 'editor-card';
            
            const header = document.createElement('div');
            header.className = 'card-header flex-between';
            header.innerHTML = `<h4>Category ${index + 1}</h4>`;
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn-icon text-danger';
            removeBtn.innerHTML = window.ICONS.trash;
            removeBtn.onclick = () => {
                updateStateAndRender(() => state.resume.skills.splice(index, 1));
                renderSkillsEditor();
            };
            header.appendChild(removeBtn);
            card.appendChild(header);

            card.appendChild(createFormGroup('Category Name', skill.category, (val) => updateStateAndRender(() => skill.category = val)));
            card.appendChild(createTextAreaGroup('Skills (comma or bullet separated)', skill.items, (val) => updateStateAndRender(() => skill.items = val)));
            
            list.appendChild(card);
        });
        
        const addBtn = document.createElement('button');
        addBtn.className = 'btn btn-secondary mt-15';
        addBtn.innerHTML = `${window.ICONS.plus} <span>Add Skill Category</span>`;
        addBtn.onclick = () => {
            updateStateAndRender(() => state.resume.skills.push({ category: '', items: '' }));
            renderSkillsEditor();
        };
        
        container.appendChild(list);
        container.appendChild(addBtn);
    };
    renderSkillsEditor();
  }
  else if (section === 'education') {
    const renderEduEditor = () => {
        container.innerHTML = '';
        const list = document.createElement('div');
        list.className = 'editor-list';
        
        state.resume.education.forEach((edu, index) => {
            const card = document.createElement('div');
            card.className = 'editor-card';
            
            const header = document.createElement('div');
            header.className = 'card-header flex-between';
            header.innerHTML = `<h4>Education ${index + 1}</h4>`;
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn-icon text-danger';
            removeBtn.innerHTML = window.ICONS.trash;
            removeBtn.onclick = () => {
                updateStateAndRender(() => state.resume.education.splice(index, 1));
                renderEduEditor();
            };
            header.appendChild(removeBtn);
            card.appendChild(header);

            card.appendChild(createFormGroup('Degree', edu.degree, (val) => updateStateAndRender(() => edu.degree = val)));
            card.appendChild(createFormGroup('Institution', edu.institution, (val) => updateStateAndRender(() => edu.institution = val)));
            
            const row = document.createElement('div');
            row.className = 'form-row';
            row.appendChild(createFormGroup('Location', edu.location, (val) => updateStateAndRender(() => edu.location = val)));
            row.appendChild(createFormGroup('Year', edu.year, (val) => updateStateAndRender(() => edu.year = val)));
            card.appendChild(row);

            list.appendChild(card);
        });
        
        const addBtn = document.createElement('button');
        addBtn.className = 'btn btn-secondary mt-15';
        addBtn.innerHTML = `${window.ICONS.plus} <span>Add Education</span>`;
        addBtn.onclick = () => {
            updateStateAndRender(() => state.resume.education.push({ degree: '', institution: '', location: '', year: '' }));
            renderEduEditor();
        };
        
        container.appendChild(list);
        container.appendChild(addBtn);
    };
    renderEduEditor();
  }
  else if (section === 'experience') {
    const renderExpEditor = () => {
        container.innerHTML = '';
        const list = document.createElement('div');
        list.className = 'editor-list';
        
        state.resume.experience.forEach((exp, index) => {
            const card = document.createElement('div');
            card.className = 'editor-card';
            
            const header = document.createElement('div');
            header.className = 'card-header flex-between';
            
            const titleWrap = document.createElement('div');
            titleWrap.className = 'flex-center gap-2';
            titleWrap.innerHTML = `<h4>Experience ${index + 1}</h4>`;
            
            // Reorder controls
            if (index > 0) {
                const upBtn = document.createElement('button');
                upBtn.className = 'btn-icon btn-small';
                upBtn.innerHTML = window.ICONS.arrowUp;
                upBtn.onclick = () => {
                    updateStateAndRender(() => {
                        const temp = state.resume.experience[index];
                        state.resume.experience[index] = state.resume.experience[index - 1];
                        state.resume.experience[index - 1] = temp;
                    });
                    renderExpEditor();
                };
                titleWrap.appendChild(upBtn);
            }
            if (index < state.resume.experience.length - 1) {
                const downBtn = document.createElement('button');
                downBtn.className = 'btn-icon btn-small';
                downBtn.innerHTML = window.ICONS.arrowDown;
                downBtn.onclick = () => {
                    updateStateAndRender(() => {
                        const temp = state.resume.experience[index];
                        state.resume.experience[index] = state.resume.experience[index + 1];
                        state.resume.experience[index + 1] = temp;
                    });
                    renderExpEditor();
                };
                titleWrap.appendChild(downBtn);
            }

            header.appendChild(titleWrap);

            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn-icon text-danger';
            removeBtn.innerHTML = window.ICONS.trash;
            removeBtn.onclick = () => {
                updateStateAndRender(() => state.resume.experience.splice(index, 1));
                renderExpEditor();
            };
            header.appendChild(removeBtn);
            card.appendChild(header);

            card.appendChild(createFormGroup('Job Title', exp.title, (val) => updateStateAndRender(() => exp.title = val)));
            
            const row1 = document.createElement('div');
            row1.className = 'form-row';
            row1.appendChild(createFormGroup('Company', exp.company, (val) => updateStateAndRender(() => exp.company = val)));
            row1.appendChild(createFormGroup('Location', exp.location, (val) => updateStateAndRender(() => exp.location = val)));
            card.appendChild(row1);

            const row2 = document.createElement('div');
            row2.className = 'form-row';
            row2.appendChild(createFormGroup('Start Date', exp.startDate, (val) => updateStateAndRender(() => exp.startDate = val)));
            row2.appendChild(createFormGroup('End Date', exp.endDate, (val) => updateStateAndRender(() => exp.endDate = val)));
            card.appendChild(row2);

            // Bullets
            const bulletsContainer = document.createElement('div');
            bulletsContainer.className = 'bullets-container mt-15';
            bulletsContainer.innerHTML = '<h5>Bullet Points</h5>';
            
            exp.bullets.forEach((bullet, bIndex) => {
                const bulletRow = document.createElement('div');
                bulletRow.className = 'bullet-row flex-between gap-2 mt-2';
                
                const input = document.createElement('textarea');
                input.className = 'form-control flex-1';
                input.rows = 2;
                input.value = bullet;
                input.addEventListener('input', (e) => updateStateAndRender(() => exp.bullets[bIndex] = e.target.value));
                
                const rmBulletBtn = document.createElement('button');
                rmBulletBtn.className = 'btn-icon text-danger';
                rmBulletBtn.innerHTML = window.ICONS.trash;
                rmBulletBtn.onclick = () => {
                    updateStateAndRender(() => exp.bullets.splice(bIndex, 1));
                    renderExpEditor();
                };

                bulletRow.appendChild(input);
                bulletRow.appendChild(rmBulletBtn);
                bulletsContainer.appendChild(bulletRow);
            });

            const addBulletBtn = document.createElement('button');
            addBulletBtn.className = 'btn btn-text mt-2';
            addBulletBtn.innerHTML = '+ Add Bullet Point';
            addBulletBtn.onclick = () => {
                updateStateAndRender(() => exp.bullets.push(''));
                renderExpEditor();
            };
            bulletsContainer.appendChild(addBulletBtn);

            card.appendChild(bulletsContainer);
            list.appendChild(card);
        });
        
        const addBtn = document.createElement('button');
        addBtn.className = 'btn btn-secondary mt-15';
        addBtn.innerHTML = `${window.ICONS.plus} <span>Add Experience</span>`;
        addBtn.onclick = () => {
            updateStateAndRender(() => state.resume.experience.push({ title: '', company: '', location: '', startDate: '', endDate: '', bullets: [''] }));
            renderExpEditor();
        };
        
        container.appendChild(list);
        container.appendChild(addBtn);
    };
    renderExpEditor();
  }
  else if (section === 'projects') {
    const renderProjEditor = () => {
        container.innerHTML = '';
        const list = document.createElement('div');
        list.className = 'editor-list';
        
        state.resume.projects.forEach((proj, index) => {
            const card = document.createElement('div');
            card.className = 'editor-card';
            
            const header = document.createElement('div');
            header.className = 'card-header flex-between';
            header.innerHTML = `<h4>Project ${index + 1}</h4>`;
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn-icon text-danger';
            removeBtn.innerHTML = window.ICONS.trash;
            removeBtn.onclick = () => {
                updateStateAndRender(() => state.resume.projects.splice(index, 1));
                renderProjEditor();
            };
            header.appendChild(removeBtn);
            card.appendChild(header);

            card.appendChild(createFormGroup('Project Title', proj.title, (val) => updateStateAndRender(() => proj.title = val)));
            
            const row1 = document.createElement('div');
            row1.className = 'form-row';
            row1.appendChild(createFormGroup('Company/Context', proj.company, (val) => updateStateAndRender(() => proj.company = val)));
            row1.appendChild(createFormGroup('Link', proj.link, (val) => updateStateAndRender(() => proj.link = val)));
            card.appendChild(row1);

            const row2 = document.createElement('div');
            row2.className = 'form-row';
            row2.appendChild(createFormGroup('Start Date', proj.startDate, (val) => updateStateAndRender(() => proj.startDate = val)));
            row2.appendChild(createFormGroup('End Date', proj.endDate, (val) => updateStateAndRender(() => proj.endDate = val)));
            card.appendChild(row2);

            // Bullets
            const bulletsContainer = document.createElement('div');
            bulletsContainer.className = 'bullets-container mt-15';
            bulletsContainer.innerHTML = '<h5>Bullet Points</h5>';
            
            proj.bullets.forEach((bullet, bIndex) => {
                const bulletRow = document.createElement('div');
                bulletRow.className = 'bullet-row flex-between gap-2 mt-2';
                
                const input = document.createElement('textarea');
                input.className = 'form-control flex-1';
                input.rows = 2;
                input.value = bullet;
                input.addEventListener('input', (e) => updateStateAndRender(() => proj.bullets[bIndex] = e.target.value));
                
                const rmBulletBtn = document.createElement('button');
                rmBulletBtn.className = 'btn-icon text-danger';
                rmBulletBtn.innerHTML = window.ICONS.trash;
                rmBulletBtn.onclick = () => {
                    updateStateAndRender(() => proj.bullets.splice(bIndex, 1));
                    renderProjEditor();
                };

                bulletRow.appendChild(input);
                bulletRow.appendChild(rmBulletBtn);
                bulletsContainer.appendChild(bulletRow);
            });

            const addBulletBtn = document.createElement('button');
            addBulletBtn.className = 'btn btn-text mt-2';
            addBulletBtn.innerHTML = '+ Add Bullet Point';
            addBulletBtn.onclick = () => {
                updateStateAndRender(() => proj.bullets.push(''));
                renderProjEditor();
            };
            bulletsContainer.appendChild(addBulletBtn);

            card.appendChild(bulletsContainer);
            list.appendChild(card);
        });
        
        const addBtn = document.createElement('button');
        addBtn.className = 'btn btn-secondary mt-15';
        addBtn.innerHTML = `${window.ICONS.plus} <span>Add Project</span>`;
        addBtn.onclick = () => {
            updateStateAndRender(() => state.resume.projects.push({ title: '', company: '', link: '', startDate: '', endDate: '', bullets: [''] }));
            renderProjEditor();
        };
        
        container.appendChild(list);
        container.appendChild(addBtn);
    };
    renderProjEditor();
  }
};

/**
 * 6. LIVE PREVIEW — renderPreview()
 */
const renderPreview = () => {
  const container = document.getElementById('resume-preview');
  if (!container) return;

  const { header, summary, skills, education, experience, projects } = state.resume;

  let html = `<div class="resume-page">`;

  // HEADER
  if (header.name || header.title) {
    html += `
      <div class="resume-header">
        <h1 class="resume-name">${escapeHtml(header.name)}${header.title ? ` - ${escapeHtml(header.title)}` : ''}</h1>
        <div class="resume-contacts">
          ${header.email ? `<span class="contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="margin-right:2px"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg><a href="mailto:${escapeHtml(header.email.trim())}">${escapeHtml(header.email)}</a></span>` : ''}
          ${header.phone ? `<span class="contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="margin-right:2px"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg><a href="tel:${escapeHtml(header.phone.replace(/[^\d+]/g, ''))}">${escapeHtml(header.phone)}</a></span>` : ''}
          ${header.linkedin ? (() => { const l = buildLink(header.linkedin); return `<span class="contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="margin-right:2px"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg><a href="${l.href}" target="_blank" rel="noopener">${l.label}</a></span>`; })() : ''}
          ${header.portfolio ? (() => { const l = buildLink(header.portfolio); return `<span class="contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="margin-right:2px"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg><a href="${l.href}" target="_blank" rel="noopener">${l.label}</a></span>`; })() : ''}
        </div>
      </div>
    `;
  }

  // SUMMARY
  if (summary) {
    html += `
      <div class="resume-section">
        <div class="section-title">SUMMARY</div>
        <div class="section-content">
          <p>${escapeHtml(summary)}</p>
        </div>
      </div>
    `;
  }

  // SKILLS
  if (skills && skills.length > 0) {
    html += `
      <div class="resume-section">
        <div class="section-title">SKILLS</div>
        <div class="section-content">
    `;
    skills.forEach(skill => {
        if (skill.category || skill.items) {
            html += `
            <div class="skills-category">
                <span class="skills-category-label">${escapeHtml(skill.category)}:</span>
                <span class="skills-list">${escapeHtml(skill.items)}</span>
            </div>
            `;
        }
    });
    html += `
        </div>
      </div>
    `;
  }

  // EDUCATION
  if (education && education.length > 0) {
    html += `
      <div class="resume-section">
        <div class="section-title">EDUCATION</div>
        <div class="section-content">
    `;
    education.forEach(edu => {
      html += `
        <div class="education-entry">
          <div class="experience-header">
            <div class="degree">${escapeHtml(edu.degree)}</div>
            ${edu.year ? `<div class="experience-date">${escapeHtml(edu.year)}</div>` : ''}
          </div>
          <div class="institution">${escapeHtml(edu.institution)}${edu.location ? ` · ${escapeHtml(edu.location)}` : ''}</div>
        </div>
      `;
    });
    html += `
        </div>
      </div>
    `;
  }

  // EXPERIENCE
  if (experience && experience.length > 0) {
    html += `
      <div class="resume-section">
        <div class="section-title">EXPERIENCE</div>
        <div class="section-content">
    `;
    experience.forEach(exp => {
      let datesStr = [exp.startDate, exp.endDate].filter(Boolean).join(' – ');
      if (datesStr && exp.location) datesStr += `, ${exp.location}`;
      else if (exp.location) datesStr = exp.location;

      html += `
        <div class="experience-entry">
          <div class="experience-title">${escapeHtml(exp.title)}</div>
          <div class="experience-header">
            <span class="experience-company">${escapeHtml(exp.company)}</span>
            <span class="experience-date">${escapeHtml(datesStr)}</span>
          </div>
          ${exp.bullets && exp.bullets.length > 0 ? `
            <ul class="experience-bullets">
              ${exp.bullets.filter(b => b.trim() !== '').map(b => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    });
    html += `
        </div>
      </div>
    `;
  }

  // PROJECTS
  if (projects && projects.length > 0) {
    html += `
      <div class="resume-section">
        <div class="section-title">PROJECT</div>
        <div class="section-content">
    `;
    projects.forEach(proj => {
      let datesStr = [proj.startDate, proj.endDate].filter(Boolean).join(' – ');
      
      let metaStr = [];
      if (proj.company) metaStr.push(escapeHtml(proj.company));
      if (proj.link) { const l = buildLink(proj.link); metaStr.push(`<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`); }
      if (datesStr) metaStr.push(escapeHtml(datesStr));

      html += `
        <div class="project-entry">
          <div class="project-title">${escapeHtml(proj.title)}</div>
          <div class="project-meta">${metaStr.join(' · ')}</div>
          ${proj.bullets && proj.bullets.length > 0 ? `
            <ul class="experience-bullets">
              ${proj.bullets.filter(b => b.trim() !== '').map(b => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    });
    html += `
        </div>
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;
};
