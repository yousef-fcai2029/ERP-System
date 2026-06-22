/*  DATA (sample / static) */
const pages = [
{ id:'dashboard', group:'عام', label:'لوحة التحكم', icon:'▦' },
{ id:'products',  group:'التشغيل', label:'المنتجات', icon:'◆' },
{ id:'inventory', group:'التشغيل', label:'المخزون', icon:'▣' },
{ id:'purchasing',group:'التشغيل', label:'المشتريات', icon:'▤' },
{ id:'manufacturing', group:'التشغيل', label:'التصنيع', icon:'⚙' },
{ id:'sales',     group:'التشغيل', label:'المبيعات', icon:'▲' },
{ id:'finance',   group:'التحليل', label:'المالية', icon:'$' },
{ id:'reports',   group:'التحليل', label:'التقارير', icon:'▥' },
{ id:'contacts',  group:'عام', label:'جهات الاتصال', icon:'◎' },
{ id:'users',     group:'عام', label:'المستخدمون', icon:'◉' },
{ id:'approvals', group:'التحكم', label:'الموافقات', icon:'✓' },
{ id:'audit',     group:'التحكم', label:'سجل النظام', icon:'⟳' },
];

const data = {
products: [
    {code:'P001', name:'صفائح الفولاذ', type:'خام', class:'orange', cat:'معادن', unit:'كجم', qty:2400, cost:8.5},
    {code:'P002', name:'قضبان حديدية', type:'خام', class:'orange', cat:'معادن', unit:'متر', qty:1850, cost:12},
    {code:'P003', name:'هيكل نصف مصنع A', type:'نصف مصنع', class:'blue', cat:'هياكل', unit:'قطعة', qty:340, cost:180},
    {code:'P004', name:'هيكل صناعي A', type:'نهائي', class:'green', cat:'منتجات نهائية', unit:'قطعة', qty:86, cost:450},
    {code:'P005', name:'هيكل صناعي B', type:'نهائي', class:'green', cat:'منتجات نهائية', unit:'قطعة', qty:62, cost:680},
    {code:'P006', name:'البراغي والمسامير', type:'خام', class:'orange', cat:'مستلزمات', unit:'علبة', qty:500, cost:25},
    {code:'P007', name:'طلاء صناعي', type:'خام', class:'orange', cat:'كيماويات', unit:'لتر', qty:300, cost:45},
    {code:'P008', name:'لوحة تحكم كهربائية', type:'نصف مصنع', class:'blue', cat:'كهربيات', unit:'قطعة', qty:120, cost:320},
],
inventory: [
    {code:'P001', name:'صفائح الفولاذ', type:'خام', class:'orange', unit:'كجم', qty:2400, value:20400},
    {code:'P002', name:'قضبان حديدية', type:'خام', class:'orange', unit:'متر', qty:1850, value:22200},
    {code:'P003', name:'هيكل نصف مصنع A', type:'نصف مصنع', class:'blue', unit:'قطعة', qty:340, value:61200},
    {code:'P004', name:'هيكل صناعي A', type:'نهائي', class:'green', unit:'قطعة', qty:86, value:38700},
    {code:'P005', name:'هيكل صناعي B', type:'نهائي', class:'green', unit:'قطعة', qty:62, value:42160},
    {code:'P006', name:'البراغي والمسامير', type:'خام', class:'orange', unit:'علبة', qty:500, value:12500},
    {code:'P007', name:'طلاء صناعي', type:'خام', class:'orange', unit:'لتر', qty:300, value:13500},
    {code:'P008', name:'لوحة تحكم كهربائية', type:'نصف مصنع', class:'blue', unit:'قطعة', qty:120, value:38400},
],
purchasing: [
    {ref:'PO-2024-001', supplier:'شركة الفولاذ المتحدة', product:'صفائح الفولاذ', qty:'500 كجم', total:4250, date:'2024-06-01', status:'معتمد', class:'green'},
    {ref:'PO-2024-002', supplier:'مؤسسة المعادن الكبرى', product:'قضبان حديدية', qty:'200 متر', total:2400, date:'2024-06-05', status:'انتظار', class:'orange'},
    {ref:'PO-2024-003', supplier:'شركة الفولاذ المتحدة', product:'البراغي والمسامير', qty:'100 علبة', total:2500, date:'2024-06-08', status:'مسودة', class:'gray'},
    {ref:'PO-2024-004', supplier:'مؤسسة المعادن الكبرى', product:'طلاء صناعي', qty:'50 لتر', total:2250, date:'2024-05-28', status:'معتمد', class:'green'},
    {ref:'PO-2024-005', supplier:'توريدات الخليج', product:'صفائح الفولاذ', qty:'800 كجم', total:6640, date:'2024-05-20', status:'معتمد', class:'green'},
],
manufacturing: [
    {ref:'MO-2024-001', product:'هيكل صناعي A', qty:'20 قطعة', cost:9000, status:'مكتمل', class:'green'},
    {ref:'MO-2024-002', product:'هيكل صناعي B', qty:'15 قطعة', cost:10200, status:'جاري', class:'orange'},
    {ref:'MO-2024-003', product:'هيكل نصف مصنع A', qty:'50 قطعة', cost:9000, status:'انتظار', class:'gray'},
    {ref:'MO-2024-004', product:'هيكل صناعي A', qty:'30 قطعة', cost:13500, status:'معتمد', class:'blue'},
],
sales: [
    {ref:'SO-2024-001', client:'مجموعة البناء الحديث', product:'هيكل صناعي A', qty:10, price:750, total:7500, date:'2024-06-02', status:'فُسلّم', class:'green'},
    {ref:'SO-2024-002', client:'شركة المقاولات الخليجية', product:'هيكل صناعي B', qty:8, price:1100, total:8800, date:'2024-06-07', status:'مؤكد', class:'blue'},
    {ref:'SO-2024-003', client:'مصنع الهياكل المتقدمة', product:'هيكل صناعي A', qty:15, price:750, total:11250, date:'2024-06-09', status:'انتظار', class:'orange'},
    {ref:'SO-2024-004', client:'مجموعة البناء الحديث', product:'هيكل صناعي B', qty:5, price:1100, total:5500, date:'2024-05-25', status:'فُسلّم', class:'green'},
    {ref:'SO-2024-005', client:'شركة المقاولات الخليجية', product:'هيكل صناعي A', qty:20, price:750, total:15000, date:'2024-06-10', status:'مسودة', class:'gray'},
],
finance: [
    {op:'استلام خامات من المورد', ref:'PO-2024-001', date:'2024-06-01', type:'مصروف', class:'red', amount:4250},
    {op:'بيع منتج للعميل', ref:'SO-2024-001', date:'2024-06-02', type:'إيراد', class:'green', amount:7500},
    {op:'تكلفة إنتاج', ref:'MO-2024-001', date:'2024-06-01', type:'تكلفة إنتاج', class:'orange', amount:9000},
    {op:'مصاريف تشغيل', ref:'PO-2024-002', date:'2024-06-05', type:'مصروف', class:'red', amount:2400},
    {op:'بيع منتج للعميل', ref:'SO-2024-002', date:'2024-06-07', type:'إيراد', class:'green', amount:8800},
],
contacts: {
    customers:[
    {code:'C003', name:'مجموعة البناء الحديث', phone:'0551239876', city:'الرياض', balance:45000},
    {code:'C004', name:'شركة المقاولات الخليجية', phone:'0508765432', city:'الدمام', balance:32000},
    {code:'C005', name:'مصنع الهياكل المتقدمة', phone:'0561234567', city:'الخبر', balance:18500},
    ],
    suppliers:[
    {code:'S001', name:'شركة الفولاذ المتحدة', phone:'0541112233', city:'جدة', balance:12000},
    {code:'S002', name:'مؤسسة المعادن الكبرى', phone:'0533344556', city:'الرياض', balance:6800},
    ]
},
users: [
    {code:'U001', name:'أحمد المنصوري', email:'ahmed@alraed.com', role:'مدير مصنع', last:'2024-06-09 10:30', status:'نشط', class:'green'},
    {code:'U002', name:'فاطمة العلي', email:'fatima@alraed.com', role:'محاسب', last:'2024-06-09 09:15', status:'نشط', class:'green'},
    {code:'U003', name:'خالد الراشد', email:'khaled@alraed.com', role:'مدير مخازن', last:'2024-06-08 16:00', status:'نشط', class:'green'},
    {code:'U004', name:'سارة محمود', email:'sara@alraed.com', role:'موظف مبيعات', last:'2024-06-09 08:45', status:'نشط', class:'green'},
    {code:'U005', name:'عمر البكر', email:'omar@alraed.com', role:'موظف إنتاج', last:'2024-06-05 14:20', status:'غير نشط', class:'gray'},
],
approvals: [
    {ref:'PO-2024-002', title:'أمر شراء', by:'خالد الراشد', date:'2024-06-05', amount:2400, status:'انتظار'},
    {ref:'MO-2024-003', title:'أمر إنتاج', by:'عمر البكر', date:'2024-06-10', amount:9000, status:'انتظار'},
    {ref:'SO-2024-005', title:'طلب مبيعات', by:'سارة محمود', date:'2024-06-10', amount:15000, status:'مسودة'},
],
audit: [
    {user:'أحمد المنصوري', action:'اعتماد أمر شراء', target:'PO-2024-001', type:'اعتماد', class:'green', time:'2024-06-09 10:32'},
    {user:'سارة محمود', action:'إنشاء طلب مبيعات', target:'SO-2024-003', type:'إنشاء', class:'orange', time:'2024-06-09 09:15'},
    {user:'خالد الراشد', action:'تحديث مخزون', target:'صفائح الفولاذ +500 كجم', type:'تعديل', class:'blue', time:'2024-06-08 16:20'},
    {user:'فاطمة العلي', action:'تغيير سعر منتج', target:'هيكل صناعي A: 700 → 750', type:'تعديل', class:'blue', time:'2024-06-08 14:05'},
    {user:'أحمد المنصوري', action:'إنشاء أمر إنتاج', target:'MO-2024-004', type:'إنشاء', class:'orange', time:'2024-06-07 11:30'},
]
};

/*  HELPERS  */
const fmt = n => Number(n).toLocaleString('ar-EG');
const badge = (text, cls) => `<span class="badge ${cls}">${text}</span>`;

/*  PAGE RENDERERS */
function renderDashboard(){
return `
    <div class="kpis">
    <div class="kpi" style="--accent:#E8930F"><div class="label">أوامر إنتاج نشطة</div><div class="value">4 أوامر</div><div class="delta up">▲ مكتمل هذا الأسبوع</div></div>
    <div class="kpi" style="--accent:#4C8FCB"><div class="label">قيمة المخزون</div><div class="value mono">185,400 ر.س</div><div class="delta up">▲ 8% هذا الشهر</div></div>
    <div class="kpi" style="--accent:#E25C4F"><div class="label">تكلفة الإنتاج</div><div class="value mono">41,000 ر.س</div><div class="delta down">▼ 4% عن الماضي</div></div>
    <div class="kpi" style="--accent:#3FB873"><div class="label">إجمالي المبيعات — يونيو</div><div class="value mono">72,000 ر.س</div><div class="delta up">▲ 24% عن الشهر الماضي</div></div>
    </div>
    <div class="two-col">
    <div class="panel">
        <div class="panel-head"><h3>آخر الأحداث</h3><span class="sub">سجل مباشر</span></div>
        <div>
        ${data.audit.slice(0,5).map(a=>`
            <div style="display:flex;justify-content:space-between;padding:12px 18px;border-bottom:1px solid var(--line)">
            <div><div style="font-weight:600;font-size:13px">${a.action} — ${a.user}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-dim)">${a.target}</div></div>
            <div class="mono" style="font-size:11px;color:var(--text-dim);white-space:nowrap">${a.time}</div>
            </div>`).join('')}
        </div>
    </div>
    <div class="panel">
        <div class="panel-head"><h3>توزيع المخزون</h3></div>
        <div style="padding:18px">
        ${(()=>{
            const total = data.inventory.reduce((s,i)=>s+i.value,0);
            const groups = {'خام':0,'نصف مصنع':0,'نهائي':0};
            data.inventory.forEach(i=> groups[i.type]+=i.value);
            const colors = {'خام':'var(--orange)','نصف مصنع':'var(--blue)','نهائي':'var(--green)'};
            return Object.entries(groups).map(([k,v])=>{
            const pct = Math.round(v/total*100);
            return `<div style="margin-bottom:14px">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
                <span>${k}</span><span class="mono">${pct}%</span>
                </div>
                <div style="height:6px;background:var(--panel-2);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:${pct}%;background:${colors[k]}"></div>
                </div></div>`;
            }).join('');
        })()}
        </div>
    </div>
    </div>`;
}

function renderProducts(){
return `<div class="panel"><table>
    <thead><tr><th>الرمز</th><th>الاسم</th><th>النوع</th><th>التصنيف</th><th>الوحدة</th><th>الكمية</th><th>التكلفة</th></tr></thead>
    <tbody>${data.products.map(p=>`
    <tr><td class="mono">${p.code}</td><td>${p.name}</td><td>${badge(p.type,p.class)}</td>
    <td>${p.cat}</td><td>${p.unit}</td><td class="mono">${fmt(p.qty)}</td><td class="amt mono">${p.cost} ر.س</td></tr>`).join('')}
    </tbody></table></div>`;
}

function renderInventory(){
return `<div class="panel"><table>
    <thead><tr><th>الرمز</th><th>الاسم</th><th>النوع</th><th>الكمية</th><th>الوحدة</th><th>قيمة المخزون</th></tr></thead>
    <tbody>${data.inventory.map(i=>`
    <tr><td class="mono">${i.code}</td><td>${i.name}</td><td>${badge(i.type,i.class)}</td>
    <td class="mono">${fmt(i.qty)}</td><td>${i.unit}</td><td class="amt mono">${fmt(i.value)} ر.س</td></tr>`).join('')}
    </tbody></table></div>`;
}

function renderPurchasing(){
return `<div class="panel"><table>
    <thead><tr><th>الرقم</th><th>المورد</th><th>المنتج</th><th>الكمية</th><th>الإجمالي</th><th>التاريخ</th><th>الحالة</th></tr></thead>
    <tbody>${data.purchasing.map(p=>`
    <tr><td class="mono">${p.ref}</td><td>${p.supplier}</td><td>${p.product}</td><td>${p.qty}</td>
    <td class="amt mono">${fmt(p.total)} ر.س</td><td class="mono">${p.date}</td><td>${badge(p.status,p.class)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

function renderManufacturing(){
return `<div class="panel"><table>
    <thead><tr><th>الرقم</th><th>المنتج</th><th>الكمية</th><th>التكلفة</th><th>الحالة</th></tr></thead>
    <tbody>${data.manufacturing.map(m=>`
    <tr><td class="mono">${m.ref}</td><td>${m.product}</td><td>${m.qty}</td>
    <td class="amt mono">${fmt(m.cost)} ر.س</td><td>${badge(m.status,m.class)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

function renderSales(){
const totalRevenue = data.sales.reduce((s,o)=>s+o.total,0);
const delivered = data.sales.filter(o=>o.status==='فُسلّم').length;
const pending = data.sales.filter(o=>o.status==='انتظار').length;
return `
    <div class="kpis">
    <div class="kpi" style="--accent:#E8930F"><div class="label">إجمالي الإيراد</div><div class="value mono">${fmt(totalRevenue)} ر.س</div></div>
    <div class="kpi" style="--accent:#3FB873"><div class="label">فُسلّم</div><div class="value">${delivered}</div></div>
    <div class="kpi" style="--accent:#E8930F"><div class="label">قيد التنفيذ</div><div class="value">${pending}</div></div>
    <div class="kpi" style="--accent:#4C8FCB"><div class="label">إجمالي الطلبات</div><div class="value">${data.sales.length}</div></div>
    </div>
    <div class="panel"><table>
    <thead><tr><th>الرقم</th><th>العميل</th><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th><th>التاريخ</th><th>الحالة</th></tr></thead>
    <tbody>${data.sales.map(o=>`
        <tr><td class="mono">${o.ref}</td><td>${o.client}</td><td>${o.product}</td><td class="mono">${o.qty}</td>
        <td class="mono">${fmt(o.price)} ر.س</td><td class="amt mono">${fmt(o.total)} ر.س</td>
        <td class="mono">${o.date}</td><td>${badge(o.status,o.class)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

function renderFinance(){
const revenue = data.finance.filter(f=>f.type==='إيراد').reduce((s,f)=>s+f.amount,0);
const expense = data.finance.filter(f=>f.type!=='إيراد').reduce((s,f)=>s+f.amount,0);
return `
    <div class="kpis" style="grid-template-columns:repeat(3,1fr)">
    <div class="kpi" style="--accent:#3FB873"><div class="label">صافي الربح</div><div class="value mono">${fmt(revenue-expense)} ر.س</div></div>
    <div class="kpi" style="--accent:#E25C4F"><div class="label">إجمالي المصاريف</div><div class="value mono">${fmt(expense)} ر.س</div></div>
    <div class="kpi" style="--accent:#3FB873"><div class="label">إجمالي الإيرادات</div><div class="value mono">${fmt(revenue)} ر.س</div></div>
    </div>
    <div class="panel">
    <div class="panel-head"><h3>القيود المحاسبية — آخر العمليات</h3></div>
    <table><thead><tr><th>العملية</th><th>النوع</th><th>المبلغ</th><th>التاريخ</th><th>مرجع</th></tr></thead>
    <tbody>${data.finance.map(f=>`
        <tr><td>${f.op}</td><td>${badge(f.type,f.class)}</td>
        <td class="amt mono">${fmt(f.amount)} ر.س</td><td class="mono">${f.date}</td><td class="mono" style="color:var(--text-dim)">${f.ref}</td></tr>`).join('')}
    </tbody></table>
    </div>`;
}

function renderReports(){
return `<div class="grid-2">
    <div class="panel"><div class="panel-head"><h3>أكثر المنتجات ربحًا</h3></div>
    <div style="padding:8px 0">
        ${data.products.filter(p=>p.type==='نهائي').sort((a,b)=>b.cost-a.cost).map(p=>`
        <div style="display:flex;justify-content:space-between;padding:12px 18px;border-bottom:1px solid var(--line)">
            <span>${p.name}</span><span class="amt mono">${fmt(p.cost)} ر.س / وحدة</span>
        </div>`).join('')}
    </div></div>
    <div class="panel"><div class="panel-head"><h3>ملخص المخزون حسب النوع</h3></div>
    <div style="padding:8px 0">
        ${(()=>{
        const groups={};
        data.inventory.forEach(i=>{ groups[i.type]=(groups[i.type]||0)+i.value; });
        return Object.entries(groups).map(([k,v])=>`
            <div style="display:flex;justify-content:space-between;padding:12px 18px;border-bottom:1px solid var(--line)">
            <span>${k}</span><span class="amt mono">${fmt(v)} ر.س</span>
            </div>`).join('');
        })()}
    </div></div>
</div>`;
}

function renderContacts(){
const card = c => `
    <div class="panel" style="padding:18px">
    <div class="mono" style="font-size:11px;color:var(--text-dim);margin-bottom:6px">${c.code}</div>
    <div style="font-weight:700;font-size:14.5px;margin-bottom:4px">${c.name}</div>
    <div style="font-size:12px;color:var(--text-dim);margin-bottom:10px" class="mono">${c.phone} — ${c.city}</div>
    <div style="font-size:11px;color:var(--text-dim)">الرصيد</div>
    <div class="amt mono" style="font-size:16px;font-weight:700">${fmt(c.balance)} ر.س</div>
    </div>`;
return `
    <div style="display:flex;gap:8px;margin-bottom:16px">
    <button class="btn primary" onclick="switchContactsTab('customers')" id="tabCustomers">العملاء</button>
    <button class="btn" onclick="switchContactsTab('suppliers')" id="tabSuppliers">الموردون</button>
    </div>
    <div class="grid-2" id="contactsGrid" style="grid-template-columns:repeat(3,1fr)">${data.contacts.customers.map(card).join('')}</div>`;
}
function switchContactsTab(tab){
const card = c => `
    <div class="panel" style="padding:18px">
    <div class="mono" style="font-size:11px;color:var(--text-dim);margin-bottom:6px">${c.code}</div>
    <div style="font-weight:700;font-size:14.5px;margin-bottom:4px">${c.name}</div>
    <div style="font-size:12px;color:var(--text-dim);margin-bottom:10px" class="mono">${c.phone} — ${c.city}</div>
    <div style="font-size:11px;color:var(--text-dim)">الرصيد</div>
    <div class="amt mono" style="font-size:16px;font-weight:700">${fmt(c.balance)} ر.س</div>
    </div>`;
document.getElementById('contactsGrid').innerHTML = data.contacts[tab].map(card).join('');
document.getElementById('tabCustomers').className = tab==='customers' ? 'btn primary' : 'btn';
document.getElementById('tabSuppliers').className = tab==='suppliers' ? 'btn primary' : 'btn';
}

function renderUsers(){
return `<div class="panel"><table>
    <thead><tr><th>الرمز</th><th>الاسم</th><th>البريد</th><th>الدور</th><th>آخر دخول</th><th>الحالة</th></tr></thead>
    <tbody>${data.users.map(u=>`
    <tr><td class="mono">${u.code}</td><td>${u.name}</td><td class="mono" style="color:var(--text-dim)">${u.email}</td>
    <td>${u.role}</td><td class="mono">${u.last}</td><td>${badge(u.status,u.class)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

function renderApprovals(){
return data.approvals.map(a=>`
    <div class="panel" style="padding:16px 18px;display:flex;justify-content:space-between;align-items:center">
    <div>
        <div style="font-weight:600;font-size:13.5px">${a.title} — ${a.ref}</div>
        <div style="font-size:11.5px;color:var(--text-dim)">طلب بواسطة: ${a.by} · ${a.date}</div>
    </div>
    <div style="display:flex;align-items:center;gap:10px">
        <span class="amt mono" style="font-size:15px;font-weight:700">${fmt(a.amount)} ر.س</span>
        ${badge(a.status, a.status==='انتظار'?'orange':'gray')}
        <button class="btn primary" style="padding:6px 12px">اعتماد</button>
        <button class="btn" style="padding:6px 12px;color:var(--red);border-color:var(--red)">رفض</button>
    </div>
    </div>`).join('');
}

function renderAudit(){
return `<div class="panel"><table>
    <thead><tr><th>المستخدم</th><th>الإجراء</th><th>الهدف</th><th>النوع</th><th>التوقيت</th></tr></thead>
    <tbody>${data.audit.map(a=>`
    <tr><td>${a.user}</td><td>${a.action}</td><td class="mono" style="color:var(--text-dim)">${a.target}</td>
    <td>${badge(a.type,a.class)}</td><td class="mono">${a.time}</td></tr>`).join('')}
    </tbody></table></div>`;
}

const renderers = {
dashboard: renderDashboard, products: renderProducts, inventory: renderInventory,
purchasing: renderPurchasing, manufacturing: renderManufacturing, sales: renderSales,
finance: renderFinance, reports: renderReports, contacts: renderContacts,
users: renderUsers, approvals: renderApprovals, audit: renderAudit
};

/* PP INIT  */
function buildNav(){
const groups = {};
pages.forEach(p=>{ (groups[p.group] = groups[p.group]||[]).push(p); });
document.getElementById('navList').innerHTML = Object.entries(groups).map(([g, items])=>`
    <div class="nav-group">
    <div class="nav-label">${g}</div>
    ${items.map(p=>`<button class="nav-item" data-page="${p.id}"><span class="ic">${p.icon}</span><span class="label">${p.label}</span></button>`).join('')}
    </div>`).join('');
}

function buildPages(){
document.getElementById('contentArea').innerHTML = pages.map(p=>`
    <section class="page" id="page-${p.id}">
    <div class="page-title">${p.label}</div>
    ${renderers[p.id] ? renderers[p.id]() : '<div class="empty">لا توجد بيانات بعد</div>'}
    </section>`).join('');
}

function goTo(pageId){
document.querySelectorAll('.page').forEach(el=> el.classList.toggle('active', el.id==='page-'+pageId));
document.querySelectorAll('.nav-item').forEach(el=> el.classList.toggle('active', el.dataset.page===pageId));
const p = pages.find(p=>p.id===pageId);
document.getElementById('pageTitle').textContent = p ? p.label : '';
}

document.addEventListener('click', e=>{
const item = e.target.closest('.nav-item');
if(item) goTo(item.dataset.page);
});

buildNav();
buildPages();
goTo('dashboard');