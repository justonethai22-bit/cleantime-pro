// =============================================
// CleanTime Pro — Google Sheets Config
// =============================================
// วิธีตั้งค่า:
// 1. ไปที่ https://console.cloud.google.com → สร้าง Project
// 2. ไปที่ APIs & Services → Library → ค้นหา "Google Sheets API" → Enable
// 3. ไปที่ APIs & Services → Credentials → Create OAuth 2.0 Client ID
//    - Application type: Web application
//    - Authorized JavaScript origins: http://localhost:3030 (หรือที่อยู่ที่ใช้)
//    - copy Client ID → ใส่ด้านล่าง
// 4. สร้าง Google Sheet ใหม่ → เปลี่ยนชื่อ Tab แรกเป็น "Sessions"
//    → เปิด Add Sheet → ตั้งชื่อ "Advances"
// 5. คัดลอก Spreadsheet ID จาก URL (ระหว่าง /d/ และ /edit)
//    https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
// =============================================

window.SHEETS_CONFIG = {
  clientId: '86062127437-mr7r41mdtee98vf2mktd3roog8n2dhhd.apps.googleusercontent.com',
  spreadsheetId: '163ah-BH0LEqrjxSYFa1e1dLPzXjpEMDqmMHYjA_d2bQ',
  sessionSheet: 'Sessions',
  advanceSheet: 'Advances'
};
