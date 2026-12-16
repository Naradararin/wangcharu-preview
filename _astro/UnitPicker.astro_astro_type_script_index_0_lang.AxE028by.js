import{n as e}from"./lead.Bv-_w5uh.js";var t=document.querySelector(`[data-pick]`),n=JSON.parse(t.dataset.cfg),r=t.querySelector(`[data-select]`),i=t.querySelector(`[data-out]`),a=[...t.querySelectorAll(`.lot[data-plot]`)],o=e=>e.toLocaleString(`th-TH`);function s(e,t=!0){let s=n.units.find(t=>t.plot===e);if(!s)return;r.value=e,a.forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.plot===e)));let l=a.find(t=>t.dataset.plot===e);if(l&&c.scrollWidth>c.clientWidth){let e=c.getBoundingClientRect(),t=l.getBoundingClientRect();(t.left<e.left||t.right>e.right)&&(c.scrollLeft+=t.left-e.left+(t.width-e.width)/2)}let u=s.price-n.minPrice;if(i.innerHTML=`
      <p class="no">บ้านเลขที่ ${s.no}${s.corner?` · แปลงมุม`:``}</p>
      <p class="price">${o(s.price)} <small>บาท</small></p>
      <p class="diff">${u?`สูงกว่าหลังที่ราคาต่ำสุด ${o(u)} บาท`:`ราคาต่ำสุดที่ยังขาย`}</p>
      <dl>
        <dt>สถานะ</dt><dd>${s.model?n.status.model:n.status.building}<small>ตามผังโครงการ ${n.asOf}</small></dd>
        <dt>ที่ดิน</dt><dd>${s.land.toFixed(1)} ตร.ว.</dd>
        <dt>หน้าบ้าน</dt><dd>หันทิศ${s.face}<small>ประมาณจากผังโครงการ</small></dd>
        <dt>จ่ายก่อนโอน</dt><dd>${o(n.pre)} บาท</dd>
        <dt>จ่ายวันโอน</dt><dd>${o(s.price-n.pre)} บาท</dd>
        <dt>ส่วนกลาง 3 ปี</dt><dd>ประมาณ ${o(s.cam)} บาท<small>เก็บวันโอน</small></dd>
      </dl>
      <div class="go">
        <a class="btn gold" href="#contact">นัดชมแปลง ${e}</a>
        <a class="link" href="${n.base}/loan/?unit=${e}">คำนวณค่างวด</a>
        <a class="link" href="${n.base}/sun/?unit=${e}">ดูแดดและเงา</a>
        <a class="link" href="${n.base}/masterplan/?unit=${e}">ดูตำแหน่งบนผัง 3 มิติ</a>
      </div>`,t){let t=new URL(location.href);t.searchParams.set(`unit`,e),history.replaceState(null,``,t)}document.dispatchEvent(new CustomEvent(`wc:unit`,{detail:e}))}var c=document.querySelector(`.plan-scroll`);c.scrollLeft=(c.scrollWidth-c.clientWidth)/2,r.addEventListener(`change`,()=>s(r.value)),a.forEach(e=>{e.addEventListener(`click`,()=>s(e.dataset.plot)),e.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),s(e.dataset.plot))})}),addEventListener(`DOMContentLoaded`,()=>s(e(n.units.map(e=>e.plot))||n.first,!1),{once:!0});