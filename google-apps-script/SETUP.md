# วิธีเชื่อม Google Sheet

## 1. สร้าง Google Sheet

- สร้างชีตใหม่ 1 ไฟล์
- เปิดเมนู `Extensions > Apps Script`

## 2. วางโค้ด Apps Script

- เปิดไฟล์ [Code.gs](/G:/วิจัย/google-apps-script/Code.gs)
- คัดลอกโค้ดทั้งหมดไปวางใน Apps Script
- กดบันทึก

## 3. Deploy เป็น Web App

1. กด `Deploy > New deployment`
2. เลือกประเภท `Web app`
3. ตั้งค่า `Execute as: Me`
4. ตั้งค่า `Who has access: Anyone`
5. กด Deploy
6. คัดลอก URL ของ Web App

## 4. นำ URL มาใส่ในหน้าเว็บ

เปิดไฟล์ [script.js](/G:/วิจัย/script.js) แล้วแก้ส่วนนี้:

```js
const sheetConfig = {
  endpoint: "วาง URL ของ Google Apps Script ตรงนี้",
  enabled: true,
};
```

## 5. Deploy เว็บใหม่อีกครั้ง

- ถ้าใช้ Vercel ให้ push โค้ดขึ้น GitHub แล้ว Vercel จะอัปเดตให้อัตโนมัติ

## ข้อมูลที่จะถูกบันทึก

- วันเวลา
- คะแนนรวม
- ระดับความเสี่ยง
- สถานะเร่งด่วน
- คำตอบข้อ 1-15
