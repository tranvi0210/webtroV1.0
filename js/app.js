
// app.js — utilities shared across pages. No frameworks, just vanilla JS.
const App = (() => {
  const STORAGE_KEY = 'rooms_v1';

  function getRooms() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch(e) { console.warn(e); return []; }
  }

  function saveRooms(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function addRoom(room) {
    const list = getRooms();
    list.unshift(room);
    saveRooms(list);
  }

  function uuid() {
    return 'id-' + Math.random().toString(36).slice(2,9) + Date.now().toString(36);
  }

  function nowISO() {
    return new Date().toISOString();
  }

  function formatVND(n) {
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat('vi-VN', { style:'currency', currency:'VND', maximumFractionDigits:0 }).format(n);
  }

  const PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%236b7280'>No Photo</text></svg>";

  function seedDemoData() {
    const has = getRooms();
    if (has.length) return;
    const demo = [
      {
        id: uuid(),
        createdAt: nowISO(),
        title: "Phòng 18m² gần ĐH Bách Khoa, có máy lạnh",
        price: 2500000,
        area: 18,
        city: "TP.HCM",
        district: "Quận 10",
        phone: "0329335212",
        amenities: { wifi: true, park: true, ac: true, private: true },
        image: "assets\\hinhtro1.jpg",
        desc: "Phòng sạch, giờ giấc tự do, có cửa sổ thoáng. Điện 3.5k, nước 15k."
      },
      {
        id: uuid(),
        createdAt: nowISO(),
        title: "Căn hộ mini 25m² full nội thất",
        price: 4200000,
        area: 25,
        city: "Hà Nội",
        district: "Cầu Giấy",
        phone: "0329335212",
        amenities: { wifi: true, park: true, ac: true, private: true },
        image: PLACEHOLDER,
        desc: "Gần công viên, ban công thoáng, bếp riêng."
      },
      {
        id: uuid(),
        createdAt: nowISO(),
        title: "Phòng trọ giá rẻ 12m²",
        price: 1500000,
        area: 12,
        city: "Đà Nẵng",
        district: "Hải Châu",
        phone: "0329335212",
        amenities: { wifi: false, park: true, ac: false, private: true },
        image: PLACEHOLDER,
        desc: "Khu yên tĩnh, thích hợp sinh viên."
      },
      {
        id: uuid(), createdAt: nowISO(),
        title: "Phòng 20m² gần ĐH Kinh Tế, có ban công",
        price: 2800000, area: 20, city: "TP.HCM", district: "Phú Nhuận",
        phone: "0329335212",
        amenities: { wifi: true, park: true, ac: false, private: true },
        image: PLACEHOLDER,
        desc: "Hẻm xe máy, khu an ninh. Điện nước theo đồng hồ riêng."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Studio 28m² full nội thất, có thang máy",
       price: 5200000, area: 28, city: "TP.HCM", district: "Bình Thạnh",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: true, private: true },
       image: PLACEHOLDER,
       desc: "Gần Pearl Plaza, view thoáng, có máy giặt chung."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng 14m² giá sinh viên, gần Bách Khoa HN",
       price: 1700000, area: 14, city: "Hà Nội", district: "Hai Bà Trưng",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: false, private: true },
       image: PLACEHOLDER,
       desc: "Đi bộ 7 phút ra trường, để xe miễn phí."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng có gác 16m², WC riêng",
       price: 2200000, area: 16, city: "Đà Nẵng", district: "Thanh Khê",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: false, private: true },
       image: PLACEHOLDER,
       desc: "Nhà mới sơn, cửa sổ lớn, nắng sáng."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Căn hộ mini 30m² bếp riêng, ban công",
       price: 5600000, area: 30, city: "Hà Nội", district: "Nam Từ Liêm",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: true, private: true },
       image: PLACEHOLDER,
       desc: "Thang máy, bảo vệ 24/7, gần Keangnam."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng mới 18m² gần ĐH Sư Phạm",
       price: 2400000, area: 18, city: "TP.HCM", district: "Gò Vấp",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: false, private: true },
       image: PLACEHOLDER,
       desc: "Hẻm thông, có chỗ phơi đồ, giờ giấc tự do."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng 22m² cửa sổ lớn, để xe rộng",
       price: 3200000, area: 22, city: "Cần Thơ", district: "Ninh Kiều",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: true, private: true },
       image: PLACEHOLDER,
       desc: "Gần bến Ninh Kiều, thuận tiện di chuyển."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng 17m² gần biển, mát mẻ",
       price: 2100000, area: 17, city: "Nha Trang", district: "Vĩnh Hải",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: false, private: true },
       image: PLACEHOLDER,
       desc: "Khu dân cư yên tĩnh, có siêu thị gần nhà."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng 12m² tiết kiệm, trung tâm",
       price: 1300000, area: 12, city: "Huế", district: "Phú Nhuận",
       phone: "0329335212",
       amenities: { wifi: false, park: true, ac: false, private: true },
       image: PLACEHOLDER,
       desc: "Phòng gọn gàng, phù hợp một người ở."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Studio 24m² có ban công, thoáng",
       price: 4400000, area: 24, city: "Hải Phòng", district: "Lê Chân",
       phone: "0329335212",
       amenities: { wifi: true, park: true, ac: true, private: true },
       image: PLACEHOLDER,
       desc: "Gần chợ, quán ăn; có thang máy và hầm xe."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng 16m² gần ĐH Công Nghiệp, có gác",
       price: 2200000, area: 16, city: "TP.HCM", district: "Gò Vấp",
       phone: "0329335212",
       amenities: { wifi:true, park:true, ac:false, private:true },
       image: PLACEHOLDER,
       desc: "Hẻm rộng, giờ giấc tự do. Điện 3.5k, nước 15k."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Studio 26m² full nội thất, thang máy",
       price: 5000000, area: 26, city: "Hà Nội", district: "Thanh Xuân",
       phone: "0329335212",
       amenities: { wifi:true, park:true, ac:true, private:true },
       image: PLACEHOLDER,
       desc: "Bếp riêng, ban công thoáng, gần Royal City."
      },
      {
       id: uuid(), createdAt: nowISO(),
       title: "Phòng 13m² giá sinh viên",
       price: 1400000, area: 13, city: "Đà Nẵng", district: "Liên Chiểu",
       phone: "0329335212",
       amenities: { wifi:false, park:true, ac:false, private:true },
       image: PLACEHOLDER,
       desc: "Khu yên tĩnh, để xe miễn phí."
      }

    ];
    saveRooms(demo);
  }

  return { getRooms, saveRooms, addRoom, formatVND, seedDemoData, PLACEHOLDER, uuid, nowISO };
})();
