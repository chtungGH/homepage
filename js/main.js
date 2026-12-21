/**
 * 智柏數位教育 (Smart Cypress Digital Education) — 互動腳本
 */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.SITE_CONFIG || {
    lineId: '@787ubyzm',
    googleFormUrl: 'https://docs.google.com/forms/'
  };

  // 1. Navbar 滾動陰影與手機版選單切換
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 12) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. 滾動進場動畫 (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // 3. 保留預留：全站線上表單已統一導向 contact.html#booking

  // 4. 動態渲染課程分類 OVAL 與課程卡片 (courses.html)
  const filterTabsContainer = document.getElementById('courseFilterTabs');
  const courseGrid = document.getElementById('courseGrid');

  if (filterTabsContainer && courseGrid && window.COURSE_CATEGORIES && window.COURSE_ITEMS) {
    const enabledCategories = window.COURSE_CATEGORIES.filter((cat) => cat.enabled);
    const enabledCategoryIds = new Set(enabledCategories.map((c) => c.id));
    const enabledCourses = window.COURSE_ITEMS.filter(
      (item) => item.enabled && enabledCategoryIds.has(item.category)
    );

    let currentFilter = 'all';

    const renderTabs = () => {
      filterTabsContainer.innerHTML = enabledCategories
        .map(
          (cat) => `
          <button type="button" class="filter-btn ${cat.id === currentFilter ? 'active' : ''}" data-filter="${cat.id}">
            ${cat.label}
          </button>
        `
        )
        .join('');

      filterTabsContainer.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentFilter = btn.getAttribute('data-filter') || 'all';
          renderTabs();
          renderCourses();
        });
      });
    };

    const renderCourses = () => {
      // 點擊「四大特色」時，於下方顯示四大特色詳細卡片
      if (currentFilter === 'features' && window.LEARNING_FEATURES) {
        courseGrid.innerHTML = window.LEARNING_FEATURES.map((featItem) => {
          const tagClass = featItem.tagType === 'sage' ? 'new' : featItem.tagType;
          const featuresHtml = (featItem.features || [])
            .map(
              (feat) => `
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${feat}</span>
              </li>
            `
            )
            .join('');

          return `
            <article class="card product-card course-item" data-category="features">
              <div>
                <span class="product-tag ${tagClass}">${featItem.tag}</span>
                <h2 class="card-title">${featItem.num}、${featItem.title}</h2>
                <p class="card-text">${featItem.description}</p>
                <ul class="product-list">${featuresHtml}</ul>
              </div>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="contact.html#booking" class="btn btn-primary btn-sm">填寫線上表單預約體驗</a>
                <a href="https://line.me/R/ti/p/${config.lineId}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">LINE 洽詢</a>
              </div>
            </article>
          `;
        }).join('');
        return;
      }

      const visibleCourses =
        currentFilter === 'all'
          ? enabledCourses
          : enabledCourses.filter((item) => item.category === currentFilter);

      if (visibleCourses.length === 0) {
        courseGrid.innerHTML = `
          <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 48px 24px;">
            <h3 class="card-title">此學科課程籌備中</h3>
            <p class="card-text" style="margin-bottom: 18px;">我們正用心製作更完善的數位學習內容，歡迎填寫線上表單預約通知！</p>
            <a href="contact.html#booking" class="btn btn-primary btn-sm">填寫線上表單預約通知</a>
          </div>
        `;
        return;
      }

      courseGrid.innerHTML = visibleCourses
        .map((item) => {
          const tagClass = item.tagType === 'sage' ? 'new' : item.tagType;
          const featuresHtml = (item.features || [])
            .map(
              (feat) => `
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${feat}</span>
              </li>
            `
            )
            .join('');

          const actionsHtml = item.isFree
            ? item.externalUrl
              ? `
                <div style="display:flex; gap:12px; flex-wrap:wrap;">
                  <a href="${item.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sage btn-sm">立即開啟互動工具</a>
                  <a href="https://line.me/R/ti/p/${config.lineId}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">LINE 洽詢</a>
                </div>
              `
              : `
                <div style="display:flex; gap:12px; flex-wrap:wrap;">
                  <a href="contact.html#booking" class="btn btn-sage btn-sm">填寫線上表單索取／體驗</a>
                  <a href="https://line.me/R/ti/p/${config.lineId}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">LINE 洽詢</a>
                </div>
              `
            : `
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="contact.html#booking" class="btn btn-primary btn-sm">填寫線上表單預約體驗</a>
                <a href="https://line.me/R/ti/p/${config.lineId}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">LINE 洽詢</a>
              </div>
            `;

          return `
            <article class="card product-card course-item" data-category="${item.category}">
              <div>
                <span class="product-tag ${tagClass}">${item.tag}</span>
                <h2 class="card-title">${item.title}</h2>
                <p class="card-text">${item.description}</p>
                <ul class="product-list">${featuresHtml}</ul>
              </div>
              ${actionsHtml}
            </article>
          `;
        })
        .join('');

      bindCopyLineButtons();
    };

    renderTabs();
    renderCourses();
  }

  // 5. FAQ 手風琴展開/收合 (faq.html)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => other.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // 6. 聯絡與預約體驗表單處理 (contact.html -> 寫入 Google 試算表)
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const parentName = document.getElementById('parentName')?.value.trim() || '家長';
      const contactInfo = document.getElementById('contactInfo')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const grade = document.getElementById('grade')?.value || '';
      const interest = document.getElementById('interest')?.value || '課程諮詢';
      const message = document.getElementById('message')?.value.trim() || '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '資料傳送中…';
      }

      // 若已設定 Google Apps Script Web App 網址，背景送出寫入 Google 試算表
      if (config.googleSheetWebhookUrl) {
        try {
          await fetch(config.googleSheetWebhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              parentName,
              contactInfo,
              email,
              grade,
              interest,
              message
            })
          });
        } catch (err) {
          console.error('寫入試算表時發生錯誤：', err);
        }
      }

      const successNameEl = document.getElementById('successName');
      const successCourseEl = document.getElementById('successCourse');
      if (successNameEl) successNameEl.textContent = parentName;
      if (successCourseEl) successCourseEl.textContent = interest;

      formSuccess.classList.add('show');
      contactForm.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '送出預約諮詢申請';
      }
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // 7. 一鍵複製 LINE ID 按鈕
  function bindCopyLineButtons() {
    document.querySelectorAll('[data-copy-line]').forEach((btn) => {
      if (btn.dataset.boundCopy === 'true') return;
      btn.dataset.boundCopy = 'true';
      btn.addEventListener('click', async () => {
        const lineId = config.lineId || '@787ubyzm';
        try {
          await navigator.clipboard.writeText(lineId);
          const originalText = btn.textContent;
          btn.textContent = `已複製 ${lineId}！`;
          setTimeout(() => {
            btn.textContent = originalText;
          }, 2200);
        } catch {
          alert(`LINE 官方帳號 ID：${lineId}`);
        }
      });
    });
  }

  bindCopyLineButtons();
});
