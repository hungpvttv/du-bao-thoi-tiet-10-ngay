(() => {
  const D = window.WEATHER_DATA;
  const $ = (id) => document.getElementById(id);
  let selectedPlace = 0, selectedDay = 4, metric = 'max';
  const icons = ['🌧️','🌧️','🌤️','🌤️','🌧️','☁️','☁️','🌤️','🌤️','🌤️','🌧️'];
  const dayNames = ['Đêm 21/12','Ngày 22/12','23/12','24/12','25/12','26/12','27/12','28/12','29/12','30/12','31/12'];
  $('synoptic').textContent = D.synoptic;
  $('overview').textContent = D.overview;
  $('impact').textContent = D.impact;
  const placeSelect = $('placeSelect');
  D.places.forEach((p,i) => { const o=document.createElement('option'); o.value=i; o.textContent=p.name; placeSelect.appendChild(o); });

  if (!window.echarts) {
    ['tempChart','compareChart'].forEach(id => { const el=$(id); el.innerHTML='<p class="chart-error">Không tải được thư viện biểu đồ. Vui lòng tải lại trang khi có kết nối Internet.</p>'; });
    return;
  }
  const tempChart = echarts.init($('tempChart'));
  const compareChart = echarts.init($('compareChart'));
  const fmt = v => v === null || v === undefined ? '—' : `${v}°C`;
  const pct = v => v === null || v === undefined ? '—' : `${v}%`;
  function renderTemp(){
    const p=D.places[selectedPlace];
    $('chartPlace').textContent=p.name;
    tempChart.setOption({animationDuration:450,grid:{left:42,right:20,top:24,bottom:45},tooltip:{trigger:'axis',backgroundColor:'#172c3a',borderWidth:0,textStyle:{color:'#fff'},formatter:items=>{let s=`<b>${items[0].axisValue}</b>`;items.forEach(x=>{if(x.value!==null)s+=`<br>${x.marker}${x.seriesName}: <b>${x.value}°C</b>`});return s}},xAxis:{type:'category',data:dayNames,axisLine:{lineStyle:{color:'#cfc7b9'}},axisTick:{show:false},axisLabel:{color:'#65727a',fontSize:10,interval:0}},yAxis:{type:'value',name:'°C',min:8,max:26,interval:3,splitLine:{lineStyle:{color:'#e9e4d8'}},axisLabel:{color:'#65727a',fontSize:10}},series:[{name:'Thấp nhất',type:'line',smooth:.25,connectNulls:false,symbolSize:7,lineStyle:{width:3,color:'#287c9a'},itemStyle:{color:'#287c9a'},data:p.days.map(x=>x.min)},{name:'Cao nhất',type:'line',smooth:.25,connectNulls:false,symbolSize:7,lineStyle:{width:3,color:'#a92e2b'},itemStyle:{color:'#a92e2b'},data:p.days.map(x=>x.max)}]});
  }
  function renderRail(){
    const rail=$('dayRail');rail.innerHTML='';
    D.dates.forEach((d,i)=>{const b=document.createElement('button');b.className='day-btn'+(i===selectedDay?' active':'');b.innerHTML=`<span>${i===0?'ĐÊM':i===1?'NGÀY':'THÁNG 12'}</span><b>${i<2?d.split(' ')[0]:d.split('/')[0]}</b><small>${icons[i]}</small>`;b.setAttribute('aria-pressed',i===selectedDay?'true':'false');b.addEventListener('click',()=>{selectedDay=i;renderAll()});rail.appendChild(b)});
  }
  function renderSelected(){
    const p=D.places[selectedPlace],v=p.days[selectedDay];
    $('selectedDate').textContent=dayNames[selectedDay];
    $('selectedWeather').textContent=v.weather;
    $('selectedProb').textContent=pct(v.prob);
    $('tableDate').textContent=dayNames[selectedDay];
  }
  function renderCompare(){
    const field=metric, title=metric==='max'?'Nhiệt độ cao nhất':'Nhiệt độ thấp nhất';
    $('compareTitle').textContent=`${title} · ${dayNames[selectedDay]}`;
    compareChart.setOption({
      animationDuration:350,
      grid:{left:48,right:20,top:18,bottom:100},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},backgroundColor:'#172c3a',borderWidth:0,textStyle:{color:'#fff'},formatter:items=>{const x=items[0];return `<b>${x.axisValue}</b><br>${title}: <b>${fmt(x.value)}</b>`}},
      xAxis:{type:'category',data:D.places.map(p=>p.name),axisLabel:{interval:0,rotate:45,fontSize:9,color:'#65727a'},axisTick:{show:false},axisLine:{lineStyle:{color:'#cfc7b9'}}},
      yAxis:{type:'value',name:'°C',min:8,max:26,interval:3,splitLine:{lineStyle:{color:'#e9e4d8'}},axisLabel:{color:'#65727a',fontSize:10}},
      series:[{type:'bar',barMaxWidth:24,data:D.places.map((p,i)=>({value:p.days[selectedDay][field],itemStyle:{color:i===selectedPlace?'#a92e2b':'#7c9eaa',borderRadius:[3,3,0,0]}})),label:{show:true,position:'top',fontSize:9,color:'#344650',formatter:x=>x.value==null?'':x.value}}]
    });
    compareChart.off('click');compareChart.on('click',p=>{if(p.componentType==='series'){selectedPlace=p.dataIndex;placeSelect.value=selectedPlace;renderAll()}});
  }
  function renderTable(){
    $('dataRows').innerHTML=D.places.map((p,i)=>{const v=p.days[selectedDay];return `<tr data-i="${i}" ${i===selectedPlace?'aria-current="true"':''}><td>${p.name}</td><td>${fmt(v.min)}</td><td>${fmt(v.max)}</td><td>${pct(v.prob)}</td><td>${v.wind===null?'—':`Đông Bắc · cấp ${v.wind}`}</td><td>${v.humidity===null?'—':v.humidity+'%'}</td><td>${v.weather}</td></tr>`}).join('');
    $('dataRows').querySelectorAll('tr').forEach(tr=>tr.addEventListener('click',()=>{selectedPlace=Number(tr.dataset.i);placeSelect.value=selectedPlace;renderAll()}));
  }
  function renderAll(){renderRail();renderSelected();renderTemp();renderCompare();renderTable()}
  placeSelect.addEventListener('change',e=>{selectedPlace=Number(e.target.value);renderAll()});
  document.querySelectorAll('[data-metric]').forEach(b=>b.addEventListener('click',()=>{metric=b.dataset.metric;document.querySelectorAll('[data-metric]').forEach(x=>x.classList.toggle('active',x===b));renderCompare()}));
  window.addEventListener('resize',()=>{tempChart.resize();compareChart.resize()});
  renderAll();
})();
