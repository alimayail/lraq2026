/**
 * ملف الإعدادات المركزي لجميع الروابط
 * يمكن تحديث أي رابط من هنا دون تعديل باقي الصفحات
 * آخر تحديث: أغسطس 2026
 */

const APP_CONFIG = {

  // ===== روابط التقديم الإلكتروني =====
  electronic_complaint_url: "https://eservice.ur.gov.iq/user-auth",
  electronic_guide_url: "https://youtu.be/fBXNZPG_2IE?si=dkPuxKH2K5FD4DVu",
  complaint_tracking_url: "https://youtu.be/yp4OSMqW4Ao?si=hR9I1nzUeBDtW1Dq",

  // ===== قنوات التواصل الرسمية =====
  whatsapp_number: "9647727643008",
  whatsapp_display: "07727643008",
  hotline_number: "80050555",

  // ===== روابط شعب تفتيش العمل =====
  inspection: {
    baghdad:      "https://maps.app.goo.gl/guUUMMNc1U3iFS1T6",
    karbala:      "https://maps.app.goo.gl/8YmjHDTYhFKGUL7bA",
    najaf:        "https://maps.app.goo.gl/z4AEA7ntkxHajgDx7",
    basra:        "https://maps.app.goo.gl/HrFE6Ld977FNs8Fr9",
    babil:        "https://maps.app.goo.gl/hW8tt9aWtT31ksgn9",
    dhi_qar:      "https://maps.app.goo.gl/EHu3Fpdp7dKhQYmA7",
    maysan:       "https://maps.app.goo.gl/zeuoFzPqXJMjPftF8",
    muthanna:     "https://maps.app.goo.gl/aap6CoYXTLXoA3Tq9",
    diwaniyah:    "https://maps.app.goo.gl/FbcGTHrMXogo2hPB7",
    wasit:        "https://maps.app.goo.gl/NJebjTCeExCPzxnd7",
    diyala:       "https://maps.app.goo.gl/ed5DBjtyUzaE7Pgc9",
    anbar:        "https://maps.app.goo.gl/8sg8CdQRr8539VxE9",
    salah_al_din: "https://maps.app.goo.gl/XiRLAN2ER4Ne9xQG9",
    kirkuk:       "https://maps.app.goo.gl/VRpvmkVShQdcCZ4K6",
    nineveh:      "https://maps.app.goo.gl/SSVPp7LaqxU69XPi7",
    erbil:        "https://maps.app.goo.gl/J1F6cdHLBTQddL8s5",
    duhok:        "https://maps.app.goo.gl/R8bsKERPegzTE7uXA",
  },

  // ===== روابط محاكم العمل =====
  labor_court: {
    baghdad:      "https://maps.app.goo.gl/6Ne55CdyiUGPF5Qt5",
    karbala:      "https://maps.app.goo.gl/nbt8GMTy7jjutE7R6",
    najaf:        "https://maps.app.goo.gl/y5BqyHwgeJcYWZoN8",
    basra:        "https://maps.app.goo.gl/Nh8jb9YghCLQ4j9F6",
    babil:        "https://maps.app.goo.gl/z4VKbe2XK93H7QjF7",
    dhi_qar:      "https://maps.app.goo.gl/S4y6XUJHH2G6BoWF9",
    maysan:       "https://maps.app.goo.gl/E9b5ruEWRqgRAXTU8",
    muthanna:     "https://maps.app.goo.gl/EJuL5SNq8uVwmZkSA",
    diwaniyah:    "https://maps.app.goo.gl/FDHMgU8trHs4Cedg9",
    wasit:        "https://maps.app.goo.gl/x5R8xJR5TXDhW6p67",
    diyala:       "https://maps.app.goo.gl/rZyzcWXsLgA9NicQ9",
    anbar:        "https://maps.app.goo.gl/y3KQKqafFjKMNq646",
    salah_al_din: "https://maps.app.goo.gl/k39hpnn1DctA5zHj9",
    kirkuk:       "https://maps.app.goo.gl/UpPnNQGkvuAJQLxC9",
    nineveh:      "https://maps.app.goo.gl/ZBAtRPsN8G41jw2L8",
    erbil:        "https://maps.app.goo.gl/1jVfeNktRqmu1ApV8",
    sulaymaniyah: "https://maps.app.goo.gl/sbkvvhYZfckZSVt5A",
    duhok:        "https://maps.app.goo.gl/63AdH7ohTYkrkaSy5",
  },

  // ===== بيانات المحافظات لتفتيش العمل =====
  inspection_provinces: [
    { key: "baghdad",      name: "بغداد" },
    { key: "karbala",      name: "كربلاء المقدسة" },
    { key: "najaf",        name: "النجف الأشرف" },
    { key: "basra",        name: "البصرة" },
    { key: "babil",        name: "بابل" },
    { key: "dhi_qar",     name: "ذي قار" },
    { key: "maysan",       name: "ميسان" },
    { key: "muthanna",     name: "السماوة / المثنى" },
    { key: "diwaniyah",    name: "الديوانية" },
    { key: "wasit",        name: "الكوت / واسط" },
    { key: "diyala",       name: "ديالى" },
    { key: "anbar",        name: "الأنبار" },
    { key: "salah_al_din", name: "صلاح الدين" },
    { key: "kirkuk",       name: "كركوك" },
    { key: "nineveh",      name: "الموصل / نينوى" },
    { key: "erbil",        name: "أربيل" },
    { key: "duhok",        name: "دهوك" },
  ],

  // ===== بيانات المحافظات لمحاكم العمل =====
  court_provinces: [
    { key: "baghdad",      name: "بغداد" },
    { key: "karbala",      name: "كربلاء" },
    { key: "najaf",        name: "النجف" },
    { key: "basra",        name: "البصرة" },
    { key: "babil",        name: "بابل" },
    { key: "dhi_qar",     name: "ذي قار" },
    { key: "maysan",       name: "ميسان" },
    { key: "muthanna",     name: "المثنى" },
    { key: "diwaniyah",    name: "الديوانية" },
    { key: "wasit",        name: "واسط" },
    { key: "diyala",       name: "ديالى" },
    { key: "anbar",        name: "الأنبار" },
    { key: "salah_al_din", name: "صلاح الدين" },
    { key: "kirkuk",       name: "كركوك" },
    { key: "nineveh",      name: "نينوى" },
    { key: "erbil",        name: "أربيل" },
    { key: "sulaymaniyah", name: "السليمانية" },
    { key: "duhok",        name: "دهوك" },
  ],
};
