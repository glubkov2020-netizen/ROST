(function () {
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const set = (sel, value, asHtml = false) => {
        const el = $(sel);
        if (!el) return;
        if (asHtml) el.innerHTML = value;
        else el.textContent = value;
    };

    const page = () => (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';

    // Дешёвый хэш для отсечения лишних рендеров
    const cheapHash = (d) => {
        try {
            return [
                d.hero?.title, d.hero?.text, d.about?.title,
                d.directions?.items?.length, d.services?.items?.length,
                d.process?.steps?.length, d.faq?.items?.length,
                d.reviewsPage?.items?.length, d.journalPage?.items?.length,
                d.marquee?.items?.join('|') || '',
                d.audience?.items?.length, d.guarantees?.items?.length,
                d.site?.email, d.site?.telegram,
                d.aboutPage?.title, d.documentsPage?.title
            ].join('§');
        } catch (e) { return String(Math.random()); }
    };

    let lastHash = '';

    // ========== ОБЩИЕ БЛОКИ ==========
    const renderHeader = () => {
        $$('.logo__text').forEach(el => { el.innerHTML = 'Абсолем<span> ПроРост</span>'; });
    };

    const renderFooterContacts = (d) => {
        const tg = document.querySelector('.footer-contact-tg');
        const wa = document.querySelector('.footer-contact-wa');
        const em = document.querySelector('.footer-contact-email');
        if (tg && d.site?.telegram) tg.href = d.site.telegram;
        if (wa && d.site?.whatsapp) wa.href = d.site.whatsapp;
        if (em && d.site?.email) { em.href = `mailto:${d.site.email}`; em.textContent = d.site.email; }
    };

    // ========== ГЛАВНАЯ ==========
    const renderHero = (d) => {
        if (!$('#hero')) return;
        const h = d.hero || {};
        set('#hero .hero__eyebrow', h.eyebrow || '');
        set('#hero .hero__title', h.title || '', true);
        set('#hero .hero__text', h.text || '');
        const actions = $$('#hero .hero__actions .btn');
        if (actions[0]) actions[0].innerHTML = `${esc(h.primaryBtn || '')} <span class="btn__arrow">→</span>`;
        if (actions[1]) actions[1].textContent = h.secondaryBtn || '';
        const badges = $('#hero .hero__badges');
        if (badges) badges.innerHTML = (h.badges || []).map(b => `<span>${esc(b)}</span>`).join('');
        const photo = $('#hero .hero__photo');
        if (photo && h.photo) { photo.src = h.photo; photo.alt = 'Образовательный консультант'; }
        set('#hero .hero__card-label', h.cardLabel || '');
        set('#hero .hero__card-title', h.cardTitle || '');
        set('#hero .hero__card-text', h.cardText || '');
    };

    const renderMarquee = (d) => {
        const track = document.getElementById('marqueeTrack');
        if (!track) return;
        const items = (d.marquee && d.marquee.items) || [];
        if (!items.length) { track.innerHTML = ''; return; }
        const build = () => items.map(t => `<span>${esc(t)}</span>`).join('');
        track.innerHTML = build() + build();
    };

    const renderAbout = (d) => {
        if (!$('#about')) return;
        set('#about .section__eyebrow', d.about?.eyebrow || '');
        set('#about .section__title', d.about?.title || '');
        const text = $('#about .about__text');
        if (text) text.innerHTML = (d.about?.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('');
        const stats = $('#about .about__stats');
        if (stats) stats.innerHTML = (d.about?.stats || []).map(s => `
            <div class="stat">
                <span class="stat__num">${esc(s.num)}</span>
                <span class="stat__label">${esc(s.label)}</span>
            </div>
        `).join('');
    };

    const renderAudience = (d) => {
        const root = document.querySelector('[data-audience]');
        if (!root) return;
        set('[data-audience] .section__eyebrow', d.audience?.eyebrow || '');
        set('[data-audience] .section__title', d.audience?.title || '');
        const cards = root.querySelector('.cards');
        if (cards) cards.innerHTML = (d.audience?.items || []).map((it, i) => `
            <div class="card reveal ${i ? 'reveal--delay-' + i : ''}">
                <h3 class="card__title">${esc(it.title)}</h3>
                <p class="card__text">${esc(it.text)}</p>
            </div>
        `).join('');
    };

    const renderGuarantees = (d) => {
        const root = document.querySelector('[data-guarantees]');
        if (!root) return;
        set('[data-guarantees] .section__eyebrow', d.guarantees?.eyebrow || '');
        set('[data-guarantees] .section__title', d.guarantees?.title || '');
        const cards = root.querySelector('.cards');
        if (cards) cards.innerHTML = (d.guarantees?.items || []).map((it, i) => `
            <div class="card reveal ${i ? 'reveal--delay-' + i : ''}">
                <h3 class="card__title">${esc(it.title)}</h3>
                <p class="card__text">${esc(it.text)}</p>
            </div>
        `).join('');
    };

    const renderDirections = (d) => {
        if (!$('#directions')) return;
        set('#directions .section__eyebrow', d.directions?.eyebrow || '');
        set('#directions .section__title', d.directions?.title || '');
        set('#directions .section__sub', d.directions?.sub || '');
        const cards = $('#directions .cards');
        if (cards) cards.innerHTML = (d.directions?.items || []).map((it, i) => `
            <article class="card reveal ${i ? 'reveal--delay-' + i : ''}">
                <h3 class="card__title">${esc(it.title)}</h3>
                <p class="card__text">${esc(it.text)}</p>
                <p class="card__result">${esc(it.result)}</p>
            </article>
        `).join('');
    };

    const renderServices = (d) => {
        if (!$('#services')) return;
        set('#services .section__eyebrow', d.services?.eyebrow || '');
        set('#services .section__title', d.services?.title || '');
        const grid = $('#services .services__grid');
        if (grid) grid.innerHTML = (d.services?.items || []).map((it, i) => `
            <article class="service reveal ${i ? 'reveal--delay-' + i : ''}">
                <span class="service__tag">${esc(it.tag)}</span>
                <h3 class="service__title">${esc(it.title)}</h3>
                <p>${esc(it.text)}</p>
            </article>
        `).join('');
    };

    const renderProcess = (d) => {
        if (!$('#process')) return;
        set('#process .section__eyebrow', d.process?.eyebrow || '');
        set('#process .section__title', d.process?.title || '');
        set('#process .section__sub', d.process?.sub || '');
        const steps = $('#process .steps');
        if (steps) steps.innerHTML = (d.process?.steps || []).map((s, i) => `
            <li class="step reveal ${i ? 'reveal--delay-' + i : ''}">
                <span class="step__num">${esc(s.num)}</span>
                <div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
            </li>
        `).join('');
    };

    const renderResult = (d) => {
        if (!$('.result .result__inner')) return;
        set('.result .result__title', d.result?.title || '');
        set('.result .result__text', d.result?.text || '');
        const btn = $('.result .result__inner .btn');
        if (btn) btn.innerHTML = `${esc(d.result?.btn || '')} <span class="btn__arrow">→</span>`;
    };

    const renderReviewsPreview = (d) => {
        const grid = $('.reviews__grid--preview');
        if (!grid) return;
        const items = (d.reviewsPage?.items || []).slice(0, 3);
        grid.innerHTML = items.map((r, i) => `
            <article class="review-card reveal ${i ? 'reveal--delay-' + i : ''}">
                <span class="review-card__quote" aria-hidden="true">“</span>
                <div class="review-card__stars">${'★'.repeat(r.rating || 5)}</div>
                <p class="review-card__text">${esc(r.text)}</p>
                <div class="review-card__author">
                    <div class="review-card__avatar">${esc((r.name || '?').charAt(0))}</div>
                    <div>
                        <div class="review-card__name">${esc(r.name)}</div>
                        <div class="review-card__role">${esc(r.role)}</div>
                    </div>
                </div>
            </article>
        `).join('');
    };

    const renderFaq = (d) => {
        const list = $('#faq .faq__list');
        if (!list) return;
        set('#faq .section__eyebrow', d.faq?.eyebrow || '');
        set('#faq .section__title', d.faq?.title || '');
        list.innerHTML = (d.faq?.items || []).map((item, i) => `
            <div class="faq__item">
                <button class="faq__question" aria-expanded="false" aria-controls="faq-answer-${i}">
                    <span>${esc(item.q)}</span>
                    <span class="faq__icon" aria-hidden="true"></span>
                </button>
                <div class="faq__answer" id="faq-answer-${i}"><p>${esc(item.a)}</p></div>
            </div>
        `).join('');
        if (window.ObrazAccordion) window.ObrazAccordion.rebind();
    };

    const renderContact = (d) => {
        if (!$('#contact')) return;
        set('#contact .section__eyebrow', d.contact?.eyebrow || '');
        set('#contact .section__title', d.contact?.title || '');
        const cText = $('#contact .contact__text');
        if (cText && d.contact?.text) cText.textContent = d.contact.text;
        const links = $('#contact .contact__links');
        if (links) {
            const rows = [];
            if (d.site?.telegram) rows.push(`<a class="contact__link" href="${esc(d.site.telegram)}" target="_blank" rel="noopener">Telegram →</a>`);
            if (d.site?.whatsapp) rows.push(`<a class="contact__link" href="${esc(d.site.whatsapp)}" target="_blank" rel="noopener">WhatsApp →</a>`);
            if (d.site?.email) rows.push(`<a class="contact__link" href="mailto:${esc(d.site.email)}">${esc(d.site.email)}</a>`);
            links.innerHTML = rows.join('');
        }
    };

    // ========== СТРАНИЦА "О СЕБЕ" ==========
    const renderAboutPage = (d) => {
        if (!document.body.classList.contains('page-about') && !$('.profile')) return;
        const p = d.aboutPage;
        if (!p) return;
        set('.page-hero__title', p.title || '');
        set('.page-hero__text', p.text || '');
        set('.profile__bio h3', p.bioHeading || '');
        const bioP = $$('.profile__bio p');
        if (bioP[0]) bioP[0].textContent = p.bioText || '';
        if (bioP[1]) bioP[1].textContent = p.approachText || '';
        const list = $('.profile__list');
        if (list) list.innerHTML = (p.list || []).map(x => `<li>${esc(x)}</li>`).join('');
        // Values
        set('[data-values] .section__eyebrow', p.valuesEyebrow || '');
        set('[data-values] .section__title', p.valuesTitle || '');
        const valuesGrid = document.querySelector('[data-values] .cards');
        if (valuesGrid) valuesGrid.innerHTML = (p.values || []).map((v, i) => `
            <div class="card reveal ${i ? 'reveal--delay-' + i : ''}">
                <h3 class="card__title">${esc(v.title)}</h3>
                <p class="card__text">${esc(v.text)}</p>
            </div>
        `).join('');
        // Photos
        const photosBox = $('.profile__photos');
        if (photosBox && photosBox.children.length === 0) {
            const list = (p.photos || []).filter(ph => ph && ph.src);
            photosBox.innerHTML = list.map((ph, i) => `
                <div class="profile__photo ${ph.tall ? 'profile__photo--tall' : ''} reveal ${i ? 'reveal--delay-' + i : ''}">
                    <img src="${esc(ph.src)}" alt="${esc(ph.alt || '')}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/images/aaa.jpg'">
                </div>
            `).join('');
        }
    };

    // ========== ЖУРНАЛ ==========
    const renderJournalPage = (d) => {
        if (!document.body.classList.contains('page-journal') && !$('.journal__grid')) return;
        const p = d.journalPage;
        if (!p) return;
        set('.page-hero__title', p.title || '');
        set('.page-hero__text', p.text || '');
        const grid = $('.journal__grid');
        if (grid) grid.innerHTML = (p.items || []).map((it, i) => `
            <article class="journal-card reveal ${i ? 'reveal--delay-' + i : ''}">
                <span class="journal-card__date">${esc(it.date)}</span>
                <h3 class="journal-card__title">${esc(it.title)}</h3>
                <p class="journal-card__excerpt">${esc(it.excerpt)}</p>
                <button class="btn btn--ghost" data-journal-read="${i}">Читать полностью</button>
            </article>
        `).join('');
    };

    // ========== ОТЗЫВЫ ==========
    const renderReviewsPage = (d) => {
        if (!document.body.classList.contains('page-reviews') && !$('#reviewsList')) return;
        const p = d.reviewsPage;
        if (!p) return;
        set('.page-hero__title', p.title || '');
        set('.page-hero__text', p.text || '');
        const list = $('#reviewsList') || $('.reviews__grid');
        if (list) list.innerHTML = (p.items || []).map((it, i) => `
            <article class="review-card reveal ${i ? 'reveal--delay-' + i : ''}">
                <span class="review-card__quote" aria-hidden="true">“</span>
                <div class="review-card__stars">${'★'.repeat(it.rating || 5)}</div>
                <p class="review-card__text">${esc(it.text)}</p>
                <div class="review-card__author">
                    <div class="review-card__avatar">${esc((it.name || '?').charAt(0))}</div>
                    <div>
                        <div class="review-card__name">${esc(it.name)}</div>
                        <div class="review-card__role">${esc(it.role)}</div>
                    </div>
                </div>
            </article>
        `).join('');
    };

    // ========== ДОКУМЕНТЫ ==========
    const renderDocumentsPage = (d) => {
        if (!document.body.classList.contains('page-documents') && !$('.docs__list')) return;
        const p = d.documentsPage;
        if (!p) return;
        set('.page-hero__title', p.title || '');
        set('.page-hero__text', p.text || '');
        const list = $('.docs__list');
        if (list) list.innerHTML = (p.docs || []).map((it, i) => `
            <div class="doc-item reveal ${i ? 'reveal--delay-' + i : ''}">
                <div class="doc-item__icon">PDF</div>
                <div class="doc-item__info">
                    <h3>${esc(it.title)}</h3>
                    <p>${esc(it.subtitle)}</p>
                </div>
                <button class="btn btn--ghost" data-doc="${esc(it.file)}" data-doc-title="${esc(it.title)}">Открыть</button>
            </div>
        `).join('');
        const req = $('.docs__requisites');
        if (req) req.innerHTML = (p.requisites || []).map(r => `
            <div class="doc-item">
                <div class="doc-item__info">
                    <h3>${esc(r.title)}</h3>
                    <p>${esc(r.text)}</p>
                </div>
            </div>
        `).join('');
    };

    // ========== ГЛАВНЫЙ РЕНДЕР ==========
    const renderAll = () => {
        if (!window.ObrazStore) return;
        const d = window.ObrazStore.load();
        const h = cheapHash(d);
        if (h === lastHash) return;
        lastHash = h;
        renderHeader(d);
        renderHero(d);
        renderMarquee(d);
        renderAbout(d);
        renderAudience(d);
        renderGuarantees(d);
        renderDirections(d);
        renderServices(d);
        renderProcess(d);
        renderResult(d);
        renderReviewsPreview(d);
        renderFaq(d);
        renderContact(d);
        renderFooterContacts(d);
        renderAboutPage(d);
        renderJournalPage(d);
        renderReviewsPage(d);
        renderDocumentsPage(d);
    };

    const boot = () => {
        if (!window.ObrazStore || !window.OBRAZ_DEFAULTS) { setTimeout(boot, 50); return; }
        renderAll();
        // Повторный рендер после применения темы/reveal, чтобы элементы стали видимы
        setTimeout(() => {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
        }, 200);
    };

    document.addEventListener('DOMContentLoaded', boot);
    window.addEventListener('obraz:data-changed', () => { lastHash = ''; renderAll(); });

    window.ObrazRender = { renderAll, cheapHash };
})();