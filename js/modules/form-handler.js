/**
 * Contact form validation module.
 * The existing script.js owns theme, navigation, and localization state.
 */
(function initializeContactModule() {
    'use strict';

    /** Select 'formsubmit' or 'emailjs' after configuring the provider below. */
    const CONTACT_CONFIG = Object.freeze({
        provider: 'formsubmit',
        emailJsPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
        emailJsServiceId: 'YOUR_EMAILJS_SERVICE_ID',
        emailJsTemplateId: 'YOUR_EMAILJS_TEMPLATE_ID'
    });

    const form = document.querySelector('.contact-form');
    if (!form) return;

    const fields = {
        name: form.elements.namedItem('name'),
        email: form.elements.namedItem('email'),
        phone: form.elements.namedItem('phone'),
        message: form.elements.namedItem('message')
    };
    const formStatus = form.querySelector('[data-form-status]');
    const submitButton = form.querySelector('.send-inquiry-btn');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    const phonePattern = /^\+?[0-9\s().-]+$/;
    const formCopy = {
        en: { required: 'This field is required.', name: 'Name must contain 2 to 80 characters.', email: 'Enter a valid email address, up to 254 characters.', phone: 'Phone must contain 7 to 15 digits.', message: 'Message must contain 10 to 1,200 characters.', failed: 'QA CHECK FAILED / REVIEW THE HIGHLIGHTED FIELD', blocked: 'QA CHECK FAILED / AUTOMATED SUBMISSION BLOCKED', sending: 'QA CHECK RUNNING / SENDING INQUIRY', success: 'QA CHECK PASSED / INQUIRY SENT SUCCESSFULLY', deliveryFailed: 'QA CHECK FAILED / INQUIRY COULD NOT BE SENT' },
        id: { required: 'Field ini wajib diisi.', name: 'Nama harus berisi 2 sampai 80 karakter.', email: 'Masukkan alamat email yang valid, maksimal 254 karakter.', phone: 'Nomor telepon harus berisi 7 sampai 15 digit.', message: 'Pesan harus berisi 10 sampai 1.200 karakter.', failed: 'QA CHECK GAGAL / PERIKSA FIELD YANG DITANDAI', blocked: 'QA CHECK GAGAL / SUBMISSION OTOMATIS DIBLOKIR', sending: 'QA CHECK BERJALAN / MENGIRIM INQUIRY', success: 'QA CHECK BERHASIL / INQUIRY BERHASIL TERKIRIM', deliveryFailed: 'QA CHECK GAGAL / INQUIRY TIDAK DAPAT TERKIRIM' }
    };
    let language = document.documentElement.lang === 'id' ? 'id' : 'en';
    let statusKey = '';

    const text = (key) => formCopy[language][key];
    const setStatus = (key) => {
        statusKey = key;
        if (formStatus) formStatus.textContent = text(key);
    };

    /**
     * Removes control characters and markup delimiters before validation.
     * The form still uses textContent for feedback, so user input is never HTML.
     * @param {string} value
     * @returns {string}
     */
    function sanitize(value) {
        return value.replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim();
    }

    /**
     * Updates one field's ARIA state and descriptive error message.
     * @param {HTMLInputElement|HTMLTextAreaElement} field
     * @param {string} message
     */
    function setFieldError(field, message) {
        const error = document.getElementById(`${field.id}-error`);
        field.setAttribute('aria-invalid', String(Boolean(message)));
        if (error) error.textContent = message;
    }

    /**
     * Validates a single field and returns its sanitized value.
     * @param {HTMLInputElement|HTMLTextAreaElement} field
     * @returns {string}
     */
    function validateField(field) {
        const value = sanitize(field.value);
        let message = '';

        if (!value) message = text('required');
        else if (field.name === 'name' && (value.length < 2 || value.length > 80)) message = text('name');
        else if (field.name === 'email' && (!emailPattern.test(value) || value.length > 254)) message = text('email');
        else if (field.name === 'phone') {
            const digits = value.replace(/\D/g, '');
            if (!phonePattern.test(value) || digits.length < 7 || digits.length > 15) message = text('phone');
        } else if (field.name === 'message' && (value.length < 10 || value.length > 1200)) message = text('message');

        setFieldError(field, message);
        return value;
    }

    Object.values(fields).forEach((field) => {
        field.addEventListener('input', () => validateField(field));
        field.addEventListener('blur', () => validateField(field));
    });

    /**
     * Sends a validated inquiry without navigating away from the portfolio.
     * FormSubmit uses the form action; EmailJS uses its browser SDK.
     * @param {SubmitEvent} event
     * @returns {Promise<void>}
     */
    async function handleSubmit(event) {
        event.preventDefault();
        Object.values(fields).forEach((field) => {
            field.value = sanitize(field.value);
        });
        const values = Object.values(fields).map((field) => ({ field, value: validateField(field) }));
        const invalidField = values.find(({ field, value }) => !value || field.getAttribute('aria-invalid') === 'true');

        if (invalidField) {
            invalidField.field.focus();
            setStatus('failed');
            return false;
        }

        if (form.elements.namedItem('website').value) {
            setStatus('blocked');
            return false;
        }

        const originalLabel = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        setStatus('sending');

        try {
            if (CONTACT_CONFIG.provider === 'emailjs') {
                if (!window.emailjs || CONTACT_CONFIG.emailJsPublicKey.startsWith('YOUR_')) throw new Error('EmailJS credentials are not configured.');
                window.emailjs.init({ publicKey: CONTACT_CONFIG.emailJsPublicKey });
                await window.emailjs.sendForm(CONTACT_CONFIG.emailJsServiceId, CONTACT_CONFIG.emailJsTemplateId, form);
            } else {
                const response = await fetch(form.action, { method: form.method || 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
                if (!response.ok) throw new Error(`Form endpoint returned HTTP ${response.status}.`);
            }
            setStatus('success');
            form.reset();
            Object.values(fields).forEach((field) => setFieldError(field, ''));
        } catch (error) {
            console.error('[QA Contact] Inquiry delivery failed:', error);
            setStatus('deliveryFailed');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalLabel;
        }
        return true;
    }

    window.handleSubmit = handleSubmit;
    form.addEventListener('submit', handleSubmit);
    document.addEventListener('languagechange', (event) => {
        language = event.detail.language === 'id' ? 'id' : 'en';
        Object.values(fields).forEach((field) => {
            if (field.getAttribute('aria-invalid') === 'true') validateField(field);
        });
        if (statusKey) setStatus(statusKey);
    });
})();
