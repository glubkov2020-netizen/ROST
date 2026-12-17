(function () {
    const toast = (msg) => {
        if (window.ObrazToast) window.ObrazToast.show(msg);
        else alert(msg);
    };

    const DRAFT_KEY = 'obraz_contact_draft_v1';
    const readDraft = () => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { return null; } };
    const writeDraft = (data) => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(data)); } catch (e) {} };
    const clearDraft = () => { try { localStorage.removeItem(DRAFT_KEY); } catch (e) {} };

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const FIELDS = ['name', 'contact', 'role', 'message'];

        // Восстанавливаем черновик после перезагрузки страницы
        const draft = readDraft();
        if (draft && typeof draft === 'object') {
            FIELDS.forEach(f => {
                const el = contactForm.querySelector('[name="' + f + '"]');
                if (el && draft[f] && !el.value) el.value = draft[f];
            });
        }

        let draftTimer = null;
        contactForm.addEventListener('input', () => {
            clearTimeout(draftTimer);
            draftTimer = setTimeout(() => {
                const data = {};
                FIELDS.forEach(f => {
                    const el = contactForm.querySelector('[name="' + f + '"]');
                    if (el) data[f] = el.value;
                });
                writeDraft(data);
            }, 300);
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('[name="name"]').value.trim();
            const contact = contactForm.querySelector('[name="contact"]').value.trim();
            if (!name || !contact) { toast('Пожалуйста, заполните имя и контакт.'); return; }
            if (contact.length < 3) { toast('Проверьте телефон или мессенджер.'); return; }

            const btn = contactForm.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = 'Отправка…';

            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = orig;
                toast('Заявка отправлена! Я свяжусь с вами в ближайшее время.');
                contactForm.reset();
                clearDraft();
            }, 700);
        });
    }

    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(reviewForm);
            const name = (fd.get('name') || '').toString().trim();
            const role = (fd.get('role') || '').toString().trim();
            const rating = Number(fd.get('rating')) || 5;
            const text = (fd.get('message') || '').toString().trim();
            if (!name || !text) { toast('Пожалуйста, заполните имя и текст отзыва.'); return; }

            const d = window.ObrazStore.load();
            d.reviewsPage.items.push({ name, role, rating, text, status: 'pending' });
            window.ObrazStore.save(d);

            const btn = reviewForm.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = 'Отправка…';
            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = orig;
                toast('Спасибо! Отзыв отправлен на модерацию.');
                reviewForm.reset();
            }, 600);
        });
    }
})();
