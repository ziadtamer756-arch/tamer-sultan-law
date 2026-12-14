/**
 * خلفية موقع الأستاذ تامر فتحي سلطان
 * بتحفظ زوار الموقع وطلبات الحجز في Google Sheet.
 *
 * النشر: Deploy > New deployment > Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * وبعدها انسخ رابط /exec وحطه في CONFIG.apiUrl جوه app.js
 */

var SHEET_ID = '1-k-J1JgCwZVL6JztwmV3rOIe5bGITewAls__r0MV6CI';
var TZ = 'Africa/Cairo';
var VISITS = 'Visits';
var BOOKINGS = 'Bookings';

var HEADERS = {
  Visits: ['التاريخ والوقت', 'الاسم', 'الموبايل', 'الصفحة', 'المتصفح'],
  Bookings: ['التاريخ والوقت', 'الاسم', 'الموبايل', 'اليوم', 'الساعة', 'الموضوع', 'الحالة']
};

function doGet(e) {
  var p = (e && e.parameter) || {};
  return respond(p.callback, handle(p));
}

function doPost(e) {
  var p = {};
  try {
    if (e && e.postData && e.postData.contents) p = JSON.parse(e.postData.contents);
  } catch (err) {
    p = (e && e.parameter) || {};
  }
  var cb = (e && e.parameter && e.parameter.callback) || '';
  return respond(cb, handle(p));
}

function respond(callback, out) {
  var body = callback
    ? callback + '(' + JSON.stringify(out) + ');'
    : JSON.stringify(out);
  return ContentService
    .createTextOutput(body)
    .setMimeType(callback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON);
}

function handle(d) {
  try {
    var type = String(d.type || 'visit').toLowerCase();
    if (type === 'ping') return { ok: true, time: stamp() };

    var name = clean(d.name, 80);
    var phone = clean(d.phone, 20);
    var digits = phone.replace(/\D/g, '');
    if (name.length < 2) return { ok: false, error: 'NAME' };
    if (digits.length < 8) return { ok: false, error: 'PHONE' };

    var ss = SpreadsheetApp.openById(SHEET_ID);

    if (type === 'booking') {
      var day = clean(d.day, 30);
      var time = clean(d.time, 20);
      var subject = clean(d.subject, 600);
      if (!day || !time) return { ok: false, error: 'SLOT' };
      var b = tab(ss, BOOKINGS);
      b.appendRow([stamp(), name, phone, day, time, subject, 'جديد']);
      return { ok: true, type: 'booking', row: b.getLastRow() };
    }

    var v = tab(ss, VISITS);
    v.appendRow([stamp(), name, phone, clean(d.page, 200), clean(d.ua, 200)]);
    return { ok: true, type: 'visit', row: v.getLastRow() };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

function tab(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS[name]);
    sh.getRange(1, 1, 1, HEADERS[name].length).setFontWeight('bold').setBackground('#0b1a2b').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    // الموبايل يتحفظ كنص عشان الصفر اللي في الأول ما يضيعش
    sh.getRange('C:C').setNumberFormat('@');
    sh.setColumnWidths(1, HEADERS[name].length, 150);
  }
  return sh;
}

function clean(v, max) {
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 200);
}

function stamp() {
  return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');
}

/** بتتنفذ مرة واحدة بس عند التفعيل من محرر Apps Script */
function setup() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  tab(ss, VISITS);
  tab(ss, BOOKINGS);
  return 'ready';
}

/** اختبار سريع من المحرر */
function testVisit() {
  return handle({ type: 'visit', name: 'اختبار', phone: '01000000000', page: '/test' });
}
