/**
 * SCRIPTURA Digital Library — TinaCMS Admin Experience Enhancements
 * 
 * Provides dignified theological branding, refined color palette,
 * clear collection categorization in the sidebar, and an Executive
 * Editorial Control Center for the dashboard (#/) view.
 */

export const SCRIPTURA_ADMIN_CSS = `
  :root {
    --scriptura-navy-950: #0a1b32;
    --scriptura-navy-900: #0e2646;
    --scriptura-navy-800: #163b6c;
    --scriptura-navy-700: #1d4b8a;
    --scriptura-blue-600: #305cde;
    --scriptura-blue-500: #4a75ea;
    --scriptura-blue-50: #eff4ff;
    --scriptura-gold-600: #b59154;
    --scriptura-gold-500: #c8a46a;
    --scriptura-gold-400: #dfbe87;
    --scriptura-gold-50: #fcf9f2;
    --scriptura-slate-50: #f8fafc;
    --scriptura-slate-100: #f1f5f9;
    --scriptura-slate-200: #e2e8f0;
    --scriptura-slate-300: #cbd5e1;
    --scriptura-slate-400: #94a3b8;
    --scriptura-slate-500: #64748b;
    --scriptura-slate-600: #475569;
    --scriptura-slate-700: #334155;
    --scriptura-slate-800: #1e293b;
    --scriptura-slate-900: #0f172a;
  }

  body, html {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
    background-color: var(--scriptura-slate-50) !important;
    color: var(--scriptura-slate-900) !important;
  }

  /* Custom Scrollbars */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    background: var(--scriptura-slate-100);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--scriptura-slate-300);
    border-radius: 3px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--scriptura-navy-700);
  }

  /* Sidebar header brand banner */
  .scriptura-sidebar-header {
    background: linear-gradient(135deg, var(--scriptura-navy-950) 0%, var(--scriptura-navy-800) 100%);
    padding: 20px 18px 16px;
    border-bottom: 2px solid var(--scriptura-gold-500);
    color: #ffffff;
  }
  .scriptura-sidebar-logo-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
  }
  .scriptura-sidebar-icon {
    width: 32px;
    height: 32px;
    background: rgba(200, 164, 106, 0.2);
    border: 1px solid var(--scriptura-gold-500);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: var(--scriptura-gold-400);
  }
  .scriptura-sidebar-title {
    font-family: 'Cinzel', 'Times New Roman', Times, 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #ffffff;
    line-height: 1.2;
  }
  .scriptura-sidebar-subtitle {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--scriptura-gold-400);
    font-weight: 600;
    margin-bottom: 12px;
    display: block;
  }
  .scriptura-sidebar-links-row {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .scriptura-sidebar-home-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    font-weight: 500;
    color: #e2e8f0;
    background: rgba(255, 255, 255, 0.1);
    padding: 4px 10px;
    border-radius: 4px;
    text-decoration: none;
    transition: all 0.15s ease;
  }
  .scriptura-sidebar-home-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    color: #ffffff;
  }
  .scriptura-sidebar-site-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    font-weight: 500;
    color: var(--scriptura-gold-400);
    background: rgba(200, 164, 106, 0.15);
    border: 1px solid rgba(200, 164, 106, 0.3);
    padding: 4px 10px;
    border-radius: 4px;
    text-decoration: none;
    transition: all 0.15s ease;
  }
  .scriptura-sidebar-site-btn:hover {
    background: var(--scriptura-gold-500);
    color: var(--scriptura-navy-950);
  }

  /* Sidebar navigation items (strictly scoped to sidebar container, excluding custom dashboard) */
  div[class*="w-96"] a[href*="#/collections/"]:not(.scriptura-dashboard a):not(.scriptura-quick-btn):not(.scriptura-card-link):not(.scriptura-card-action-btn) {
    padding: 7px 12px !important;
    margin: 1px 0 !important;
    border-radius: 6px !important;
    font-size: 13.5px !important;
    font-weight: 500 !important;
    transition: all 0.15s ease !important;
    color: var(--scriptura-slate-700) !important;
    border-left: 3px solid transparent !important;
  }
  div[class*="w-96"] a[href*="#/collections/"]:not(.scriptura-dashboard a):not(.scriptura-quick-btn):not(.scriptura-card-link):not(.scriptura-card-action-btn):hover {
    background-color: var(--scriptura-slate-100) !important;
    color: var(--scriptura-navy-800) !important;
    border-left-color: var(--scriptura-blue-600) !important;
  }
  div[class*="w-96"] a[href*="#/collections/"].text-blue-600,
  div[class*="w-96"] a[href*="#/collections/"][class*="text-blue-600"] {
    background-color: var(--scriptura-blue-50) !important;
    color: var(--scriptura-navy-800) !important;
    font-weight: 600 !important;
    border-left-color: var(--scriptura-gold-500) !important;
  }

  /* Category separators in sidebar */
  .scriptura-nav-category {
    font-size: 10.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--scriptura-navy-800);
    padding: 16px 10px 6px 10px;
    margin-top: 6px;
    border-top: 1px solid var(--scriptura-slate-200);
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .scriptura-nav-category:first-of-type {
    border-top: none;
    padding-top: 10px;
    margin-top: 0;
  }

  /* Form inputs & focus rings */
  input[type="text"]:focus,
  input[type="email"]:focus,
  input[type="url"]:focus,
  input[type="search"]:focus,
  textarea:focus,
  select:focus {
    border-color: var(--scriptura-blue-600) !important;
    box-shadow: 0 0 0 3px rgba(48, 92, 222, 0.18) !important;
    outline: none !important;
  }

  /* Field labels */
  label {
    font-size: 13px !important;
    font-weight: 600 !important;
    color: var(--scriptura-slate-700) !important;
  }

  /* Primary Buttons */
  button[type="submit"],
  button.bg-blue-500,
  button.bg-blue-600 {
    background: linear-gradient(135deg, var(--scriptura-navy-800) 0%, var(--scriptura-blue-600) 100%) !important;
    border-radius: 6px !important;
    font-weight: 600 !important;
    font-size: 13.5px !important;
    box-shadow: 0 2px 4px rgba(22, 59, 108, 0.2) !important;
    border: none !important;
  }
  button[type="submit"]:hover,
  button.bg-blue-500:hover,
  button.bg-blue-600:hover {
    background: linear-gradient(135deg, var(--scriptura-navy-900) 0%, var(--scriptura-navy-800) 100%) !important;
    box-shadow: 0 4px 8px rgba(22, 59, 108, 0.3) !important;
  }

  /* Executive Editorial Dashboard */
  .scriptura-dashboard {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px 32px 60px;
  }
  .scriptura-hero {
    background: linear-gradient(135deg, var(--scriptura-navy-950) 0%, var(--scriptura-navy-800) 70%, var(--scriptura-navy-700) 100%);
    border-radius: 12px;
    padding: 32px 36px;
    color: #ffffff;
    border-bottom: 4px solid var(--scriptura-gold-500);
    box-shadow: 0 10px 25px -5px rgba(10, 27, 50, 0.2);
    margin-bottom: 28px;
    position: relative;
    overflow: hidden;
  }
  .scriptura-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: rgba(200, 164, 106, 0.18);
    border: 1px solid rgba(200, 164, 106, 0.35);
    color: var(--scriptura-gold-400);
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    margin-bottom: 12px;
  }
  .scriptura-hero-badge-dot {
    width: 7px;
    height: 7px;
    background: #22c55e;
    border-radius: 50%;
    display: inline-block;
  }
  .scriptura-hero-title {
    font-family: 'Cinzel', 'Times New Roman', Times, 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 26px;
    font-weight: 700;
    margin: 0 0 6px;
    letter-spacing: 0.02em;
    color: #ffffff;
  }
  .scriptura-hero-subtitle {
    font-size: 16px;
    font-weight: 600;
    color: var(--scriptura-gold-400);
    margin: 0 0 10px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .scriptura-hero-desc {
    font-size: 14.5px;
    color: #cbd5e1;
    margin: 0;
    max-width: 700px;
    line-height: 1.5;
  }

  /* Compact Quick Actions Bar */
  .scriptura-quick-actions-bar {
    background: #ffffff;
    border: 1px solid var(--scriptura-slate-200);
    border-radius: 10px;
    padding: 16px 20px;
    margin-bottom: 32px;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
  }
  .scriptura-quick-actions-title {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--scriptura-slate-500);
    margin-bottom: 12px;
  }
  .scriptura-quick-actions-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .scriptura-quick-btn {
    background: var(--scriptura-slate-100);
    color: var(--scriptura-navy-800) !important;
    border: 1px solid var(--scriptura-slate-200) !important;
    border-left: 1px solid var(--scriptura-slate-200) !important;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 16px !important;
    border-radius: 6px !important;
    text-decoration: none !important;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer !important;
    pointer-events: auto !important;
    transition: all 0.15s ease;
    user-select: none;
    line-height: 1.4;
  }
  .scriptura-quick-btn:hover {
    background: var(--scriptura-blue-600) !important;
    color: #ffffff !important;
    border-color: var(--scriptura-blue-600) !important;
    border-left-color: var(--scriptura-blue-600) !important;
    transform: translateY(-1px);
    box-shadow: 0 2px 5px rgba(48, 92, 222, 0.25);
  }
  .scriptura-quick-btn:focus-visible {
    outline: 2px solid var(--scriptura-blue-600) !important;
    outline-offset: 2px !important;
  }
  .scriptura-quick-btn.primary {
    background: linear-gradient(135deg, var(--scriptura-navy-800) 0%, var(--scriptura-navy-700) 100%) !important;
    color: #ffffff !important;
    border: 1px solid var(--scriptura-navy-800) !important;
    border-left: 1px solid var(--scriptura-navy-800) !important;
    box-shadow: 0 2px 4px rgba(22, 59, 108, 0.2);
  }
  .scriptura-quick-btn.primary:hover {
    background: linear-gradient(135deg, var(--scriptura-navy-900) 0%, var(--scriptura-blue-600) 100%) !important;
    color: #ffffff !important;
    border-color: var(--scriptura-blue-600) !important;
    border-left-color: var(--scriptura-blue-600) !important;
    box-shadow: 0 4px 8px rgba(48, 92, 222, 0.35);
  }
  .scriptura-quick-btn.gold {
    background: var(--scriptura-gold-50) !important;
    color: var(--scriptura-navy-950) !important;
    border: 1px solid rgba(200, 164, 106, 0.5) !important;
    border-left: 1px solid rgba(200, 164, 106, 0.5) !important;
  }
  .scriptura-quick-btn.gold:hover {
    background: var(--scriptura-gold-500) !important;
    border-color: var(--scriptura-gold-500) !important;
    border-left-color: var(--scriptura-gold-500) !important;
    color: var(--scriptura-navy-950) !important;
    box-shadow: 0 2px 6px rgba(200, 164, 106, 0.3);
  }

  /* Dashboard Section Headers */
  .scriptura-section-head {
    margin: 32px 0 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--scriptura-slate-200);
  }
  .scriptura-section-title {
    font-family: 'Cinzel', 'Times New Roman', Times, 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 17px;
    font-weight: 700;
    color: var(--scriptura-navy-900);
    letter-spacing: 0.05em;
    margin: 0;
  }
  .scriptura-section-explainer {
    font-size: 13px;
    color: var(--scriptura-slate-500);
    margin: 4px 0 0;
  }

  /* Grid of Cards */
  .scriptura-grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }
  .scriptura-grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 16px;
  }

  /* Card styling */
  .scriptura-card {
    background: #ffffff;
    border: 1px solid var(--scriptura-slate-200);
    border-radius: 10px;
    padding: 18px;
    transition: all 0.18s ease;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
  }
  .scriptura-card:hover {
    border-color: var(--scriptura-blue-600);
    box-shadow: 0 8px 18px rgba(14, 38, 70, 0.08);
    transform: translateY(-2px);
  }
  .scriptura-card-top {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 12px;
  }
  .scriptura-card-icon {
    width: 38px;
    height: 38px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
    background: var(--scriptura-slate-100);
    color: var(--scriptura-navy-800);
  }
  .scriptura-card.featured .scriptura-card-icon {
    background: var(--scriptura-gold-50);
    color: var(--scriptura-gold-600);
    border: 1px solid rgba(200, 164, 106, 0.3);
  }
  .scriptura-card-name {
    font-weight: 600;
    font-size: 14.5px;
    color: var(--scriptura-navy-900);
    margin: 0 0 3px;
    line-height: 1.3;
  }
  .scriptura-card-desc {
    font-size: 12.5px;
    color: var(--scriptura-slate-500);
    margin: 0;
    line-height: 1.4;
  }
  .scriptura-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--scriptura-slate-100);
  }
  .scriptura-card-link {
    font-size: 12.5px;
    font-weight: 600;
    color: var(--scriptura-blue-600);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .scriptura-card-link:hover {
    color: var(--scriptura-navy-900);
    text-decoration: underline;
  }
  .scriptura-card-action-btn {
    font-size: 11.5px;
    font-weight: 600;
    color: var(--scriptura-navy-800);
    background: var(--scriptura-slate-100);
    padding: 4px 10px;
    border-radius: 4px;
    text-decoration: none;
    transition: all 0.15s ease;
  }
  .scriptura-card-action-btn:hover {
    background: var(--scriptura-blue-600);
    color: #ffffff;
  }

  /* Editorial Guidelines Card */
  .scriptura-guide-card {
    background: #ffffff;
    border: 1px solid var(--scriptura-slate-200);
    border-left: 4px solid var(--scriptura-gold-500);
    border-radius: 8px;
    padding: 20px 24px;
    margin-top: 40px;
  }
  .scriptura-guide-title {
    font-family: 'Cinzel', 'Times New Roman', Times, 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 15px;
    font-weight: 700;
    color: var(--scriptura-navy-950);
    margin: 0 0 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    letter-spacing: 0.04em;
  }
  .scriptura-guide-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
  }
  .scriptura-guide-item-title {
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--scriptura-navy-800);
    margin-bottom: 4px;
  }
  .scriptura-guide-item-text {
    font-size: 12.5px;
    color: var(--scriptura-slate-600);
    margin: 0;
    line-height: 1.45;
  }

  /* Responsive Mobile Topbar */
  .scriptura-mobile-bar {
    display: none;
  }

  /* Overlay Backdrop for Mobile Drawer */
  #scriptura-admin-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.45) !important;
    filter: none !important;
    -webkit-filter: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    z-index: 9990 !important;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }
  #scriptura-admin-overlay.active {
    display: block !important;
    pointer-events: auto !important;
  }

  /* Close button inside sidebar drawer */
  .scriptura-sidebar-close-btn {
    display: none;
    margin-left: auto;
    background: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.25);
    color: #ffffff;
    font-size: 18px;
    font-weight: 700;
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    border-radius: 6px;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    transition: background 0.15s ease;
    z-index: 10010 !important;
  }
  .scriptura-sidebar-close-btn:hover {
    background: rgba(255, 255, 255, 0.3);
  }

  /* Tablet layout adjustments (769px - 1024px) */
  @media (min-width: 769px) and (max-width: 1024px) {
    .scriptura-grid-4,
    .scriptura-grid-3 {
      grid-template-columns: repeat(2, 1fr) !important;
    }
    .scriptura-dashboard {
      padding: 20px 24px 50px !important;
    }
  }

  /* Mobile layout adjustments (<= 768px) */
  @media (max-width: 768px) {
    /* Make Tina's sidebar container an off-canvas drawer */
    div[class*="border-r"][class*="w-96"] {
      position: fixed !important;
      top: 0 !important;
      bottom: 0 !important;
      left: 0 !important;
      width: 300px !important;
      max-width: 85vw !important;
      z-index: 10000 !important;
      background: #ffffff !important;
      transform: translateX(-100%) !important;
      transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1) !important;
      box-shadow: none !important;
      border-right: 1px solid var(--scriptura-slate-200) !important;
      display: flex !important;
      flex-direction: column !important;
      filter: none !important;
      -webkit-filter: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      opacity: 1 !important;
      -webkit-font-smoothing: antialiased !important;
      -moz-osx-font-smoothing: grayscale !important;
      text-rendering: optimizeLegibility !important;
      backface-visibility: hidden !important;
      -webkit-backface-visibility: hidden !important;
    }
    div[class*="border-r"][class*="w-96"].scriptura-drawer-open {
      transform: translateX(0) !important;
      box-shadow: 8px 0 30px rgba(15, 23, 42, 0.25) !important;
      filter: none !important;
      -webkit-filter: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      opacity: 1 !important;
    }

    div[class*="border-r"][class*="w-96"] * {
      filter: none !important;
      -webkit-filter: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }

    div[class*="border-r"][class*="w-96"] div[class*="overflow-auto"] {
      -webkit-overflow-scrolling: touch !important;
    }

    .scriptura-sidebar-close-btn {
      display: inline-flex !important;
    }

    /* Show mobile topbar */
    .scriptura-mobile-bar {
      display: flex !important;
      align-items: center;
      justify-content: space-between;
      background: linear-gradient(135deg, var(--scriptura-navy-950) 0%, var(--scriptura-navy-800) 100%);
      padding: 10px 14px;
      color: #ffffff;
      border-bottom: 2px solid var(--scriptura-gold-500);
      position: sticky;
      top: 0;
      z-index: 9000;
      width: 100%;
      box-sizing: border-box;
    }
    .scriptura-mobile-bar-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .scriptura-mobile-hamburger {
      width: 44px;
      height: 44px;
      min-width: 44px;
      min-height: 44px;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(200, 164, 106, 0.35);
      border-radius: 6px;
      color: #ffffff;
      font-size: 22px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }
    .scriptura-mobile-hamburger:hover {
      background: rgba(255, 255, 255, 0.22);
    }
    .scriptura-mobile-bar-title {
      font-family: 'Cinzel', serif;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: #ffffff;
      line-height: 1.2;
    }
    .scriptura-mobile-bar-badge {
      font-size: 10px;
      color: var(--scriptura-gold-400);
      text-transform: uppercase;
      font-weight: 600;
      display: block;
      letter-spacing: 0.04em;
    }

    /* Dashboard mobile spacing & cards */
    .scriptura-dashboard {
      padding: 14px 12px 40px !important;
      max-width: 100% !important;
      overflow-x: hidden !important;
      box-sizing: border-box !important;
    }
    .scriptura-hero {
      padding: 20px 16px !important;
      border-radius: 8px !important;
      margin-bottom: 18px !important;
    }
    .scriptura-hero-title {
      font-size: 20px !important;
      line-height: 1.25 !important;
    }
    .scriptura-hero-subtitle {
      font-size: 12.5px !important;
      margin-bottom: 8px !important;
    }
    .scriptura-hero-desc {
      font-size: 13px !important;
      line-height: 1.45 !important;
    }
    .scriptura-quick-actions-bar {
      padding: 14px 12px !important;
      margin-bottom: 20px !important;
    }
    .scriptura-quick-actions-list {
      display: grid !important;
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 8px !important;
    }
    .scriptura-quick-btn {
      display: flex !important;
      justify-content: center !important;
      text-align: center !important;
      padding: 10px 8px !important;
      font-size: 12px !important;
      width: 100% !important;
      box-sizing: border-box !important;
      min-height: 42px !important;
    }
    .scriptura-grid-4,
    .scriptura-grid-3 {
      grid-template-columns: 1fr !important;
      gap: 12px !important;
    }
    .scriptura-card {
      padding: 15px 14px !important;
    }
    .scriptura-card-name {
      font-size: 14px !important;
    }
    .scriptura-guide-card {
      padding: 16px 14px !important;
      margin-top: 24px !important;
    }
    .scriptura-guide-grid {
      grid-template-columns: 1fr !important;
      gap: 12px !important;
    }
  }

  /* Extra small mobile screens (<= 480px) */
  @media (max-width: 480px) {
    .scriptura-quick-actions-list {
      grid-template-columns: 1fr !important;
    }
    .scriptura-hero-title {
      font-size: 18px !important;
    }
    .scriptura-hero-badge {
      font-size: 11px !important;
    }
    .scriptura-card-footer {
      flex-direction: column !important;
      align-items: stretch !important;
      gap: 8px !important;
    }
    .scriptura-card-footer a {
      text-align: center !important;
      justify-content: center !important;
      padding: 7px 10px !important;
    }
  }
`;

export function setupAdminEnhancements() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  // 1. Inject Fonts (with offline fallback handled in CSS)
  if (!document.getElementById("scriptura-google-fonts")) {
    const fontLink = document.createElement("link");
    fontLink.id = "scriptura-google-fonts";
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&display=swap";
    document.head.appendChild(fontLink);
  }

  // 2. Inject Stylesheet
  if (!document.getElementById("scriptura-admin-styles")) {
    const styleEl = document.createElement("style");
    styleEl.id = "scriptura-admin-styles";
    styleEl.innerHTML = SCRIPTURA_ADMIN_CSS;
    document.head.appendChild(styleEl);
  }

  function openDrawer() {
    const navContainer = document.querySelector('div[class*="border-r"][class*="w-96"]') as HTMLElement | null;
    const overlay = document.getElementById("scriptura-admin-overlay");
    if (navContainer) navContainer.classList.add("scriptura-drawer-open");
    if (overlay) overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    const navContainer = document.querySelector('div[class*="border-r"][class*="w-96"]') as HTMLElement | null;
    const overlay = document.getElementById("scriptura-admin-overlay");
    if (navContainer) navContainer.classList.remove("scriptura-drawer-open");
    if (overlay) overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // 3. Injections for Sidebar & Dashboard
  function injectSidebarHeader() {
    const navContainer = document.querySelector('div[class*="border-r"][class*="w-96"]');
    if (navContainer && !document.getElementById("scriptura-sidebar-brand")) {
      const brandBanner = document.createElement("div");
      brandBanner.id = "scriptura-sidebar-brand";
      brandBanner.className = "scriptura-sidebar-header";
      brandBanner.innerHTML = `
        <div class="scriptura-sidebar-logo-row">
          <img src="/favicon.png" alt="Logo" class="scriptura-sidebar-icon" style="object-fit: contain; padding: 2px; background: rgba(255,255,255,0.1);" />
          <div style="flex: 1;">
            <div class="scriptura-sidebar-title">JESUS LOVES MINISTRY</div>
          </div>
          <button type="button" class="scriptura-sidebar-close-btn" id="scriptura-close-drawer-btn" aria-label="Close sidebar">✕</button>
        </div>
        <span class="scriptura-sidebar-subtitle">Digital Library CMS</span>
        <div class="scriptura-sidebar-links-row">
          <a href="#/" class="scriptura-sidebar-home-btn">Dashboard</a>
          <a href="/" target="_blank" rel="noopener noreferrer" class="scriptura-sidebar-site-btn">Live Site ↗</a>
        </div>
      `;
      navContainer.insertBefore(brandBanner, navContainer.firstChild);

      const closeBtn = brandBanner.querySelector("#scriptura-close-drawer-btn");
      if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    }
  }

  function injectMobileBarAndOverlay() {
    const navContainer = document.querySelector('div[class*="border-r"][class*="w-96"]') as HTMLElement | null;
    if (navContainer && navContainer.parentElement) {
      let overlay = document.getElementById("scriptura-admin-overlay");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "scriptura-admin-overlay";
        overlay.setAttribute("role", "presentation");
        overlay.setAttribute("aria-hidden", "true");
        overlay.addEventListener("click", closeDrawer);
        navContainer.parentElement.insertBefore(overlay, navContainer);
      } else if (overlay.parentElement !== navContainer.parentElement) {
        navContainer.parentElement.insertBefore(overlay, navContainer);
      }
    } else if (!document.getElementById("scriptura-admin-overlay")) {
      const overlay = document.createElement("div");
      overlay.id = "scriptura-admin-overlay";
      overlay.setAttribute("role", "presentation");
      overlay.setAttribute("aria-hidden", "true");
      overlay.addEventListener("click", closeDrawer);
      document.body.appendChild(overlay);
    }

    if (navContainer) {
      const mainWrapper = navContainer.parentElement;
      if (mainWrapper && !document.getElementById("scriptura-admin-mobile-bar")) {
        const mobileBar = document.createElement("div");
        mobileBar.id = "scriptura-admin-mobile-bar";
        mobileBar.className = "scriptura-mobile-bar";
        mobileBar.innerHTML = `
          <div class="scriptura-mobile-bar-left">
            <button type="button" id="scriptura-hamburger-btn" class="scriptura-mobile-hamburger" aria-label="Open navigation drawer">☰</button>
            <div>
              <div class="scriptura-mobile-bar-title">JESUS LOVES MINISTRY</div>
              <span class="scriptura-mobile-bar-badge">Digital Library CMS</span>
            </div>
          </div>
          <div class="scriptura-mobile-bar-right">
            <a href="/" target="_blank" rel="noopener noreferrer" class="scriptura-sidebar-site-btn">Live Site ↗</a>
          </div>
        `;
        mainWrapper.parentElement?.insertBefore(mobileBar, mainWrapper);

        const hamburgerBtn = mobileBar.querySelector("#scriptura-hamburger-btn");
        if (hamburgerBtn) hamburgerBtn.addEventListener("click", openDrawer);
      }
    }

    // Auto-close on link click in mobile view
    const linksContainer = document.querySelector('div[class*="px-6"][class*="overflow-auto"]');
    if (linksContainer) {
      const links = linksContainer.querySelectorAll('a[href*="#/"]');
      links.forEach((link) => {
        if (!link.getAttribute("data-drawer-wired")) {
          link.setAttribute("data-drawer-wired", "true");
          link.addEventListener("click", () => {
            if (window.innerWidth <= 768) {
              closeDrawer();
            }
          });
        }
      });
    }

    // Auto-close on sidebar brand links in mobile view
    const brandBanner = document.getElementById("scriptura-sidebar-brand");
    if (brandBanner) {
      const brandLinks = brandBanner.querySelectorAll('a[href*="#/"]');
      brandLinks.forEach((link) => {
        if (!link.getAttribute("data-drawer-wired")) {
          link.setAttribute("data-drawer-wired", "true");
          link.addEventListener("click", () => {
            if (window.innerWidth <= 768) {
              closeDrawer();
            }
          });
        }
      });
    }
  }

  function injectSidebarCategories() {
    const linksContainer = document.querySelector('div[class*="px-6"][class*="overflow-auto"]');
    if (!linksContainer) return;
    if (linksContainer.querySelector(".scriptura-nav-category")) return;

    const links = Array.from(linksContainer.querySelectorAll('a[href*="#/collections/"]'));
    if (links.length === 0) return;

    const categoryMappings = [
      { href: "#/collections/book/", label: "CONTENT LIBRARY" },
      { href: "#/collections/home/", label: "SITE PAGES" },
      { href: "#/collections/books/", label: "DIRECTORY SETTINGS" },
    ];

    categoryMappings.forEach(({ href, label }) => {
      const targetLink = links.find((l) => (l.getAttribute("href") || "").startsWith(href));
      if (targetLink && targetLink.parentElement) {
        const catDiv = document.createElement("div");
        catDiv.className = "scriptura-nav-category";
        catDiv.textContent = label;
        targetLink.parentElement.insertBefore(catDiv, targetLink);
      }
    });
  }

  function renderCustomDashboard() {
    const currentHash = window.location.hash || "#/";
    if (currentHash !== "#/" && currentHash !== "" && currentHash !== "#") {
      return;
    }

    const headers = document.querySelectorAll("h3");
    let welcomeHeader: HTMLHeadingElement | null = null;
    for (let i = 0; i < headers.length; i++) {
      const h = headers[i];
      if (h.textContent && h.textContent.includes("Welcome to Tina")) {
        welcomeHeader = h as HTMLHeadingElement;
        break;
      }
    }

    if (welcomeHeader) {
      const headerParent = (welcomeHeader.closest('div[class*="border-b"]') || welcomeHeader.parentElement) as HTMLElement | null;
      const pageContainer = headerParent ? headerParent.parentElement : null;

      if (headerParent && pageContainer && !document.getElementById("scriptura-custom-dashboard")) {
        headerParent.style.display = "none";
        const defaultBody = headerParent.nextElementSibling as HTMLElement | null;
        if (defaultBody) defaultBody.style.display = "none";

        const dashboardEl = document.createElement("div");
        dashboardEl.id = "scriptura-custom-dashboard";
        dashboardEl.className = "scriptura-dashboard";
        dashboardEl.innerHTML = `
          <!-- 6. WELCOME SECTION -->
          <div class="scriptura-hero">
            <div class="scriptura-hero-badge">
              <span class="scriptura-hero-badge-dot"></span>
              CMS Connected
            </div>
            <h1 class="scriptura-hero-title">Jesus Loves Ministry</h1>
            <div class="scriptura-hero-subtitle">Editorial Control Center</div>
            <p class="scriptura-hero-desc">
              Manage theological publications, study materials, digital resources and site content from one place.
            </p>
          </div>

          <!-- 7. QUICK ACTIONS -->
          <div class="scriptura-quick-actions-bar">
            <div class="scriptura-quick-actions-title">Quick Actions</div>
            <div class="scriptura-quick-actions-list">
              <a href="#/collections/new/book" class="scriptura-quick-btn gold" title="Create a new Book document" aria-label="Create a new Book">+ New Book</a>
              <a href="#/collections/new/lesson" class="scriptura-quick-btn gold" title="Create a new Bible Lesson document" aria-label="Create a new Bible Lesson">+ New Lesson</a>
              <a href="#/collections/edit/home/index" class="scriptura-quick-btn primary" title="Open Home page editor" aria-label="Open Home page editor">✏ Edit Home Page</a>
              <a href="/" target="_blank" rel="noopener noreferrer" class="scriptura-quick-btn" title="Open live public website" aria-label="Open live public website">↗ Open Live Site</a>
            </div>
          </div>

          <!-- 8. CORE SITE PAGES -->
          <div class="scriptura-section-head">
            <h2 class="scriptura-section-title">SITE PAGES</h2>
          </div>
          <div class="scriptura-grid-4">
            <!-- Home -->
            <div class="scriptura-card featured">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">🏠</div>
                <div>
                  <div class="scriptura-card-name">Home</div>
                  <p class="scriptura-card-desc">Manage homepage announcements, featured content and highlights.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/home/index" class="scriptura-card-link" title="Open Home page editor">Edit Page &rarr;</a>
                <a href="/" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <!-- About Us -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">ℹ️</div>
                <div>
                  <div class="scriptura-card-name">About Us</div>
                  <p class="scriptura-card-desc">Manage mission statement, historical narrative and leadership.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/about/index" class="scriptura-card-link" title="Open About Us page editor">Edit Page &rarr;</a>
                <a href="/about" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <!-- Contact -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">📞</div>
                <div>
                  <div class="scriptura-card-name">Contact</div>
                  <p class="scriptura-card-desc">Manage contact information, office hours and inquiry channels.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/contact/index" class="scriptura-card-link" title="Open Contact page editor">Edit Page &rarr;</a>
                <a href="/contact" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <!-- Seminars & Zoom -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">💻</div>
                <div>
                  <div class="scriptura-card-name">Seminars & Zoom</div>
                  <p class="scriptura-card-desc">Manage seminar schedules, topics and webinar access details.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/zoomInfo/index" class="scriptura-card-link" title="Open Seminars & Zoom editor">Edit Page &rarr;</a>
                <a href="/zoom-info" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>
          </div>

          <!-- 9. CONTENT LIBRARY -->
          <div class="scriptura-section-head">
            <h2 class="scriptura-section-title">CONTENT LIBRARY</h2>
          </div>
          <div class="scriptura-grid-3">
            <!-- Books -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">📚</div>
                <div>
                  <div class="scriptura-card-name">Books</div>
                  <p class="scriptura-card-desc">Theological books and academic publications.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/book/~" class="scriptura-card-link">View Books &rarr;</a>
                <a href="#/collections/new/book" class="scriptura-card-action-btn">+ Add Book</a>
              </div>
            </div>

            <!-- Bible Lessons -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">📖</div>
                <div>
                  <div class="scriptura-card-name">Bible Lessons</div>
                  <p class="scriptura-card-desc">Expository studies and teaching materials.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/lesson/~" class="scriptura-card-link">View Lessons &rarr;</a>
                <a href="#/collections/new/lesson" class="scriptura-card-action-btn">+ Add Lesson</a>
              </div>
            </div>

            <!-- Scripture References -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">📜</div>
                <div>
                  <div class="scriptura-card-name">Scripture References</div>
                  <p class="scriptura-card-desc">Cross-references, verses and study notes.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/bibleReference/~" class="scriptura-card-link">View References &rarr;</a>
                <a href="#/collections/new/bibleReference" class="scriptura-card-action-btn">+ Add Reference</a>
              </div>
            </div>

            <!-- Video Lectures -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">🎥</div>
                <div>
                  <div class="scriptura-card-name">Video Lectures</div>
                  <p class="scriptura-card-desc">Recorded theological and academic lectures.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/video/~" class="scriptura-card-link">View Videos &rarr;</a>
                <a href="#/collections/new/video" class="scriptura-card-action-btn">+ Add Video</a>
              </div>
            </div>

            <!-- Sacred Images -->
            <div class="scriptura-card">
              <div class="scriptura-card-top">
                <div class="scriptura-card-icon">🖼️</div>
                <div>
                  <div class="scriptura-card-name">Sacred Images</div>
                  <p class="scriptura-card-desc">Historical photographs, manuscripts and sacred art.</p>
                </div>
              </div>
              <div class="scriptura-card-footer">
                <a href="#/collections/bibleImage/~" class="scriptura-card-link">View Images &rarr;</a>
                <a href="#/collections/new/bibleImage" class="scriptura-card-action-btn">+ Add Image</a>
              </div>
            </div>
          </div>

          <!-- 10. DIRECTORY SETTINGS -->
          <div class="scriptura-section-head">
            <h2 class="scriptura-section-title">DIRECTORY SETTINGS</h2>
            <p class="scriptura-section-explainer">
              These settings control the headings, descriptions and presentation of the public directory pages.
            </p>
          </div>
          <div class="scriptura-grid-4">
            <div class="scriptura-card">
              <div class="scriptura-card-name">Books Directory</div>
              <p class="scriptura-card-desc">Header, description and search settings on /books.</p>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/books/index" class="scriptura-card-link">Edit Settings &rarr;</a>
                <a href="/books" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <div class="scriptura-card">
              <div class="scriptura-card-name">Lessons Directory</div>
              <p class="scriptura-card-desc">Headline and introductory copy on /lessons.</p>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/lessons/index" class="scriptura-card-link">Edit Settings &rarr;</a>
                <a href="/lessons" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <div class="scriptura-card">
              <div class="scriptura-card-name">References Directory</div>
              <p class="scriptura-card-desc">Scripture search overview and banner on /references.</p>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/references/index" class="scriptura-card-link">Edit Settings &rarr;</a>
                <a href="/references" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <div class="scriptura-card">
              <div class="scriptura-card-name">Videos Directory</div>
              <p class="scriptura-card-desc">Lecture catalog header and copy on /videos.</p>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/videos/index" class="scriptura-card-link">Edit Settings &rarr;</a>
                <a href="/videos" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>

            <div class="scriptura-card">
              <div class="scriptura-card-name">Images Directory</div>
              <p class="scriptura-card-desc">Exhibition gallery banner and copy on /images.</p>
              <div class="scriptura-card-footer">
                <a href="#/collections/edit/images/index" class="scriptura-card-link">Edit Settings &rarr;</a>
                <a href="/images" target="_blank" rel="noopener noreferrer" class="scriptura-card-action-btn">View Live</a>
              </div>
            </div>
          </div>

          <!-- 11. EDITORIAL GUIDANCE -->
          <div class="scriptura-guide-card">
            <div class="scriptura-guide-title">
              📜 Editorial Guidelines
            </div>
            <div class="scriptura-guide-grid">
              <div>
                <div class="scriptura-guide-item-title">Content Quality</div>
                <p class="scriptura-guide-item-text">Keep titles clear and descriptive.</p>
              </div>
              <div>
                <div class="scriptura-guide-item-title">Theological Accuracy</div>
                <p class="scriptura-guide-item-text">Verify scripture references, authorship and publication details before publishing.</p>
              </div>
              <div>
                <div class="scriptura-guide-item-title">Media</div>
                <p class="scriptura-guide-item-text">Use appropriately sized images and meaningful alt text.</p>
              </div>
              <div>
                <div class="scriptura-guide-item-title">Links</div>
                <p class="scriptura-guide-item-text">Verify external URLs before publishing.</p>
              </div>
            </div>
          </div>
        `;

        pageContainer.appendChild(dashboardEl);
      }
    }
  }

  function injectAddPlaylistButton() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#/collections/video') || hash.includes('/new') || hash.includes('.md')) {
      return;
    }

    const allButtons = Array.from(document.querySelectorAll('a, button'));
    const addFileBtn = allButtons.find((el) => {
      const text = el.textContent || '';
      const href = (el as HTMLAnchorElement).href || '';
      return /add file/i.test(text) || href.includes('/collections/video/new');
    });

    if (!addFileBtn || !addFileBtn.parentElement) return;
    if (document.getElementById('tina-add-playlist-btn')) return;

    const btnContainer = addFileBtn.parentElement;
    const playlistBtn = document.createElement('button');
    playlistBtn.id = 'tina-add-playlist-btn';
    playlistBtn.type = 'button';
    playlistBtn.innerHTML = `
      <svg style="width: 14px; height: 14px; fill: currentColor; margin-right: 6px; display: inline-block; vertical-align: -2px;" viewBox="0 0 24 24">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
      </svg>
      Add Playlist
    `;
    playlistBtn.title = 'Import all videos from a YouTube Playlist';
    playlistBtn.style.cssText = `
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: #1d4b8a;
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 6px;
      border: 1px solid #163b6c;
      cursor: pointer;
      margin-right: 8px;
      box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      transition: background-color 0.15s ease, transform 0.1s ease;
    `;

    playlistBtn.addEventListener('mouseenter', () => {
      playlistBtn.style.backgroundColor = '#163b6c';
    });
    playlistBtn.addEventListener('mouseleave', () => {
      playlistBtn.style.backgroundColor = '#1d4b8a';
    });

    playlistBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openPlaylistImportModal();
    });

    btnContainer.insertBefore(playlistBtn, addFileBtn);
  }

  function openPlaylistImportModal() {
    if (document.getElementById('tina-playlist-import-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'tina-playlist-import-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: inherit;
      box-sizing: border-box;
    `;

    modal.innerHTML = `
      <div style="
        background: #ffffff;
        border-radius: 12px;
        max-width: 520px;
        width: 100%;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        border: 1px solid #cbd5e1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      ">
        <div style="
          background: linear-gradient(135deg, #0e2646 0%, #163b6c 100%);
          padding: 20px 24px;
          color: #ffffff;
          position: relative;
          border-bottom: 2px solid #c8a46a;
        ">
          <h3 style="margin: 0 0 4px 0; font-size: 18px; font-weight: 700; color: #ffffff; display: flex; align-items: center; gap: 8px;">
            <span>▶</span> Import YouTube Playlist
          </h3>
          <p style="margin: 0; font-size: 12px; color: #dfbe87; line-height: 1.4;">
            Automatically creates a dedicated folder for this playlist and generates all video records inside it.
          </p>
          <button id="close-playlist-modal-btn" type="button" style="
            position: absolute;
            top: 18px;
            right: 20px;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: #ffffff;
            font-size: 18px;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">✕</button>
        </div>

        <div style="padding: 24px; box-sizing: border-box;">
          <form id="playlist-import-form" style="display: flex; flex-direction: column; gap: 16px; margin: 0;">
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                YouTube Playlist Link <span style="color: #e11d48;">*</span>
              </label>
              <input
                type="url"
                id="playlist-url-input"
                required
                placeholder="https://www.youtube.com/playlist?list=PL..."
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                "
              />
              <span style="display: block; font-size: 11px; color: #64748b; margin-top: 4px;">
                Paste the public playlist link from the YouTube channel.
              </span>
            </div>

            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                Playlist Name <span style="font-weight: 400; color: #64748b;">(Optional)</span>
              </label>
              <input
                type="text"
                id="playlist-name-input"
                placeholder="Leave blank to use the YouTube playlist title"
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                "
              />
            </div>

            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                Language <span style="font-weight: 400; color: #64748b;">(Optional)</span>
              </label>
              <input
                type="text"
                list="playlist-modal-languages-list"
                id="playlist-lang-input"
                placeholder="Select suggestion or type any language (e.g. Nepali, Kannada...)"
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                  background: #ffffff;
                "
              />
              <datalist id="playlist-modal-languages-list">
                <option value="Nepali">
                <option value="Kannada">
                <option value="English">
                <option value="Tamil">
                <option value="Telugu">
                <option value="Hindi">
                <option value="Malayalam">
              </datalist>
              <span style="display: block; font-size: 11px; color: #64748b; margin-top: 4px;">
                Select from suggestions or type any custom language. Leave blank to auto-detect from title.
              </span>
            </div>

            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                Biblical Genre <span style="font-weight: 400; color: #64748b;">(Optional)</span>
              </label>
              <input
                type="text"
                list="playlist-modal-genres-list"
                id="playlist-genre-input"
                placeholder="e.g. Gospels, Prophecy, Wisdom, Epistles, Devotional..."
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                  background: #ffffff;
                "
              />
              <datalist id="playlist-modal-genres-list">
                <option value="Epistles">
                <option value="Gospels">
                <option value="Law">
                <option value="Poetry &amp; Wisdom">
                <option value="Prophecy">
              </datalist>
            </div>

            <div id="playlist-import-status" style="display: none; padding: 12px; border-radius: 6px; font-size: 13px; line-height: 1.4;"></div>

            <div style="display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-top: 8px;">
              <button
                type="button"
                id="cancel-playlist-modal-btn"
                style="
                  padding: 9px 16px;
                  font-size: 13px;
                  font-weight: 500;
                  color: #475569;
                  background: #f1f5f9;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  cursor: pointer;
                "
              >
                Cancel
              </button>
              <button
                type="submit"
                id="submit-playlist-modal-btn"
                style="
                  padding: 9px 18px;
                  font-size: 13px;
                  font-weight: 600;
                  color: #ffffff;
                  background: #1d4b8a;
                  border: 1px solid #163b6c;
                  border-radius: 6px;
                  cursor: pointer;
                  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
                "
              >
                Import Playlist 🚀
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.querySelector('#close-playlist-modal-btn')?.addEventListener('click', closeModal);
    modal.querySelector('#cancel-playlist-modal-btn')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    const form = modal.querySelector('#playlist-import-form') as HTMLFormElement;
    populateGenreDatalist(modal.querySelector('#playlist-modal-genres-list'));
    const urlInput = modal.querySelector('#playlist-url-input') as HTMLInputElement;
    const nameInput = modal.querySelector('#playlist-name-input') as HTMLInputElement;
    const langInput = modal.querySelector('#playlist-lang-input') as HTMLInputElement;
    const genreInput = modal.querySelector('#playlist-genre-input') as HTMLInputElement;
    const submitBtn = modal.querySelector('#submit-playlist-modal-btn') as HTMLButtonElement;
    const cancelBtn = modal.querySelector('#cancel-playlist-modal-btn') as HTMLButtonElement;
    const statusDiv = modal.querySelector('#playlist-import-status') as HTMLDivElement;

    const resetControls = () => {
      submitBtn.disabled = false;
      cancelBtn.disabled = false;
      urlInput.disabled = false;
      nameInput.disabled = false;
      langInput.disabled = false;
      genreInput.disabled = false;
      submitBtn.textContent = 'Try Again';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const playlistUrl = urlInput.value.trim();
      const playlistName = nameInput.value.trim();
      const language = langInput.value.trim();
      const genre = genreInput.value.trim();

      if (!playlistUrl) return;

      submitBtn.disabled = true;
      cancelBtn.disabled = true;
      urlInput.disabled = true;
      nameInput.disabled = true;
      langInput.disabled = true;
      genreInput.disabled = true;
      submitBtn.textContent = 'Importing... ⏳';

      statusDiv.style.display = 'block';
      statusDiv.style.backgroundColor = '#eff6ff';
      statusDiv.style.color = '#1d4ed8';
      statusDiv.style.border = '1px solid #bfdbfe';
      statusDiv.textContent = 'Connecting to YouTube and fetching playlist videos...';

      try {
        const hasTinaApi = Boolean(activeCms?.api?.tina);
        const res = await fetch('/api/youtube/playlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ playlistUrl, playlistName, language, genre, parseOnly: hasTinaApi }),
        });
        const data = await res.json();

        if (!data.success) {
          statusDiv.style.backgroundColor = '#fef2f2';
          statusDiv.style.color = '#b91c1c';
          statusDiv.style.border = '1px solid #fecaca';
          statusDiv.textContent = `❌ Error: ${data.error || 'Failed to import playlist'}`;
          resetControls();
          return;
        }

        let savedCount = data.importedCount || 0;

        if (hasTinaApi && Array.isArray(data.videos)) {
          await assertTinaAuthenticated();
          statusDiv.textContent = `Found ${data.videos.length} videos. Ensuring playlist & speaker records...`;

          await saveDocumentViaTina(
            'series',
            `${data.seriesSlug}.md`,
            {
              title: data.playlistName,
              description: `Lectures and videos from the ${data.playlistName} playlist.`,
            },
            { skipIfExists: true }
          );

          await saveDocumentViaTina(
            'speaker',
            'jesus-loves-ministry.md',
            {
              title: 'Jesus Loves Ministry',
              role: 'Biblical Teaching Ministry',
              bio: 'Proclaiming the Gospel and biblical truth through scripture lessons, teachings, and video lectures.',
            },
            { skipIfExists: true }
          );

          if (data.genreSlug && data.genreName) {
            await saveDocumentViaTina(
              'genre',
              `${data.genreSlug}.md`,
              {
                title: data.genreName,
                description: `Biblical resources and video lectures tagged under ${data.genreName}.`,
              },
              { skipIfExists: true }
            );
          }

          savedCount = 0;
          for (let i = 0; i < data.videos.length; i++) {
            const v = data.videos[i];
            statusDiv.textContent = `Saving video ${i + 1} of ${data.videos.length} to TinaCMS: ${v.title}`;
            await saveDocumentViaTina('video', v.relativePath, {
              title: v.title,
              series: data.seriesRelPath,
              ...(v.genre ? { genre: v.genre } : {}),
              speaker: data.speakerRelPath,
              scripture: v.scripture || 'Scripture Study',
              duration: v.duration || '0:00',
              recordedDate: v.recordedDate,
              description: v.description || v.title,
              thumbnail: v.thumbnail,
              videoUrl: v.videoUrl,
              ...(v.language ? { language: v.language } : {}),
              body: buildRichTextAst(
                v.title,
                `Video presentation from the ${data.playlistName} playlist.`
              ),
            });
            savedCount++;
          }
        }

        statusDiv.style.backgroundColor = '#f0fdf4';
        statusDiv.style.color = '#15803d';
        statusDiv.style.border = '1px solid #bbf7d0';
        statusDiv.textContent = `🎉 Success! Saved playlist folder "${data.folder || data.playlistName}" with ${savedCount} videos. Opening folder...`;

        setTimeout(() => {
          closeModal();
          if (data.folder) {
            window.location.hash = `#/collections/video/~/${data.folder}`;
          }
          window.location.reload();
        }, 1200);
      } catch (err: any) {
        statusDiv.style.backgroundColor = '#fef2f2';
        statusDiv.style.color = '#b91c1c';
        statusDiv.style.border = '1px solid #fecaca';
        statusDiv.textContent = `❌ Error: ${err?.message || 'Could not save videos to TinaCMS'}`;
        resetControls();
      }
    });
  }

  async function populateGenreDatalist(datalistEl: HTMLDataListElement | Element | null) {
    if (!datalistEl || !activeCms?.api?.tina?.request) return;
    try {
      const res = await activeCms.api.tina.request(
        `query { genreConnection(first: 100) { edges { node { title } } } }`,
        { variables: {} }
      );
      const titles: string[] = Array.from(
        new Set(
          (res?.genreConnection?.edges || [])
            .map((e: any) => String(e?.node?.title || '').trim())
            .filter(Boolean)
        )
      ).sort() as string[];
      if (titles.length > 0) {
        datalistEl.innerHTML = '';
        titles.forEach((t) => {
          const opt = document.createElement('option');
          opt.value = t;
          datalistEl.appendChild(opt);
        });
      }
    } catch {
      // Keep default options if offline or unauthenticated
    }
  }

  function buildRichTextAst(heading: string, paragraph: string) {
    return {
      type: 'root',
      children: [
        {
          type: 'h2',
          children: [{ type: 'text', text: heading }],
        },
        {
          type: 'p',
          children: [{ type: 'text', text: paragraph }],
        },
      ],
    };
  }

  async function assertTinaAuthenticated() {
    const tinaApi = activeCms?.api?.tina;
    if (!tinaApi) {
      throw new Error('TinaCMS API is not ready yet. Please refresh and try again.');
    }
    if (typeof tinaApi.authProvider?.isAuthenticated === 'function') {
      const authed = await tinaApi.authProvider.isAuthenticated();
      if (!authed) {
        throw new Error('Your TinaCMS session is not authenticated. Please sign in and try again.');
      }
    }
    return tinaApi;
  }

  async function saveDocumentViaTina(
    collectionName: string,
    relativePath: string,
    rawValues: Record<string, any>,
    options: { skipIfExists?: boolean } = {}
  ) {
    const tinaApi = activeCms?.api?.tina;
    if (!tinaApi) {
      throw new Error('TinaCMS API is not initialized.');
    }

    const CREATE_DOCUMENT_GQL = `
      mutation($collection: String!, $relativePath: String!, $params: DocumentMutation!) {
        createDocument(
          collection: $collection,
          relativePath: $relativePath,
          params: $params
        ) {
          __typename
        }
      }
    `;
    const UPDATE_DOCUMENT_GQL = `
      mutation($collection: String!, $relativePath: String!, $params: DocumentUpdateMutation!) {
        updateDocument(
          collection: $collection,
          relativePath: $relativePath,
          params: $params
        ) {
          __typename
        }
      }
    `;

    const params = tinaApi.schema?.transformPayload
      ? tinaApi.schema.transformPayload(collectionName, {
          _collection: collectionName,
          ...rawValues,
        })
      : { [collectionName]: rawValues };

    try {
      await tinaApi.request(CREATE_DOCUMENT_GQL, {
        variables: {
          collection: collectionName,
          relativePath,
          params,
        },
      });
    } catch (err: any) {
      const msg = String(err?.message || err || '');
      if (/already exists/i.test(msg)) {
        if (options.skipIfExists) return;
        await tinaApi.request(UPDATE_DOCUMENT_GQL, {
          variables: {
            collection: collectionName,
            relativePath,
            params,
          },
        });
      } else {
        throw err;
      }
    }
  }

  function injectImportDriveFolderButton() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#/collections/lesson') || hash.includes('/new') || hash.includes('.md')) {
      return;
    }

    const allButtons = Array.from(document.querySelectorAll('a, button'));
    const addFileBtn = allButtons.find((el) => {
      const text = el.textContent || '';
      const href = (el as HTMLAnchorElement).href || '';
      return /add file/i.test(text) || href.includes('/collections/lesson/new');
    });

    if (!addFileBtn || !addFileBtn.parentElement) return;
    if (document.getElementById('tina-import-drive-btn')) return;

    const btnContainer = addFileBtn.parentElement;
    const driveBtn = document.createElement('button');
    driveBtn.id = 'tina-import-drive-btn';
    driveBtn.type = 'button';
    driveBtn.innerHTML = `
      <svg style="width: 14px; height: 14px; fill: currentColor; margin-right: 6px; display: inline-block; vertical-align: -2px;" viewBox="0 0 24 24">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
      </svg>
      Import Drive Folder
    `;
    driveBtn.title = 'Import all PDF lessons from a Google Drive folder';
    driveBtn.style.cssText = `
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: #1d4b8a;
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 6px;
      border: 1px solid #163b6c;
      cursor: pointer;
      margin-right: 8px;
      box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      transition: background-color 0.15s ease, transform 0.1s ease;
    `;

    driveBtn.addEventListener('mouseenter', () => {
      driveBtn.style.backgroundColor = '#163b6c';
    });
    driveBtn.addEventListener('mouseleave', () => {
      driveBtn.style.backgroundColor = '#1d4b8a';
    });

    driveBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openDriveImportModal();
    });

    btnContainer.insertBefore(driveBtn, addFileBtn);
  }

  function openDriveImportModal() {
    if (document.getElementById('tina-drive-import-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'tina-drive-import-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: inherit;
      box-sizing: border-box;
    `;

    modal.innerHTML = `
      <div style="
        background: #ffffff;
        border-radius: 12px;
        max-width: 520px;
        width: 100%;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        border: 1px solid #cbd5e1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      ">
        <div style="
          background: linear-gradient(135deg, #0e2646 0%, #163b6c 100%);
          padding: 20px 24px;
          color: #ffffff;
          position: relative;
          border-bottom: 2px solid #c8a46a;
        ">
          <h3 style="margin: 0 0 4px 0; font-size: 18px; font-weight: 700; color: #ffffff; display: flex; align-items: center; gap: 8px;">
            <span>📄</span> Import Google Drive PDF / Folder
          </h3>
          <p style="margin: 0; font-size: 12px; color: #dfbe87; line-height: 1.4;">
            Paste a Drive folder link (imports all PDFs) or a single Google Drive PDF link. Automatically creates .mdx files &amp; optionally uploads to R2.
          </p>
          <button id="close-drive-modal-btn" type="button" style="
            position: absolute;
            top: 18px;
            right: 20px;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: #ffffff;
            font-size: 18px;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          ">✕</button>
        </div>

        <div style="padding: 24px; box-sizing: border-box;">
          <form id="drive-import-form" style="display: flex; flex-direction: column; gap: 16px; margin: 0;">
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                Google Drive Folder or PDF File Link <span style="color: #e11d48;">*</span>
              </label>
              <input
                type="url"
                id="drive-url-input"
                required
                placeholder="https://drive.google.com/drive/folders/... or https://drive.google.com/file/d/.../view"
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                "
              />
              <span style="display: block; font-size: 11px; color: #64748b; margin-top: 4px;">
                Folder or file sharing must be set to "Anyone with the link" (Viewer).
              </span>
            </div>

            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                Folder / Series Name <span style="font-weight: 400; color: #64748b;">(Optional)</span>
              </label>
              <input
                type="text"
                id="drive-name-input"
                placeholder="Leave blank to use the Google Drive folder name"
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                "
              />
            </div>

            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                Language <span style="font-weight: 400; color: #64748b;">(Optional)</span>
              </label>
              <input
                type="text"
                list="drive-modal-languages-list"
                id="drive-lang-input"
                placeholder="Select suggestion or type any language (e.g. Kannada, Nepali...)"
                style="
                  width: 100%;
                  padding: 10px 12px;
                  font-size: 13px;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  box-sizing: border-box;
                  outline: none;
                  background: #ffffff;
                "
              />
              <datalist id="drive-modal-languages-list">
                <option value="Nepali">
                <option value="Kannada">
                <option value="English">
                <option value="Tamil">
                <option value="Telugu">
                <option value="Hindi">
                <option value="Malayalam">
              </datalist>
              <span style="display: block; font-size: 11px; color: #64748b; margin-top: 4px;">
                Select from suggestions or type any custom language. Leave blank to auto-detect from folder or title.
              </span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                  Division / Series <span style="font-weight: 400; color: #64748b;">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="drive-division-input"
                  placeholder="e.g. Daily Manna, Pentateuch..."
                  style="
                    width: 100%;
                    padding: 10px 12px;
                    font-size: 13px;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    box-sizing: border-box;
                    outline: none;
                  "
                />
              </div>
              <div>
                <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
                  Biblical Genre <span style="font-weight: 400; color: #64748b;">(Optional)</span>
                </label>
                <input
                  type="text"
                  list="drive-modal-genres-list"
                  id="drive-genre-input"
                  placeholder="e.g. Gospels, Prophecy..."
                  style="
                    width: 100%;
                    padding: 10px 12px;
                    font-size: 13px;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    box-sizing: border-box;
                    outline: none;
                    background: #ffffff;
                  "
                />
                <datalist id="drive-modal-genres-list">
                  <option value="Epistles">
                  <option value="Gospels">
                  <option value="Law">
                  <option value="Poetry &amp; Wisdom">
                  <option value="Prophecy">
                </datalist>
              </div>
            </div>

            <div id="drive-import-status" style="display: none; padding: 12px; border-radius: 6px; font-size: 13px; line-height: 1.4;"></div>

            <div style="display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-top: 8px;">
              <button
                type="button"
                id="cancel-drive-modal-btn"
                style="
                  padding: 9px 16px;
                  font-size: 13px;
                  font-weight: 500;
                  color: #475569;
                  background: #f1f5f9;
                  border: 1px solid #cbd5e1;
                  border-radius: 6px;
                  cursor: pointer;
                "
              >
                Cancel
              </button>
              <button
                type="submit"
                id="submit-drive-modal-btn"
                style="
                  padding: 9px 18px;
                  font-size: 13px;
                  font-weight: 600;
                  color: #ffffff;
                  background: #1d4b8a;
                  border: 1px solid #163b6c;
                  border-radius: 6px;
                  cursor: pointer;
                  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
                "
              >
                Import PDF(s) 🚀
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.querySelector('#close-drive-modal-btn')?.addEventListener('click', closeModal);
    modal.querySelector('#cancel-drive-modal-btn')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    const form = modal.querySelector('#drive-import-form') as HTMLFormElement;
    populateGenreDatalist(modal.querySelector('#drive-modal-genres-list'));
    const urlInput = modal.querySelector('#drive-url-input') as HTMLInputElement;
    const nameInput = modal.querySelector('#drive-name-input') as HTMLInputElement;
    const langInput = modal.querySelector('#drive-lang-input') as HTMLInputElement;
    const divisionInput = modal.querySelector('#drive-division-input') as HTMLInputElement;
    const genreInput = modal.querySelector('#drive-genre-input') as HTMLInputElement;
    const submitBtn = modal.querySelector('#submit-drive-modal-btn') as HTMLButtonElement;
    const cancelBtn = modal.querySelector('#cancel-drive-modal-btn') as HTMLButtonElement;
    const statusDiv = modal.querySelector('#drive-import-status') as HTMLDivElement;

    const resetControls = () => {
      submitBtn.disabled = false;
      cancelBtn.disabled = false;
      urlInput.disabled = false;
      nameInput.disabled = false;
      langInput.disabled = false;
      divisionInput.disabled = false;
      genreInput.disabled = false;
      submitBtn.textContent = 'Try Again';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const folderUrl = urlInput.value.trim();
      const folderName = nameInput.value.trim();
      const language = langInput.value.trim();
      const divisionName = divisionInput.value.trim();
      const genre = genreInput.value.trim();

      if (!folderUrl) return;

      submitBtn.disabled = true;
      cancelBtn.disabled = true;
      urlInput.disabled = true;
      nameInput.disabled = true;
      langInput.disabled = true;
      divisionInput.disabled = true;
      genreInput.disabled = true;
      submitBtn.textContent = 'Importing... ⏳';

      statusDiv.style.display = 'block';
      statusDiv.style.backgroundColor = '#eff6ff';
      statusDiv.style.color = '#1d4ed8';
      statusDiv.style.border = '1px solid #bfdbfe';
      statusDiv.textContent = 'Scanning Google Drive link and extracting PDF(s)...';

      try {
        const hasTinaApi = Boolean(activeCms?.api?.tina);
        const res = await fetch('/api/drive/folder', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            folderUrl,
            folderName,
            language,
            divisionName,
            genre,
            parseOnly: hasTinaApi,
          }),
        });
        const data = await res.json();

        if (!data.success) {
          statusDiv.style.backgroundColor = '#fef2f2';
          statusDiv.style.color = '#b91c1c';
          statusDiv.style.border = '1px solid #fecaca';
          statusDiv.textContent = `❌ Error: ${data.error || 'Failed to import Drive folder'}`;
          resetControls();
          return;
        }

        let savedCount = data.importedCount || 0;

        if (hasTinaApi && Array.isArray(data.lessons)) {
          await assertTinaAuthenticated();
          statusDiv.textContent = `Found ${data.lessons.length} PDFs. Checking Cloudflare R2 & creating division record...`;

          let r2Configured = false;
          try {
            const r2CheckRes = await fetch('/api/r2/presign');
            if (r2CheckRes.ok) {
              const r2Check = await r2CheckRes.json();
              r2Configured = Boolean(r2Check?.configured);
            }
          } catch {
            // Non-blocking fallback
          }

          await saveDocumentViaTina(
            'division',
            `${data.divisionSlug}.md`,
            {
              title: data.divisionTitle || data.folderName,
              description: `Bible lesson PDFs from ${data.folderName}.`,
            },
            { skipIfExists: true }
          );

          if (data.genreSlug && data.genreName) {
            await saveDocumentViaTina(
              'genre',
              `${data.genreSlug}.md`,
              {
                title: data.genreName,
                description: `Biblical resources and lessons tagged under ${data.genreName}.`,
              },
              { skipIfExists: true }
            );
          }

          savedCount = 0;
          let r2MirroredCount = 0;
          for (let i = 0; i < data.lessons.length; i++) {
            const item = data.lessons[i];
            let effectivePdfUrl = item.pdfUrl;

            if (r2Configured && item.id) {
              statusDiv.textContent = `Uploading PDF ${i + 1} of ${data.lessons.length} to Cloudflare R2: ${item.title}...`;
              try {
                const mirrorRes = await fetch('/api/r2/mirror-drive', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    driveFileId: item.id,
                    folder: data.folder,
                    filename: `${item.title}.pdf`,
                  }),
                });
                const mirrorData = await mirrorRes.json();
                if (mirrorRes.ok && mirrorData?.pdfUrl) {
                  effectivePdfUrl = mirrorData.pdfUrl;
                  if (mirrorData.mirrored) r2MirroredCount++;
                }
              } catch {
                // Keep Google Drive link fallback if a single file transfer fails
              }
            }

            statusDiv.textContent = `Saving lesson ${i + 1} of ${data.lessons.length} to TinaCMS: ${item.title}`;
            await saveDocumentViaTina('lesson', item.relativePath, {
              title: item.title,
              ...(item.language ? { language: item.language } : {}),
              division: data.divisionRelPath,
              ...(item.genre ? { genre: item.genre } : {}),
              teacher: item.teacher || 'Jesus Loves Ministry',
              description: item.description,
              publishedDate: item.publishedDate,
              pdfUrl: effectivePdfUrl,
              content: buildRichTextAst(
                item.title,
                `Study notes PDF from ${data.folderName}${item.language ? ` (${item.language})` : ''}. Use the Read Lesson or Download PDF button to open the full document.`
              ),
            });
            savedCount++;
          }

          statusDiv.style.backgroundColor = '#f0fdf4';
          statusDiv.style.color = '#15803d';
          statusDiv.style.border = '1px solid #bbf7d0';
          statusDiv.textContent = r2Configured
            ? `🎉 Success! Saved folder "${data.folder}" with ${savedCount} PDF lessons (${r2MirroredCount} stored in Cloudflare R2). Opening folder...`
            : `🎉 Success! Saved folder "${data.folder}" with ${savedCount} PDF lessons. Opening folder...`;

          setTimeout(() => {
            closeModal();
            if (data.folder) {
              window.location.hash = `#/collections/lesson/~/${data.folder}`;
            }
            window.location.reload();
          }, 1200);
          return;
        }

        statusDiv.style.backgroundColor = '#f0fdf4';
        statusDiv.style.color = '#15803d';
        statusDiv.style.border = '1px solid #bbf7d0';
        statusDiv.textContent = `🎉 Success! Created folder "${data.folder}" with ${savedCount} PDF lessons. Opening folder...`;

        setTimeout(() => {
          closeModal();
          if (data.folder) {
            window.location.hash = `#/collections/lesson/~/${data.folder}`;
          }
          window.location.reload();
        }, 1200);
      } catch (err: any) {
        statusDiv.style.backgroundColor = '#fef2f2';
        statusDiv.style.color = '#b91c1c';
        statusDiv.style.border = '1px solid #fecaca';
        statusDiv.textContent = `❌ Error: ${err?.message || 'Could not save lessons to TinaCMS'}`;
        resetControls();
      }
    });
  }

  const FOLDER_COLLECTIONS: Record<
    string,
    { label: string; connection: string; linkedCollection: string; linkedLabel: string }
  > = {
    lesson: {
      label: 'Bible Lessons',
      connection: 'lessonConnection',
      linkedCollection: 'division',
      linkedLabel: 'Biblical Division',
    },
    video: {
      label: 'Video Lectures',
      connection: 'videoConnection',
      linkedCollection: 'series',
      linkedLabel: 'Playlist',
    },
    bibleImage: {
      label: 'Sacred Images',
      connection: 'bibleImageConnection',
      linkedCollection: 'imageCategory',
      linkedLabel: 'Image Category',
    },
  };

  function slugifyFolderSegment(input: string): string {
    return input
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
  }

  async function listFolderRelativePaths(
    tinaApi: any,
    connection: string,
    folderPrefix: string
  ): Promise<{ matchingPaths: string[]; allPaths: Set<string> }> {
    const LIST_GQL = `
      query($first: Float, $after: String) {
        ${connection}(first: $first, after: $after) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              _sys {
                relativePath
              }
            }
          }
        }
      }
    `;

    const cleanPrefix = folderPrefix.replace(/^\/+|\/+$/g, '');
    const allPaths = new Set<string>();
    const matchingPaths: string[] = [];
    let after: string | undefined = undefined;
    let hasNextPage = true;
    let safety = 0;

    while (hasNextPage && safety < 50) {
      const res: any = await tinaApi.request(LIST_GQL, {
        variables: { first: 100, ...(after ? { after } : {}) },
      });
      const conn = res?.[connection];
      const edges = conn?.edges || [];
      for (const edge of edges) {
        const rel = String(edge?.node?._sys?.relativePath || '').replace(/^\/+/, '');
        if (!rel) continue;
        if (!allPaths.has(rel)) {
          allPaths.add(rel);
          if (rel.startsWith(`${cleanPrefix}/`)) {
            matchingPaths.push(rel);
          }
        }
      }
      hasNextPage = Boolean(conn?.pageInfo?.hasNextPage);
      after = conn?.pageInfo?.endCursor || undefined;
      safety++;
    }

    return { matchingPaths, allPaths };
  }

  function getActiveFolderCollection(): { collection: string; subfolder: string } | null {
    const hash = window.location.hash || '';
    const match = hash.match(/^#\/collections\/(lesson|video|bibleImage)(?:\/~(?:\/(.*))?)?$/);
    if (!match) return null;
    const collection = match[1];
    const rawSub = match[2] || '';
    if (!rawSub || rawSub.includes('/new') || /\.(md|mdx|json)$/i.test(rawSub)) {
      if (rawSub && (rawSub.includes('/new') || /\.(md|mdx|json)$/i.test(rawSub))) {
        return null;
      }
    }
    let subfolder = '';
    try {
      subfolder = decodeURIComponent(rawSub).replace(/^\/+|\/+$/g, '');
    } catch {
      subfolder = rawSub.replace(/^\/+|\/+$/g, '');
    }
    return { collection, subfolder };
  }

  function injectFolderActionControls() {
    const ctx = getActiveFolderCollection();
    const existingDelBarBtn = document.getElementById('tina-delete-current-folder-btn');
    const existingRenameBarBtn = document.getElementById('tina-rename-current-folder-btn');

    if (!ctx) {
      if (existingDelBarBtn) existingDelBarBtn.remove();
      if (existingRenameBarBtn) existingRenameBarBtn.remove();
      return;
    }

    const { collection, subfolder } = ctx;

    // 1. Inside-folder top bar "Rename Folder" & "Delete This Folder" buttons
    if (subfolder) {
      const allButtons = Array.from(document.querySelectorAll('a, button'));
      const addFileBtn = allButtons.find((el) => {
        const text = el.textContent?.trim() || '';
        return text === 'Add File' || text.includes('Add File');
      });
      if (addFileBtn && addFileBtn.parentElement) {
        if (!existingRenameBarBtn) {
          const renameBtn = document.createElement('button');
          renameBtn.id = 'tina-rename-current-folder-btn';
          renameBtn.type = 'button';
          renameBtn.dataset.folderPath = subfolder;
          renameBtn.textContent = 'Rename Folder';
          renameBtn.title = `Rename folder "${subfolder}"`;
          renameBtn.style.cssText = `
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background-color: #ffffff;
            color: #163b6c;
            font-size: 13px;
            font-weight: 600;
            padding: 7px 14px;
            border-radius: 6px;
            border: 1px solid #94a3b8;
            cursor: pointer;
            margin-right: 8px;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            transition: background-color 0.15s ease;
          `;
          renameBtn.addEventListener('mouseenter', () => {
            renameBtn.style.backgroundColor = '#f1f5f9';
          });
          renameBtn.addEventListener('mouseleave', () => {
            renameBtn.style.backgroundColor = '#ffffff';
          });
          renameBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const active = getActiveFolderCollection();
            if (active && active.subfolder) {
              openRenameFolderModal(active.collection, active.subfolder);
            }
          });
          addFileBtn.parentElement.insertBefore(renameBtn, addFileBtn);
        } else {
          existingRenameBarBtn.dataset.folderPath = subfolder;
        }

        if (!existingDelBarBtn) {
          const delBtn = document.createElement('button');
          delBtn.id = 'tina-delete-current-folder-btn';
          delBtn.type = 'button';
          delBtn.dataset.folderPath = subfolder;
          delBtn.textContent = 'Delete This Folder';
          delBtn.title = `Delete folder "${subfolder}" and all files inside it`;
          delBtn.style.cssText = `
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background-color: #dc2626;
            color: #ffffff;
            font-size: 13px;
            font-weight: 600;
            padding: 7px 14px;
            border-radius: 6px;
            border: 1px solid #b91c1c;
            cursor: pointer;
            margin-right: 8px;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            transition: background-color 0.15s ease;
          `;
          delBtn.addEventListener('mouseenter', () => {
            delBtn.style.backgroundColor = '#b91c1c';
          });
          delBtn.addEventListener('mouseleave', () => {
            delBtn.style.backgroundColor = '#dc2626';
          });
          delBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const active = getActiveFolderCollection();
            if (active && active.subfolder) {
              openDeleteFolderModal(active.collection, active.subfolder);
            }
          });
          addFileBtn.parentElement.insertBefore(delBtn, addFileBtn);
        } else {
          existingDelBarBtn.dataset.folderPath = subfolder;
        }
      }
    } else {
      if (existingDelBarBtn) existingDelBarBtn.remove();
      if (existingRenameBarBtn) existingRenameBarBtn.remove();
    }

    // 2. Per-row "Rename" & "Delete" buttons on folder rows in the file table
    const rows = Array.from(document.querySelectorAll('table tbody tr'));
    rows.forEach((tr) => {
      if (tr.querySelector('.scriptura-folder-actions')) return;

      const cells = Array.from(tr.querySelectorAll('td'));
      if (cells.length === 0) return;

      const extCell = cells.find((td) => {
        const txt = (td.textContent || '').trim();
        return txt.startsWith('/') && !/\.(md|mdx|json)$/i.test(txt);
      });

      const anchor = tr.querySelector('a[href*="#/collections/"]') as HTMLAnchorElement | null;
      const href = anchor?.getAttribute('href') || '';
      const hrefFolderMatch = href.match(
        new RegExp(`^#/collections/${collection}/~/([^?#]+)$`)
      );
      const isFileLink = /\.(md|mdx|json)$/i.test(href);

      let folderPath = '';
      if (hrefFolderMatch && !isFileLink) {
        try {
          folderPath = decodeURIComponent(hrefFolderMatch[1]).replace(/^\/+|\/+$/g, '');
        } catch {
          folderPath = hrefFolderMatch[1].replace(/^\/+|\/+$/g, '');
        }
      } else if (extCell) {
        const extText = (extCell.textContent || '').trim().replace(/^\/+|\/+$/g, '');
        if (extText) {
          folderPath = subfolder ? `${subfolder}/${extText}` : extText;
        }
      }

      if (!folderPath) return;

      const targetCell = cells[cells.length - 1];
      const actionWrap = document.createElement('span');
      actionWrap.className = 'scriptura-folder-actions';
      actionWrap.style.cssText = 'display: inline-flex; align-items: center; gap: 6px;';

      const rowRenameBtn = document.createElement('button');
      rowRenameBtn.type = 'button';
      rowRenameBtn.textContent = 'Rename';
      rowRenameBtn.title = `Rename folder "${folderPath}"`;
      rowRenameBtn.style.cssText = `
        display: inline-flex;
        align-items: center;
        padding: 4px 10px;
        font-size: 12px;
        font-weight: 600;
        color: #163b6c;
        background: #f8fafc;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        cursor: pointer;
        transition: background-color 0.15s ease, color 0.15s ease;
      `;
      rowRenameBtn.addEventListener('mouseenter', () => {
        rowRenameBtn.style.backgroundColor = '#163b6c';
        rowRenameBtn.style.color = '#ffffff';
      });
      rowRenameBtn.addEventListener('mouseleave', () => {
        rowRenameBtn.style.backgroundColor = '#f8fafc';
        rowRenameBtn.style.color = '#163b6c';
      });
      rowRenameBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openRenameFolderModal(collection, folderPath);
      });

      const rowDelBtn = document.createElement('button');
      rowDelBtn.type = 'button';
      rowDelBtn.className = 'scriptura-delete-folder-btn';
      rowDelBtn.textContent = 'Delete';
      rowDelBtn.title = `Delete entire folder "${folderPath}"`;
      rowDelBtn.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        font-size: 12px;
        font-weight: 600;
        color: #dc2626;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 6px;
        cursor: pointer;
        transition: background-color 0.15s ease, color 0.15s ease;
      `;
      rowDelBtn.addEventListener('mouseenter', () => {
        rowDelBtn.style.backgroundColor = '#dc2626';
        rowDelBtn.style.color = '#ffffff';
      });
      rowDelBtn.addEventListener('mouseleave', () => {
        rowDelBtn.style.backgroundColor = '#fef2f2';
        rowDelBtn.style.color = '#dc2626';
      });
      rowDelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openDeleteFolderModal(collection, folderPath);
      });

      actionWrap.appendChild(rowRenameBtn);
      actionWrap.appendChild(rowDelBtn);
      targetCell.style.textAlign = 'right';
      targetCell.appendChild(actionWrap);
    });
  }

  async function openRenameFolderModal(collection: string, folderPath: string) {
    if (document.getElementById('tina-rename-folder-modal')) return;

    const meta = FOLDER_COLLECTIONS[collection] || {
      label: collection,
      connection: `${collection}Connection`,
      linkedCollection: 'division',
      linkedLabel: 'Linked Category',
    };
    const cleanPrefix = folderPath.replace(/^\/+|\/+$/g, '');
    const pathParts = cleanPrefix.split('/');
    const oldLeaf = pathParts[pathParts.length - 1];
    const parentPrefix = pathParts.slice(0, -1).join('/');

    const modal = document.createElement('div');
    modal.id = 'tina-rename-folder-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: inherit;
      box-sizing: border-box;
    `;

    modal.innerHTML = `
      <div style="
        background: #ffffff;
        border-radius: 12px;
        max-width: 520px;
        width: 100%;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        border: 1px solid #cbd5e1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      ">
        <div style="
          background: linear-gradient(135deg, #0e2646 0%, #163b6c 100%);
          padding: 18px 24px;
          color: #ffffff;
          position: relative;
          border-bottom: 2px solid #c8a46a;
        ">
          <h3 style="margin: 0 0 4px 0; font-size: 18px; font-weight: 700; color: #ffffff;">
            Rename Folder
          </h3>
          <p style="margin: 0; font-size: 12px; color: #dfbe87; line-height: 1.4;">
            Collection: ${meta.label} &bull; Current: <strong>${cleanPrefix}</strong>
          </p>
          <button id="close-rename-folder-btn" type="button" style="
            position: absolute;
            top: 16px;
            right: 18px;
            background: rgba(255, 255, 255, 0.15);
            border: none;
            color: #ffffff;
            font-size: 16px;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            cursor: pointer;
          ">✕</button>
        </div>

        <form id="rename-folder-form" style="padding: 22px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; margin: 0;">
          <div id="rename-folder-summary" style="font-size: 13px; color: #334155; line-height: 1.5; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px;">
            Scanning <strong>${meta.label}</strong> for files inside <code>${cleanPrefix}/</code>...
          </div>

          <div>
            <label style="display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px;">
              New Folder Name <span style="color: #e11d48;">*</span>
            </label>
            <input
              type="text"
              id="rename-folder-name-input"
              required
              value="${oldLeaf}"
              placeholder="e.g. Kannada Foundation Class"
              style="
                width: 100%;
                padding: 10px 12px;
                font-size: 13px;
                border: 1px solid #cbd5e1;
                border-radius: 6px;
                box-sizing: border-box;
                outline: none;
              "
            />
            <span id="rename-folder-slug-preview" style="display: block; font-size: 11px; color: #64748b; margin-top: 4px;">
              New path: <code>${cleanPrefix}/</code>
            </span>
          </div>

          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; display: flex; flex-direction: column; gap: 8px;">
            <label style="display: flex; align-items: flex-start; gap: 8px; font-size: 12px; color: #1e293b; font-weight: 600; cursor: pointer;">
              <input type="checkbox" id="rename-linked-title-cb" checked style="margin-top: 2px; cursor: pointer;" />
              <span>Also update matching ${meta.linkedLabel} display title on website</span>
            </label>
            <input
              type="text"
              id="rename-linked-title-input"
              placeholder="Display title on website (e.g. Kannada Foundation Class)"
              style="
                width: 100%;
                padding: 8px 10px;
                font-size: 12px;
                border: 1px solid #cbd5e1;
                border-radius: 6px;
                box-sizing: border-box;
                outline: none;
                background: #ffffff;
              "
            />
          </div>

          <div id="rename-folder-status" style="display: none; padding: 11px 12px; border-radius: 6px; font-size: 13px; line-height: 1.4;"></div>

          <div style="display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-top: 4px;">
            <button type="button" id="cancel-rename-folder-btn" style="
              padding: 8px 16px;
              font-size: 13px;
              font-weight: 500;
              color: #475569;
              background: #f1f5f9;
              border: 1px solid #cbd5e1;
              border-radius: 6px;
              cursor: pointer;
            ">Cancel</button>
            <button type="submit" id="submit-rename-folder-btn" disabled style="
              padding: 8px 18px;
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
              background: #163b6c;
              border: 1px solid #0e2646;
              border-radius: 6px;
              cursor: not-allowed;
              opacity: 0.5;
            ">Rename Folder</button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    const form = modal.querySelector('#rename-folder-form') as HTMLFormElement;
    const closeBtn = modal.querySelector('#close-rename-folder-btn') as HTMLButtonElement;
    const cancelBtn = modal.querySelector('#cancel-rename-folder-btn') as HTMLButtonElement;
    const submitBtn = modal.querySelector('#submit-rename-folder-btn') as HTMLButtonElement;
    const nameInput = modal.querySelector('#rename-folder-name-input') as HTMLInputElement;
    const slugPreview = modal.querySelector('#rename-folder-slug-preview') as HTMLSpanElement;
    const linkedCb = modal.querySelector('#rename-linked-title-cb') as HTMLInputElement;
    const linkedInput = modal.querySelector('#rename-linked-title-input') as HTMLInputElement;
    const summaryEl = modal.querySelector('#rename-folder-summary') as HTMLDivElement;
    const statusDiv = modal.querySelector('#rename-folder-status') as HTMLDivElement;

    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal && !submitBtn.disabled) closeModal();
    });

    linkedCb.addEventListener('change', () => {
      linkedInput.disabled = !linkedCb.checked;
      linkedInput.style.opacity = linkedCb.checked ? '1' : '0.6';
    });

    let matchingPaths: string[] = [];
    let allPaths = new Set<string>();
    let linkedTitleTouched = false;

    linkedInput.addEventListener('input', () => {
      linkedTitleTouched = true;
    });

    const updatePreview = () => {
      const leafSlug = slugifyFolderSegment(nameInput.value);
      const nextPath = parentPrefix ? `${parentPrefix}/${leafSlug}` : leafSlug;
      slugPreview.innerHTML = leafSlug
        ? `New path: <code>${nextPath}/</code>`
        : `<span style="color:#dc2626;">Enter a valid folder name (letters/numbers).</span>`;
      if (!linkedTitleTouched) {
        linkedInput.value = nameInput.value.trim();
      }
      const isDifferent = Boolean(leafSlug && nextPath !== cleanPrefix);
      const ready = isDifferent && matchingPaths.length > 0;
      submitBtn.disabled = !ready;
      submitBtn.style.opacity = ready ? '1' : '0.5';
      submitBtn.style.cursor = ready ? 'pointer' : 'not-allowed';
    };

    nameInput.addEventListener('input', updatePreview);

    try {
      const tinaApi = await assertTinaAuthenticated();
      const scan = await listFolderRelativePaths(tinaApi, meta.connection, cleanPrefix);
      matchingPaths = scan.matchingPaths;
      allPaths = scan.allPaths;

      if (matchingPaths.length === 0) {
        summaryEl.innerHTML = `No documents found inside <code>${cleanPrefix}/</code> to rename.`;
        cancelBtn.textContent = 'Close';
        return;
      }

      summaryEl.innerHTML = `Ready to rename <code>${cleanPrefix}/</code> (<strong>${matchingPaths.length}</strong> file${matchingPaths.length === 1 ? '' : 's'}).`;
      updatePreview();
    } catch (err: any) {
      summaryEl.style.backgroundColor = '#fef2f2';
      summaryEl.style.borderColor = '#fecaca';
      summaryEl.style.color = '#b91c1c';
      summaryEl.textContent = `Error scanning folder: ${err?.message || 'Unable to query TinaCMS.'}`;
      cancelBtn.textContent = 'Close';
      return;
    }

    const GET_DOC_GQL_BY_COLLECTION: Record<string, string> = {
      lesson: `
        query($relativePath: String!) {
          lesson(relativePath: $relativePath) {
            title
            language
            book
            chapters
            division { ... on Document { _sys { relativePath } } }
            genre { ... on Document { _sys { relativePath } } }
            difficulty
            readTime
            teacher
            description
            publishedDate
            pdfFile
            pdfUrl
            image
            featured
            featuredPosition
            content
          }
        }
      `,
      video: `
        query($relativePath: String!) {
          video(relativePath: $relativePath) {
            title
            series { ... on Document { _sys { relativePath } } }
            genre { ... on Document { _sys { relativePath } } }
            language
            speaker { ... on Document { _sys { relativePath } } }
            scripture
            duration
            recordedDate
            description
            thumbnail
            videoUrl
            featured
            featuredPosition
            body
          }
        }
      `,
      bibleImage: `
        query($relativePath: String!) {
          bibleImage(relativePath: $relativePath) {
            title
            language
            category { ... on Document { _sys { relativePath } } }
            scripture
            description
            image
            date
            citation
            dateAdded
            featured
            body
          }
        }
      `,
    };

    const DELETE_DOC_GQL = `
      mutation($collection: String!, $relativePath: String!) {
        deleteDocument(collection: $collection, relativePath: $relativePath) {
          __typename
        }
      }
    `;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const leafSlug = slugifyFolderSegment(nameInput.value);
      const targetFolderPath = parentPrefix ? `${parentPrefix}/${leafSlug}` : leafSlug;
      if (!leafSlug || targetFolderPath === cleanPrefix || matchingPaths.length === 0) return;

      // Collision guard
      const collisions = matchingPaths.filter((rel) => {
        const newRel = `${targetFolderPath}/${rel.slice(cleanPrefix.length + 1)}`;
        return allPaths.has(newRel);
      });
      if (collisions.length > 0) {
        statusDiv.style.display = 'block';
        statusDiv.style.backgroundColor = '#fef2f2';
        statusDiv.style.color = '#b91c1c';
        statusDiv.style.border = '1px solid #fecaca';
        statusDiv.textContent = `Cannot rename: destination "${targetFolderPath}/" already contains conflicting file(s), e.g. ${collisions[0]}.`;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'wait';
      cancelBtn.disabled = true;
      nameInput.disabled = true;
      linkedCb.disabled = true;
      linkedInput.disabled = true;

      statusDiv.style.display = 'block';
      statusDiv.style.backgroundColor = '#eff6ff';
      statusDiv.style.color = '#1d4ed8';
      statusDiv.style.border = '1px solid #bfdbfe';

      try {
        const tinaApi = await assertTinaAuthenticated();
        const docQuery = GET_DOC_GQL_BY_COLLECTION[collection];
        const discoveredLinkedPaths = new Set<string>();
        let movedCount = 0;

        for (let i = 0; i < matchingPaths.length; i++) {
          const oldRel = matchingPaths[i];
          const newRel = `${targetFolderPath}/${oldRel.slice(cleanPrefix.length + 1)}`;
          statusDiv.textContent = `Moving ${i + 1} of ${matchingPaths.length}: ${oldRel} → ${newRel}`;

          const docRes: any = await tinaApi.request(docQuery, {
            variables: { relativePath: oldRel },
          });
          const rawDoc = docRes?.[collection];
          if (!rawDoc) {
            throw new Error(`Could not read document "${oldRel}" from TinaCMS.`);
          }

          const cleanValues: Record<string, any> = {};
          for (const [k, v] of Object.entries(rawDoc)) {
            if (v === null || v === undefined || k === '__typename') continue;
            if (typeof v === 'object' && !Array.isArray(v) && (v as any)?._sys?.relativePath) {
              const refRel = `content/${
                collection === 'lesson'
                  ? k === 'division'
                    ? 'bible-divisions'
                    : 'bible-genres'
                  : collection === 'video'
                    ? k === 'series'
                      ? 'video-series'
                      : k === 'speaker'
                        ? 'speakers'
                        : 'bible-genres'
                    : 'image-categories'
              }/${(v as any)._sys.relativePath}`;
              cleanValues[k] = refRel;
              if (
                (collection === 'lesson' && k === 'division') ||
                (collection === 'video' && k === 'series') ||
                (collection === 'bibleImage' && k === 'category')
              ) {
                discoveredLinkedPaths.add((v as any)._sys.relativePath);
              }
            } else {
              cleanValues[k] = v;
            }
          }

          await saveDocumentViaTina(collection, newRel, cleanValues);
          await tinaApi.request(DELETE_DOC_GQL, {
            variables: { collection, relativePath: oldRel },
          });
          movedCount++;
        }

        // Optional linked Division / Playlist / Category display title update
        const newDisplayTitle = linkedInput.value.trim();
        if (linkedCb.checked && newDisplayTitle) {
          const candidateTaxPaths = Array.from(discoveredLinkedPaths);
          if (candidateTaxPaths.length === 0) {
            candidateTaxPaths.push(`${oldLeaf}.md`);
          }
          for (const taxRel of candidateTaxPaths) {
            try {
              const UPDATE_TAX_GQL = `
                mutation($collection: String!, $relativePath: String!, $params: DocumentUpdateMutation!) {
                  updateDocument(collection: $collection, relativePath: $relativePath, params: $params) {
                    __typename
                  }
                }
              `;
              const taxParams = tinaApi.schema?.transformPayload
                ? tinaApi.schema.transformPayload(meta.linkedCollection, {
                    _collection: meta.linkedCollection,
                    title: newDisplayTitle,
                  })
                : { [meta.linkedCollection]: { title: newDisplayTitle } };
              await tinaApi.request(UPDATE_TAX_GQL, {
                variables: {
                  collection: meta.linkedCollection,
                  relativePath: taxRel,
                  params: taxParams,
                },
              });
            } catch {
              // Non-blocking if linked document wasn't found
            }
          }
        }

        statusDiv.style.backgroundColor = '#f0fdf4';
        statusDiv.style.color = '#15803d';
        statusDiv.style.border = '1px solid #bbf7d0';
        statusDiv.textContent = `Renamed folder to "${targetFolderPath}" (${movedCount} file${movedCount === 1 ? '' : 's'} moved). Opening renamed folder...`;

        setTimeout(() => {
          closeModal();
          window.location.hash = `#/collections/${collection}/~/${targetFolderPath}`;
          window.location.reload();
        }, 1100);
      } catch (err: any) {
        statusDiv.style.backgroundColor = '#fef2f2';
        statusDiv.style.color = '#b91c1c';
        statusDiv.style.border = '1px solid #fecaca';
        statusDiv.textContent = `Error: ${err?.message || 'Failed while renaming folder.'}`;
        cancelBtn.disabled = false;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        nameInput.disabled = false;
        linkedCb.disabled = false;
        linkedInput.disabled = !linkedCb.checked;
      }
    });
  }

  async function openDeleteFolderModal(collection: string, folderPath: string) {
    if (document.getElementById('tina-delete-folder-modal')) return;

    const meta = FOLDER_COLLECTIONS[collection] || {
      label: collection,
      connection: `${collection}Connection`,
    };
    const cleanPrefix = folderPath.replace(/^\/+|\/+$/g, '');

    const modal = document.createElement('div');
    modal.id = 'tina-delete-folder-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: inherit;
      box-sizing: border-box;
    `;

    modal.innerHTML = `
      <div style="
        background: #ffffff;
        border-radius: 12px;
        max-width: 500px;
        width: 100%;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        border: 1px solid #cbd5e1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      ">
        <div style="
          background: linear-gradient(135deg, #7f1d1d 0%, #b91c1c 100%);
          padding: 18px 24px;
          color: #ffffff;
          position: relative;
          border-bottom: 2px solid #fca5a5;
        ">
          <h3 style="margin: 0 0 4px 0; font-size: 18px; font-weight: 700; color: #ffffff;">
            Delete Entire Folder
          </h3>
          <p style="margin: 0; font-size: 12px; color: #fee2e2; line-height: 1.4;">
            Collection: ${meta.label} &bull; Folder: <strong>${cleanPrefix}</strong>
          </p>
          <button id="close-delete-folder-btn" type="button" style="
            position: absolute;
            top: 16px;
            right: 18px;
            background: rgba(255, 255, 255, 0.15);
            border: none;
            color: #ffffff;
            font-size: 16px;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            cursor: pointer;
          ">✕</button>
        </div>

        <div style="padding: 22px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px;">
          <div id="delete-folder-summary" style="font-size: 13px; color: #334155; line-height: 1.5; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px;">
            Scanning <strong>${meta.label}</strong> for files inside <code>${cleanPrefix}/</code>...
          </div>

          <label id="delete-folder-confirm-wrap" style="display: none; align-items: flex-start; gap: 8px; font-size: 13px; color: #1e293b; cursor: pointer;">
            <input type="checkbox" id="delete-folder-confirm-cb" style="margin-top: 3px; cursor: pointer;" />
            <span id="delete-folder-confirm-label">I understand this will permanently delete all files inside this folder.</span>
          </label>

          <div id="delete-folder-status" style="display: none; padding: 11px 12px; border-radius: 6px; font-size: 13px; line-height: 1.4;"></div>

          <div style="display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-top: 4px;">
            <button type="button" id="cancel-delete-folder-btn" style="
              padding: 8px 16px;
              font-size: 13px;
              font-weight: 500;
              color: #475569;
              background: #f1f5f9;
              border: 1px solid #cbd5e1;
              border-radius: 6px;
              cursor: pointer;
            ">Cancel</button>
            <button type="button" id="submit-delete-folder-btn" disabled style="
              padding: 8px 18px;
              font-size: 13px;
              font-weight: 600;
              color: #ffffff;
              background: #dc2626;
              border: 1px solid #b91c1c;
              border-radius: 6px;
              cursor: not-allowed;
              opacity: 0.5;
            ">Delete Folder</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    const closeBtn = modal.querySelector('#close-delete-folder-btn') as HTMLButtonElement;
    const cancelBtn = modal.querySelector('#cancel-delete-folder-btn') as HTMLButtonElement;
    const submitBtn = modal.querySelector('#submit-delete-folder-btn') as HTMLButtonElement;
    const summaryEl = modal.querySelector('#delete-folder-summary') as HTMLDivElement;
    const confirmWrap = modal.querySelector('#delete-folder-confirm-wrap') as HTMLLabelElement;
    const confirmCb = modal.querySelector('#delete-folder-confirm-cb') as HTMLInputElement;
    const confirmLabel = modal.querySelector('#delete-folder-confirm-label') as HTMLSpanElement;
    const statusDiv = modal.querySelector('#delete-folder-status') as HTMLDivElement;

    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal && !submitBtn.disabled) closeModal();
    });

    confirmCb.addEventListener('change', () => {
      submitBtn.disabled = !confirmCb.checked;
      submitBtn.style.opacity = confirmCb.checked ? '1' : '0.5';
      submitBtn.style.cursor = confirmCb.checked ? 'pointer' : 'not-allowed';
    });

    let matchingPaths: string[] = [];

    try {
      const tinaApi = await assertTinaAuthenticated();
      const scan = await listFolderRelativePaths(tinaApi, meta.connection, cleanPrefix);
      matchingPaths = scan.matchingPaths;

      if (matchingPaths.length === 0) {
        summaryEl.innerHTML = `No documents found inside <code>${cleanPrefix}/</code>. If this folder was already deleted or only contains empty placeholders, it may clear on refresh.`;
        cancelBtn.textContent = 'Close';
        return;
      }

      summaryEl.innerHTML = `Found <strong>${matchingPaths.length}</strong> file${matchingPaths.length === 1 ? '' : 's'} inside <code>${cleanPrefix}/</code>.`;
      confirmLabel.textContent = `I understand this will permanently delete all ${matchingPaths.length} file${matchingPaths.length === 1 ? '' : 's'} inside "${cleanPrefix}".`;
      confirmWrap.style.display = 'flex';
      submitBtn.textContent = `Delete ${matchingPaths.length} File${matchingPaths.length === 1 ? '' : 's'}`;
    } catch (err: any) {
      summaryEl.style.backgroundColor = '#fef2f2';
      summaryEl.style.borderColor = '#fecaca';
      summaryEl.style.color = '#b91c1c';
      summaryEl.textContent = `Error scanning folder: ${err?.message || 'Unable to query TinaCMS.'}`;
      cancelBtn.textContent = 'Close';
      return;
    }

    submitBtn.addEventListener('click', async () => {
      if (!confirmCb.checked || matchingPaths.length === 0) return;

      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'wait';
      cancelBtn.disabled = true;
      confirmCb.disabled = true;

      statusDiv.style.display = 'block';
      statusDiv.style.backgroundColor = '#eff6ff';
      statusDiv.style.color = '#1d4ed8';
      statusDiv.style.border = '1px solid #bfdbfe';

      const DELETE_DOCUMENT_GQL = `
        mutation($collection: String!, $relativePath: String!) {
          deleteDocument(collection: $collection, relativePath: $relativePath) {
            __typename
          }
        }
      `;

      try {
        const tinaApi = await assertTinaAuthenticated();
        let deletedCount = 0;

        for (let i = 0; i < matchingPaths.length; i++) {
          const relPath = matchingPaths[i];
          statusDiv.textContent = `Deleting ${i + 1} of ${matchingPaths.length}: ${relPath}`;
          await tinaApi.request(DELETE_DOCUMENT_GQL, {
            variables: {
              collection,
              relativePath: relPath,
            },
          });
          deletedCount++;
        }

        statusDiv.style.backgroundColor = '#f0fdf4';
        statusDiv.style.color = '#15803d';
        statusDiv.style.border = '1px solid #bbf7d0';
        statusDiv.textContent = `Deleted ${deletedCount} file${deletedCount === 1 ? '' : 's'} from "${cleanPrefix}". Refreshing...`;

        const parentParts = cleanPrefix.split('/');
        parentParts.pop();
        const parentHash =
          parentParts.length > 0
            ? `#/collections/${collection}/~/${parentParts.join('/')}`
            : `#/collections/${collection}/~`;

        setTimeout(() => {
          closeModal();
          window.location.hash = parentHash;
          window.location.reload();
        }, 1000);
      } catch (err: any) {
        statusDiv.style.backgroundColor = '#fef2f2';
        statusDiv.style.color = '#b91c1c';
        statusDiv.style.border = '1px solid #fecaca';
        statusDiv.textContent = `Error: ${err?.message || 'Failed while deleting folder files.'}`;
        cancelBtn.disabled = false;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
      }
    });
  }

  function checkUI() {
    injectMobileBarAndOverlay();
    injectSidebarHeader();
    injectSidebarCategories();
    renderCustomDashboard();
    injectAddPlaylistButton();
    injectImportDriveFolderButton();
    injectFolderActionControls();
  }

  let checkUiTimer: ReturnType<typeof setTimeout> | null = null;
  function scheduleCheckUI() {
    if (checkUiTimer) clearTimeout(checkUiTimer);
    checkUiTimer = setTimeout(() => {
      checkUiTimer = null;
      checkUI();
    }, 150);
  }

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDrawer();
    }
  });

  window.addEventListener("hashchange", function () {
    if (window.location.hash !== "#/" && window.location.hash !== "" && window.location.hash !== "#") {
      const cd = document.getElementById("scriptura-custom-dashboard");
      if (cd) cd.remove();
    }
    setTimeout(checkUI, 50);
    setTimeout(checkUI, 200);
    setTimeout(checkUI, 500);
  });

  const observer = new MutationObserver(function () {
    scheduleCheckUI();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      observer.observe(document.body, { childList: true, subtree: true });
      checkUI();
    });
  } else {
    observer.observe(document.body, { childList: true, subtree: true });
    checkUI();
  }
}

let activeCms: any = null;

export function nextFreeScriptureDay(): number {
  try {
    const forms: any[] = activeCms?.state?.forms ?? [];
    const form = forms.find(({ tinaForm }) => tinaForm?.values?.scriptureOfTheDay)?.tinaForm;
    const entries: any[] = form?.values?.scriptureOfTheDay?.dailyVerses ?? [];
    const used = new Set(entries.map((entry) => Number(entry?.day)).filter(Boolean));
    for (let day = 1; day <= 31; day++) if (!used.has(day)) return day;
  } catch {
    // Fall through to default
  }
  return 1;
}

export const scripturaCmsCallback = (cms: any) => {
  activeCms = cms;
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    setupAdminEnhancements();
  }
  return cms;
};
