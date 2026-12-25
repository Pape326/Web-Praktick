const STORAGE_KEY = 'drupal_coder_contact_form';
const DEFAULT_ENDPOINT = 'https://formcarry.com/s/Wix-1Tj-wBA';

export const EMPTY_FIELDS = {
  name: '',
  phone: '',
  email: '',
  comment: '',
  consent: false,
};

// Работа с черновиком формы в localStorage
export function loadFormDraft() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_FIELDS };
    const p = JSON.parse(raw);
    return {
      name: typeof p?.name === 'string' ? p.name : '',
      phone: typeof p?.phone === 'string' ? p.phone : '',
      email: typeof p?.email === 'string' ? p.email : '',
      comment: typeof p?.comment === 'string' ? p.comment : '',
      consent: Boolean(p?.consent),
    };
  } catch {
    return { ...EMPTY_FIELDS };
  }
}

export function saveFormDraft(fields) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fields));
  } catch {
    // localStorage может быть недоступен в приватном режиме
  }
}

export function clearFormDraft() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage может быть недоступен в приватном режиме
  }
}

// Отправка заявки на Formcarry через fetch (FormData)
export async function submitFormToServer(fields) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT || DEFAULT_ENDPOINT;
  const body = new FormData();

  ['name', 'phone', 'email', 'comment'].forEach((k) => {
    body.append(k, fields[k].trim());
  });
  body.append('consent', fields.consent ? 'yes' : 'no');

  let res;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    });
  } catch {
    throw new Error('Ошибка сети. Пожалуйста, попробуйте отправить форму еще раз.');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || (data.code !== undefined && data.code !== 200)) {
    throw new Error(
      data.message || 'Не удалось отправить заявку. Попробуйте отправить форму еще раз.'
    );
  }
  return data;
}
