const ALTER_STORE_KEY = 'alter_core_v1';

const ALTER_CODES = {
  '7394': 'مالك',
  '4829': 'نائب المالك',
  '9163': 'إدارة عليا',
  '3587': 'إداري',
  '6241': 'مسؤول التقديم',
  '8419': 'مصمم',
  '2956': 'متدرب',
  '5718': 'مشرف',
  '1084': 'عضو'
};

const ALTER_ADMIN_CODES = {
  '7394': 'مالك',
  '4829': 'نائب المالك',
  '9163': 'إدارة عليا',
  '3587': 'إداري',
  '6241': 'مسؤول التقديم'
};

function alterEsc(value) {
  return String(value ?? '').replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function alterValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

function alterLoadDb() {
  return JSON.parse(localStorage.getItem(ALTER_STORE_KEY) || 'null') || {
    profile: {
      name: '',
      email: '',
      nick: '',
      age: '',
      track: 'مصمم',
      tiktok: '',
      contact: '',
      tag: '',
      role: 'بدون رتبة',
      status: 'لم يتم التقديم بعد',
      pendingRank: null
    },
    usedTags: [],
    applications: [],
    rankRequests: [],
    msgs: {},
    warns: [],
    alerts: [],
    logs: []
  };
}

function alterSaveDb(db) {
  localStorage.setItem(ALTER_STORE_KEY, JSON.stringify(db));
}

function alterGenerateTag(usedSet = new Set()) {
  if (usedSet.size >= 900) {
    let tag4 = '';
    do {
      tag4 = `#${Math.floor(1000 + Math.random() * 9000)}`;
    } while (usedSet.has(tag4));
    return tag4;
  }
  let tag = '';
  do {
    tag = `#${Math.floor(100 + Math.random() * 900)}`;
  } while (usedSet.has(tag));
  return tag;
}

function alterEnsureMemberTag(db) {
  db.usedTags = db.usedTags || [];
  const usedSet = new Set(db.usedTags);
  if (!db.profile.tag) {
    const tag = alterGenerateTag(usedSet);
    db.profile.tag = tag;
    db.usedTags.push(tag);
  }
  return db.profile.tag;
}