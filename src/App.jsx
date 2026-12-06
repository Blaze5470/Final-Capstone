import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Boxes, ChartNoAxesCombined, Coffee, Download, LayoutDashboard, Package, Plus, Search, ShoppingBag, Users, X } from 'lucide-react';
import { filterRows, readStore, summarize, writeStore } from './data.js';

const sections = [
  ['Overview', LayoutDashboard], ['Customers', Users], ['Subscriptions', Coffee],
  ['Orders', ShoppingBag], ['Inventory', Boxes]
];

const labels = {
  customers: ['Name', 'Email', 'Joined', 'Status'],
  subscriptions: ['Customer', 'Plan', 'Frequency', 'Next date', 'Status'],
  orders: ['Customer', 'Date', 'Amount', 'Status'],
  inventory: ['Item', 'Category', 'Quantity', 'Reorder at']
};

function money(n) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n); }
function customerName(data, id) { return data.customers.find(c => c.id === id)?.name || 'Unknown customer'; }
function nextId(prefix, rows) {
  const max = rows.reduce((m, row) => Math.max(m, Number(row.id.split('-')[1]) || 0), 0);
  return `${prefix}-${max + 1}`;
}
function downloadCSV(name, rows) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [keys.join(','), ...rows.map(row => keys.map(k => `"${String(row[k] ?? '').replaceAll('"', '""')}"`).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = `${name}.csv`; a.click(); URL.revokeObjectURL(url);
}

function App() {
  const [data, setData] = useState(readStore);
  const [active, setActive] = useState('Overview');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(false);
  const [notice, setNotice] = useState('');
  const stats = useMemo(() => summarize(data), [data]);

  useEffect(() => { writeStore(data); }, [data]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 2800); return () => clearTimeout(timer); }, [notice]);

  const key = active.toLowerCase();
  const rows = key === 'overview' ? [] : data[key] || [];
  const visible = filterRows(rows, query);

  function saveRecord(record) {
    setData(current => ({ ...current, [key]: [record, ...current[key]] }));
    setModal(false); setNotice('Record added successfully.');
  }
  function updateStatus(collection, id, status) {
    setData(current => ({ ...current, [collection]: current[collection].map(row => row.id === id ? { ...row, status } : row) }));
    setNotice('Status updated.');
  }
  function removeRecord(collection, id) {
    if (!window.confirm('Delete this record? This action cannot be undone.')) return;
    setData(current => ({ ...current, [collection]: current[collection].filter(row => row.id !== id) }));
    setNotice('Record deleted.');
  }
  function adjustStock(id, delta) {
    setData(current => ({ ...current, inventory: current.inventory.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item) }));
    setNotice('Inventory updated.');
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Coffee size={22}/></div><div><strong>BREW BOX</strong><span>ADMIN WORKSPACE</span></div></div>
      <div className="side-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        {sections.map(([name, Icon]) => <button key={name} className={`nav-link ${active === name ? 'selected' : ''}`} onClick={() => { setActive(name); setQuery(''); }}><Icon size={18}/><span>{name}</span>{name === 'Inventory' && stats.lowStock > 0 && <i className="nav-count">{stats.lowStock}</i>}</button>)}
      </nav>
      <div className="sidebar-bottom"><div className="coffee-note"><span className="note-icon">✦</span><strong>Thoughtfully sourced.</strong><p>One great coffee, delivered monthly.</p></div><span className="version">BREW BOX • CLASS PROJECT</span></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Brew Box <span>/</span> {active}</div><div className="topbar-right"><span className="demo-pill"><i/> Demo workspace</span><div className="avatar" aria-label="Administrator">BB</div></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">YOUR COFFEE BUSINESS, AT A GLANCE</div><h1>{active === 'Overview' ? 'Good afternoon.' : active}</h1><p>{active === 'Overview' ? 'Here is what is happening with Brew Box today.' : descriptions[active]}</p></div>
          {active !== 'Overview' && <button className="primary-btn" onClick={() => setModal(true)}><Plus size={17}/> Add {singular[key]}</button>}
        </div>

        {active === 'Overview' ? <Overview data={data} stats={stats} setActive={setActive}/> :
          <section className="panel">
            <div className="panel-toolbar"><div><h2>{active} directory</h2><p>Manage and update your Brew Box records.</p></div><div className="toolbar-actions"><label className="search-box"><Search size={16}/><input aria-label={`Search ${active}`} placeholder="Search records..." value={query} onChange={e => setQuery(e.target.value)}/>{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={14}/></button>}</label><button className="secondary-btn" onClick={() => downloadCSV(key, rows)}><Download size={15}/> Export</button></div></div>
            <div className="table-wrap"><table><thead><tr>{labels[key].map(label => <th key={label}>{label}</th>)}<th>Actions</th></tr></thead><tbody>
              {visible.map(row => <tr key={row.id}>
                {key === 'customers' && <><td><div className="person-cell"><span className="mini-avatar">{row.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</span><div><strong>{row.name}</strong><small>{row.id}</small></div></div></td><td>{row.email}</td><td>{row.joined}</td><td><Status value={row.status}/></td></>}
                {key === 'subscriptions' && <><td><strong>{customerName(data,row.customerId)}</strong><small className="cell-sub">{row.id}</small></td><td>{row.plan}</td><td>{row.frequency}</td><td>{row.nextDate}</td><td><Status value={row.status}/></td></>}
                {key === 'orders' && <><td><strong>{customerName(data,row.customerId)}</strong><small className="cell-sub">{row.id}</small></td><td>{row.date}</td><td className="amount">{money(row.amount)}</td><td><Status value={row.status}/></td></>}
                {key === 'inventory' && <><td><strong>{row.item}</strong><small className="cell-sub">{row.id}</small></td><td>{row.category}</td><td><strong>{row.quantity} {row.unit}</strong>{row.quantity <= row.reorderAt && <small className="low-label">Low stock</small>}</td><td>{row.reorderAt} {row.unit}</td></>}
                <td><div className="row-actions">
                  {key === 'inventory' ? <><button title="Decrease stock" onClick={() => adjustStock(row.id,-1)}>−</button><button title="Increase stock" onClick={() => adjustStock(row.id,1)}>+</button></> :
                    <select aria-label={`Update ${row.id} status`} value={row.status} onChange={e => updateStatus(key,row.id,e.target.value)}>{(key === 'orders' ? ['Pending','Processing','Shipped','Cancelled'] : ['Active','Paused','Cancelled']).map(s=><option key={s}>{s}</option>)}</select>}
                  <button className="delete-btn" title={`Delete ${row.id}`} onClick={() => removeRecord(key,row.id)}>×</button>
                </div></td>
              </tr>)}
              {!visible.length && <tr><td colSpan={labels[key].length+1} className="empty-cell">{query ? 'No records match your search.' : 'No records yet. Add your first record to get started.'}</td></tr>}
            </tbody></table></div>
            <div className="table-footer"><span>Showing {visible.length} of {rows.length} records</span><span>Changes save automatically on this device</span></div>
          </section>}
        <footer className="footer"><span>© 2026 Brew Box</span><span>Fresh coffee. Simple subscriptions.</span></footer>
      </div>
    </main>
    {notice && <div role="status" className="toast"><span>✓</span>{notice}</div>}
    {modal && <RecordModal type={key} data={data} onClose={() => setModal(false)} onSave={saveRecord}/>}
  </div>;
}

const descriptions = {
  Customers: 'Keep customer contact records organized in one place.',
  Subscriptions: 'Track monthly plans and upcoming renewal dates.',
  Orders: 'Follow each Brew Box order from pending to shipped.',
  Inventory: 'Monitor supplies and catch low-stock items before they run out.'
};
const singular = { customers: 'Customer', subscriptions: 'Subscription', orders: 'Order', inventory: 'Inventory Item' };

function Status({value}) { return <span className={`status status-${value.toLowerCase()}`}>{value}</span>; }

function Overview({data,stats,setActive}) {
  const bars = [34,48,42,61,53,72,64,83,70,92,78,100];
  return <>
    <div className="stat-grid">
      <Stat label="Total customers" value={stats.customers} change="Customer records" icon={Users}/>
      <Stat label="Active subscriptions" value={stats.activeSubscriptions} change="Monthly plans" icon={Coffee}/>
      <Stat label="Open orders" value={stats.openOrders} change="Pending or processing" icon={ShoppingBag}/>
      <Stat label="Inventory alerts" value={stats.lowStock} change={stats.lowStock ? 'Items at reorder level' : 'All stock levels healthy'} icon={Package} alert={stats.lowStock>0}/>
    </div>
    <div className="overview-grid">
      <section className="panel revenue-panel"><div className="panel-title"><div><h2>Order snapshot</h2><p>Recorded order value in this demo workspace</p></div><span className="chart-tag"><Activity size={14}/> Overview</span></div><div className="revenue-value">{money(stats.revenue)} <span>total order value</span></div><div className="bar-chart" aria-label="Decorative monthly activity illustration">{bars.map((h,i)=><div className="bar-column" key={i}><i style={{height:`${h}%`}}/></div>)}</div><div className="chart-months"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>DEC</span></div><p className="chart-disclaimer">Illustrative activity graphic; not historical sales data.</p></section>
      <section className="panel quick-panel"><div className="panel-title"><div><h2>Quick actions</h2><p>Jump into your daily workflow</p></div><ChartNoAxesCombined size={19}/></div>
        {[['Add a customer','Create a new customer record','Customers',Users],['Review subscriptions','Check active monthly plans','Subscriptions',Coffee],['Process orders','Update order fulfillment status','Orders',ShoppingBag],['Check inventory','Review available supplies','Inventory',Boxes]].map(([title,sub,tab,Icon])=><button className="quick-action" key={tab} onClick={()=>setActive(tab)}><span className="quick-icon"><Icon size={17}/></span><span><strong>{title}</strong><small>{sub}</small></span><b>→</b></button>)}
      </section>
    </div>
    <section className="panel recent-panel"><div className="panel-title"><div><h2>Recent orders</h2><p>Latest order activity</p></div><button className="text-btn" onClick={()=>setActive('Orders')}>View all →</button></div><div className="recent-list">{data.orders.slice(0,4).map(order=><div className="recent-row" key={order.id}><div className="order-icon"><ShoppingBag size={16}/></div><div className="recent-name"><strong>{customerName(data,order.customerId)}</strong><small>{order.id} · {order.date}</small></div><Status value={order.status}/><strong className="amount">{money(order.amount)}</strong></div>)}{!data.orders.length && <p className="empty-cell">No orders have been added yet.</p>}</div></section>
  </>;
}

function Stat({label,value,change,icon:Icon,alert}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${alert?'alert':''}`}><Icon size={18}/></span></div><strong className="stat-number">{value}</strong><small>{change}</small></div>; }

function RecordModal({type,data,onClose,onSave}) {
  const [form,setForm] = useState({});
  const [error,setError] = useState('');
  const change = (key,value) => setForm(current=>({...current,[key]:value}));
  const field = (name,label,props={}) => <label className="form-field">{label}<input required={props.required !== false} type={props.type || 'text'} min={props.min} value={form[name] ?? ''} onChange={e=>change(name,e.target.value)} placeholder={props.placeholder || ''}/></label>;
  function submit(e) {
    e.preventDefault();
    const prefix = {customers:'C',subscriptions:'S',orders:'O',inventory:'I'}[type];
    let record = {id:nextId(prefix,data[type])};
    if (type==='customers') record={...record,name:form.name.trim(),email:form.email.trim(),joined:new Date().toISOString().slice(0,10),status:'Active'};
    if (type==='subscriptions') record={...record,customerId:form.customerId,plan:'Monthly Brew Box',frequency:'Monthly',nextDate:form.nextDate,status:'Active'};
    if (type==='orders') record={...record,customerId:form.customerId,date:form.date,amount:Number(form.amount),status:'Pending'};
    if (type==='inventory') record={...record,item:form.item.trim(),category:form.category.trim(),quantity:Number(form.quantity),reorderAt:Number(form.reorderAt),unit:form.unit.trim()};
    if (['subscriptions','orders'].includes(type) && !form.customerId) { setError('Please select a customer.'); return; }
    onSave(record);
  }
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><span className="eyebrow">BREW BOX RECORDS</span><h2 id="modal-title">Add {singular[type]}</h2></div><button className="close-btn" onClick={onClose} aria-label="Close dialog">×</button></div>
    <form onSubmit={submit}>
      {type==='customers' && <>{field('name','Full name')}{field('email','Email address',{type:'email'})}</>}
      {type==='subscriptions' && <><label className="form-field">Customer<select required value={form.customerId||''} onChange={e=>change('customerId',e.target.value)}><option value="">Choose a customer</option>{data.customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>{field('nextDate','Next delivery date',{type:'date'})}</>}
      {type==='orders' && <><label className="form-field">Customer<select required value={form.customerId||''} onChange={e=>change('customerId',e.target.value)}><option value="">Choose a customer</option>{data.customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>{field('date','Order date',{type:'date'})}{field('amount','Order amount (USD)',{type:'number',min:'1'})}</>}
      {type==='inventory' && <>{field('item','Item name')}{field('category','Category')}{field('quantity','Current quantity',{type:'number',min:'0'})}{field('reorderAt','Reorder threshold',{type:'number',min:'0'})}{field('unit','Unit (bags, boxes, etc.)')}</>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button type="submit" className="primary-btn">Save record</button></div>
    </form>
  </section></div>;
}

export default App;