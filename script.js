const PHONE = '0329335212';
    const TYPE_OPTIONS = ["phòng trọ", "căn hộ mini", "ở ghép", "nhà nguyên căn"];
    const AMENITY_OPTIONS = [
      { key: "wc riêng", label: "WC riêng", icon: "#i-bath" },
      { key: "máy lạnh", label: "Máy lạnh", icon: "#i-snow" },
      { key: "wifi", label: "Wi‑Fi", icon: "#i-wifi" },
      { key: "nấu ăn", label: "Nấu ăn", icon: "#i-food" },
    ];

    const LISTINGS = [
      { id:1, title:"Phòng trọ mới, có ban công, full nội thất", price:3.8, area:25, address:"Q.10, TP.HCM", type:"phòng trọ", amenities:["wc riêng","máy lạnh","wifi","nấu ăn"], images:["https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-08", description:"Phòng mới sơn sửa, sáng thoáng, cửa sổ lớn. Giờ giấc tự do, an ninh 24/7. Gần trường ĐH Bách Khoa, chợ và bến xe bus." },
      { id:2, title:"Căn hộ mini 1PN – thang máy, giữ xe", price:6.5, area:35, address:"Q.3, TP.HCM", type:"căn hộ mini", amenities:["wc riêng","máy lạnh","wifi","nấu ăn"], images:["https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-06", description:"Căn hộ mini có cửa sổ lớn, bếp riêng. Toà nhà an ninh, thang máy, hầm xe rộng. Thích hợp cặp đôi hoặc người đi làm." },
      { id:3, title:"Ở ghép nữ – phòng sạch, có máy lạnh", price:1.6, area:18, address:"Q. Bình Thạnh, TP.HCM", type:"ở ghép", amenities:["máy lạnh","wifi"], images:["https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-03", description:"Tìm 1 bạn nữ ở ghép, phòng sạch sẽ, có máy lạnh, gần Pearl Plaza. Ưu tiên người gọn gàng, đi làm giờ hành chính." },
      { id:4, title:"Nhà nguyên căn 1 trệt 1 lầu – gần ĐH KHTN", price:12.0, area:65, address:"Q.5, TP.HCM", type:"nhà nguyên căn", amenities:["wc riêng","nấu ăn","wifi"], images:["https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-02", description:"Nhà hẻm thông, khu an ninh, gần nhiều trường đại học. Phù hợp gia đình trẻ hoặc nhóm bạn." },
      { id:5, title:"Phòng trọ giá rẻ – gần bến xe Miền Đông", price:2.2, area:20, address:"TP. Thủ Đức, TP.HCM", type:"phòng trọ", amenities:["wifi"], images:["https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-05", description:"Phòng sạch sẽ, có cửa sổ, giờ giấc tự do. Đi bộ 5 phút ra bến xe Miền Đông mới." },
      { id:6, title:"Căn hộ studio mới 100% – view thoáng", price:7.2, area:30, address:"Q. Phú Nhuận, TP.HCM", type:"căn hộ mini", amenities:["wc riêng","máy lạnh","wifi"], images:["https://images.unsplash.com/photo-1549187774-b4e9b0445b41?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-09", description:"Studio mới bàn giao, nội thất cơ bản, thang máy, chỗ để xe rộng rãi. Hẻm lớn, yên tĩnh." },
      { id:7, title:"Phòng trọ có gác – bếp riêng", price:3.2, area:22, address:"Q. Tân Bình, TP.HCM", type:"phòng trọ", amenities:["wc riêng","nấu ăn","wifi"], images:["https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-04", description:"Phòng có gác lửng, bếp riêng, giờ giấc tự do. Gần sân bay Tân Sơn Nhất." },
      { id:8, title:"Ở ghép nam – phòng 25m², ngay trung tâm", price:1.8, area:25, address:"Q.1, TP.HCM", type:"ở ghép", amenities:["wifi"], images:["https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop"], createdAt:"2025-08-07", description:"Tìm 1 bạn nam ở ghép, phòng rộng rãi, ngay trung tâm, đi bộ ra công viên 23/9." },
    ];

    const state = {
      q: '', type: '', amenities: [], priceMin: 0, priceMax: 20, areaMin: 0, sort: 'mới nhất', page: 1,
    };

    // Elements
    const els = {
      grid: document.getElementById('grid'),
      count: document.getElementById('count'),
      empty: document.getElementById('empty'),
      loadMore: document.getElementById('loadMore'),
      sortWrap: document.getElementById('sortWrap'),
      sort: document.getElementById('sort'),
      q: document.getElementById('q'),
      qM: document.getElementById('q-m'),
      overlay: document.getElementById('overlay'),
      openFilter: document.getElementById('openFilter'),
      closeFilter: document.getElementById('closeFilter'),
      q2: document.getElementById('q2'),
      typeChips: document.getElementById('typeChips'),
      amenityChips: document.getElementById('amenityChips'),
      pMin: document.getElementById('pMin'),
      pMax: document.getElementById('pMax'),
      areaMin: document.getElementById('areaMin'),
      areaMinVal: document.getElementById('areaMinVal'),
      sort2: document.getElementById('sort2'),
      reset: document.getElementById('reset'),
      apply: document.getElementById('apply'),
      modal: document.getElementById('modal'),
      closeModal: document.getElementById('closeModal'),
      closeModal2: document.getElementById('closeModal2'),
      mImg: document.getElementById('mImg'),
      mTitle: document.getElementById('modal-title'),
      mAddr: document.getElementById('mAddr'),
      mArea: document.getElementById('mArea'),
      mType: document.getElementById('mType'),
      mPrice: document.getElementById('mPrice'),
      mDesc: document.getElementById('mDesc'),
      mAmen: document.getElementById('mAmen'),
    };

    // Helpers
    const fmtPrice = (n) => `${n.toFixed(1)} triệu/tháng`;
    const fmtArea = (m2) => `${m2} m²`;

    function applyFilters(data){
      let arr = data.slice();
      const k = state.q.trim().toLowerCase();
      if(k){
        arr = arr.filter(x => x.title.toLowerCase().includes(k) || x.address.toLowerCase().includes(k) || x.description.toLowerCase().includes(k));
      }
      if(state.type) arr = arr.filter(x => x.type === state.type);
      if(state.amenities.length){
        arr = arr.filter(x => state.amenities.every(a => x.amenities.includes(a)));
      }
      arr = arr.filter(x => x.price >= state.priceMin && x.price <= state.priceMax);
      arr = arr.filter(x => x.area >= state.areaMin);
      if(state.sort === 'mới nhất') arr.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));
      else if(state.sort === 'giá tăng dần') arr.sort((a,b)=> a.price - b.price);
      else if(state.sort === 'giá giảm dần') arr.sort((a,b)=> b.price - a.price);
      return arr;
    }

    function cardTemplate(item){
      const amen = item.amenities.slice(0,2).map(a=>`<span class="pill">${a}</span>`).join('');
      return `
        <article class="card" data-id="${item.id}">
          <div class="figure">
            <img src="${item.images[0]}" alt="${item.title}" loading="lazy"/>
            <div class="badge">${fmtArea(item.area)}</div>
            <div class="price">${fmtPrice(item.price)}</div>
            <button class="fav" aria-label="Yêu thích"><svg width="18" height="18"><use href="#i-heart"></use></svg></button>
          </div>
          <div class="card-body">
            <h3 class="title" title="${item.title}">${item.title}</h3>
            <div class="meta"><svg width="16" height="16"><use href="#i-pin"></use></svg>${item.address}</div>
            <div class="badges"><span class="pill"><svg width="16" height="16"><use href="#i-home"></use></svg>${item.type}</span>${amen}</div>
            <div class="actions">
              <button class="btn solid" data-action="detail">Xem chi tiết</button>
              <a class="btn link" href="tel:${PHONE}"><svg width="16" height="16"><use href="#i-phone"></use></svg> <strong>${PHONE}</strong></a>
            </div>
          </div>
        </article>`;
    }

    function render(){
      const filtered = applyFilters(LISTINGS);
      els.count.textContent = filtered.length;
      const pageSize = state.page * 6;
      const subset = filtered.slice(0, pageSize);
      els.grid.innerHTML = subset.map(cardTemplate).join('');
      els.empty.classList.toggle('hide', subset.length !== 0);
      els.loadMore.style.display = subset.length < filtered.length ? 'inline-flex' : 'none';
      document.getElementById('sortWrap').classList.toggle('hide', filtered.length <= 1);
      wireCards();
    }

    function wireCards(){
      els.grid.querySelectorAll('.fav').forEach(btn=>{
        btn.addEventListener('click',()=>btn.classList.toggle('active'))
      });
      els.grid.querySelectorAll('[data-action="detail"]').forEach(btn=>{
        btn.addEventListener('click', (e)=>{
          const card = e.target.closest('.card');
          const id = Number(card.dataset.id);
          const item = LISTINGS.find(x=>x.id===id);
          openDetail(item);
        })
      });
    }

    function openDetail(item){
      els.mImg.src = item.images[0];
      els.mImg.alt = item.title;
      els.mTitle.textContent = item.title;
      els.mAddr.textContent = item.address;
      els.mArea.textContent = fmtArea(item.area);
      els.mType.textContent = item.type;
      els.mPrice.textContent = fmtPrice(item.price);
      els.mDesc.textContent = item.description;
      els.mAmen.innerHTML = AMENITY_OPTIONS.map(a => {
        const active = item.amenities.includes(a.key);
        const cls = active ? 'pill' : 'pill';
        const opacity = active ? 1 : .5;
        return `<span class="${cls}" style="opacity:${opacity}"><svg width="16" height="16"><use href="${a.icon}"></use></svg>${a.label}</span>`;
      }).join('');
      els.modal.style.display = 'flex';
      document.body.style.overflow='hidden';
      lastFocus = document.activeElement;
      els.closeModal.focus();
    }

    function closeDetail(){
      els.modal.style.display = 'none';
      document.body.style.overflow='';
      if(lastFocus) lastFocus.focus();
    }

    // Filter UI
    function buildChips(){
      els.typeChips.innerHTML = TYPE_OPTIONS.map(t=>`<button class="chip" data-value="${t}" data-group="type">${t}</button>`).join('');
      els.amenityChips.innerHTML = AMENITY_OPTIONS.map(a=>`<button class="chip" data-value="${a.key}" data-group="amen">${a.label}</button>`).join('');
      updateChips();
      els.typeChips.addEventListener('click', (e)=>{
        const b = e.target.closest('.chip'); if(!b) return;
        const val = b.dataset.value;
        state.type = state.type === val ? '' : val; updateChips();
      });
      els.amenityChips.addEventListener('click', (e)=>{
        const b = e.target.closest('.chip'); if(!b) return;
        const val = b.dataset.value;
        const i = state.amenities.indexOf(val);
        if(i>=0) state.amenities.splice(i,1); else state.amenities.push(val);
        updateChips();
      });
    }
    function updateChips(){
      [...els.typeChips.children].forEach(b=>b.dataset.active = (b.dataset.value === state.type));
      [...els.amenityChips.children].forEach(b=>b.dataset.active = state.amenities.includes(b.dataset.value));
    }

    function openDrawer(){
      els.overlay.style.display = 'flex';
      document.body.style.overflow='hidden';
      els.q2.value = state.q; els.pMin.value = state.priceMin; els.pMax.value = state.priceMax; els.areaMin.value = state.areaMin; els.areaMinVal.textContent = `${state.areaMin} m²`; els.sort2.value = state.sort; updateChips();
    }
    function closeDrawer(){
      els.overlay.style.display = 'none';
      document.body.style.overflow='';
    }

    // Wire events
    let lastFocus = null;
    document.getElementById('year').textContent = new Date().getFullYear();
    buildChips();
    render();

    els.q.addEventListener('input', e=>{ state.q = e.target.value; state.page = 1; render(); });
    els.qM.addEventListener('input', e=>{ state.q = e.target.value; state.page = 1; render(); });
    els.sort.addEventListener('change', e=>{ state.sort = e.target.value; render(); });
    els.loadMore.addEventListener('click', ()=>{ state.page++; render(); });

    els.openFilter.addEventListener('click', ()=>{ lastFocus = document.activeElement; openDrawer(); });
    els.closeFilter.addEventListener('click', closeDrawer);
    els.overlay.addEventListener('click', (e)=>{ if(e.target === els.overlay) closeDrawer(); });

    els.areaMin.addEventListener('input', ()=>{ els.areaMinVal.textContent = `${els.areaMin.value} m²`; });

    els.reset.addEventListener('click', ()=>{
      Object.assign(state, { q:'', type:'', amenities:[], priceMin:0, priceMax:20, areaMin:0, sort:'mới nhất', page:1 });
      els.q.value = ''; els.qM.value='';
      closeDrawer(); render();
    });

    els.apply.addEventListener('click', ()=>{
      state.q = els.q2.value; state.priceMin = Math.min(+els.pMin.value || 0, +els.pMax.value || 0); state.priceMax = Math.max(+els.pMin.value || 0, +els.pMax.value || 0); if(state.priceMin>state.priceMax){ const t=state.priceMin; state.priceMin=state.priceMax; state.priceMax=t; }
      state.areaMin = +els.areaMin.value || 0; state.sort = els.sort2.value; state.page=1; closeDrawer(); render();
    });

    // Modal events
    els.closeModal.addEventListener('click', closeDetail);
    els.closeModal2.addEventListener('click', closeDetail);
    els.modal.addEventListener('click', (e)=>{ if(e.target === els.modal) closeDetail(); });
    window.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ if(els.modal.style.display==='flex') closeDetail(); if(els.overlay.style.display==='flex') closeDrawer(); }});