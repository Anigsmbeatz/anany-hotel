/**
 * WHATSAPP — liens pré-remplis et formulaires envoyés vers WhatsApp.
 * Toutes les données (numéro, messages) viennent de config.js.
 */
import { config } from '../config.js';

/** Construit un lien wa.me avec un message encodé pour l'URL. */
export function buildWhatsappUrl(message) {
  const base = `https://wa.me/${config.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Remplace chaque {cle} du modèle par values[cle]. */
function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? '');
}

/** Date du jour au format AAAA-MM-JJ, en heure locale (format des champs date). */
function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

/** "2026-12-24" -> "24 décembre 2026" */
const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC', // la chaîne AAAA-MM-JJ est lue en UTC : on reste en UTC pour ne pas décaler d'un jour
});

function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}

/* ---------- Liens ---------- */

export function initWhatsappLinks() {
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    const template = config.messages[link.dataset.whatsapp];
    if (!template) return;

    const message = fillTemplate(template, { room: link.dataset.room });
    link.href = buildWhatsappUrl(message);
  });
}

/* ---------- Formulaires ---------- */

function showError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  field.setAttribute('aria-invalid', 'true');
  if (error) {
    error.textContent = message;
    error.hidden = false;
    field.setAttribute('aria-describedby', error.id);
  }
}

function clearError(field) {
  const error = document.getElementById(`${field.id}-error`);
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
  if (error) {
    error.textContent = '';
    error.hidden = true;
  }
}

/** Renvoie le message d'erreur d'un champ, ou une chaîne vide s'il est valide. */
function getErrorMessage(field, form) {
  const value = field.value.trim();

  if (field.required && value === '') {
    return field.tagName === 'SELECT' ? 'Merci de faire un choix.' : 'Ce champ est obligatoire.';
  }

  if (field.type === 'date' && value !== '') {
    if (value < todayIso()) return 'Cette date est déjà passée.';

    if (field.matches('[data-date-end]')) {
      const start = form.querySelector('[data-date-start]');
      if (start && start.value && value <= start.value) {
        return "La date de départ doit être après la date d'arrivée.";
      }
    }
  }

  if (field.type === 'number' && value !== '') {
    const number = Number(value);
    const min = field.min ? Number(field.min) : -Infinity;
    const max = field.max ? Number(field.max) : Infinity;
    if (!Number.isInteger(number) || number < min || number > max) {
      return `Indiquez un nombre entre ${field.min} et ${field.max}.`;
    }
  }

  return '';
}

/** Valide tout le formulaire, affiche les erreurs, renvoie true s'il est valide. */
function validateForm(form) {
  const fields = form.querySelectorAll('input, select, textarea');
  let firstInvalid = null;

  fields.forEach((field) => {
    const message = getErrorMessage(field, form);
    if (message) {
      showError(field, message);
      firstInvalid ??= field;
    } else {
      clearError(field);
    }
  });

  firstInvalid?.focus();
  return firstInvalid === null;
}

/** Lit les champs et prépare les valeurs pour le message (dates lisibles, champs facultatifs). */
function getMessageValues(form) {
  const values = {};

  new FormData(form).forEach((rawValue, key) => {
    const field = form.elements[key];
    let value = String(rawValue).trim();

    if (field?.type === 'date' && value) value = formatDate(value);

    const prefix = config.optionalPrefixes[key];
    if (prefix !== undefined) value = value ? `${prefix}${value}` : '';

    values[key] = value;
  });

  return values;
}

export function initWhatsappForms() {
  document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
    const template = config.forms[form.dataset.whatsappForm];
    if (!template) return;

    // Le JS prend le relais de la validation native (messages plus clairs).
    // Sans JS, la validation native du navigateur reste active.
    form.noValidate = true;

    // Pas de date passée, et le départ suit l'arrivée.
    const today = todayIso();
    form.querySelectorAll('input[type="date"]').forEach((input) => {
      input.min = today;
    });

    const start = form.querySelector('[data-date-start]');
    const end = form.querySelector('[data-date-end]');
    if (start && end) {
      start.addEventListener('change', () => {
        end.min = start.value || today;
      });
    }

    // Une erreur disparaît dès que le champ est corrigé.
    form.addEventListener('input', (event) => {
      const field = event.target;
      if (field.getAttribute('aria-invalid') === 'true' && !getErrorMessage(field, form)) {
        clearError(field);
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;

      const message = fillTemplate(template, getMessageValues(form));
      window.open(buildWhatsappUrl(message), '_blank', 'noopener');
    });
  });
}
