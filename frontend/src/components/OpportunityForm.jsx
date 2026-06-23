const stages=['New','Contacted','Qualified','Proposal Sent','Won','Lost']; const priorities=['Low','Medium','High'];
export default function OpportunityForm({ form, setForm, onSubmit, editing, cancel }){
  const set=(k,v)=>setForm({...form,[k]:v});
  return <form className="card form" onSubmit={onSubmit}>
    <h2>{editing?'Edit Opportunity':'Create Opportunity'}</h2>
    <div className="grid"><input required placeholder="Customer / company name" value={form.customerName||''} onChange={e=>set('customerName',e.target.value)}/><input placeholder="Contact person" value={form.contactName||''} onChange={e=>set('contactName',e.target.value)}/><input placeholder="Contact email" value={form.contactEmail||''} onChange={e=>set('contactEmail',e.target.value)}/><input placeholder="Contact phone" value={form.contactPhone||''} onChange={e=>set('contactPhone',e.target.value)}/></div>
    <textarea required placeholder="Requirement / need summary" value={form.requirement||''} onChange={e=>set('requirement',e.target.value)} />
    <div className="grid"><input type="number" min="0" placeholder="Estimated value" value={form.estimatedValue||''} onChange={e=>set('estimatedValue',e.target.value)}/><select value={form.stage||'New'} onChange={e=>set('stage',e.target.value)}>{stages.map(s=><option key={s}>{s}</option>)}</select><select value={form.priority||'Medium'} onChange={e=>set('priority',e.target.value)}>{priorities.map(p=><option key={p}>{p}</option>)}</select><input type="date" value={(form.nextFollowUpDate||'').slice(0,10)} onChange={e=>set('nextFollowUpDate',e.target.value)}/></div>
    <textarea placeholder="Notes" value={form.notes||''} onChange={e=>set('notes',e.target.value)} />
    <div className="actions"><button>{editing?'Update':'Add'}</button>{editing&&<button type="button" className="secondary" onClick={cancel}>Cancel</button>}</div>
  </form>
}
