// Mã cho Google Sheet lưu lời chúc của thiệp cưới.
// Dán toàn bộ vào Tiện ích mở rộng > Apps Script của Sheet, rồi Triển khai > Ứng dụng web (Bất kỳ ai).

function sheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['Thời gian', 'Tên', 'Tham dự', 'Số người', 'Lời chúc', 'Hiện']);
  return sh;
}

function out_(v) {
  return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);
}

// Trả danh sách lời chúc, mới nhất trước. Xoá chữ "x" ở cột Hiện để ẩn một lời chúc.
function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  return out_(rows
    .filter(r => r[5] !== '')
    .reverse()
    .slice(0, 300)
    .map(r => ({ name: String(r[1]), attend: r[2] === 'Có' ? 'yes' : 'no', count: Number(r[3]) || 0, msg: String(r[4]) })));
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = (s, n) => String(s || '').replace(/^[=+\-@]/, "'").slice(0, n).trim();
    const name = clean(d.name, 60);
    if (!name) return out_({ ok: false });
    const yes = d.attend === 'yes';
    sheet_().appendRow([new Date(), name, yes ? 'Có' : 'Không', yes ? Math.min(Math.max(Number(d.count) || 1, 1), 10) : 0, clean(d.msg, 500), 'x']);
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
