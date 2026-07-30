export function WorkflowDemo() {
  return (
    <div className="workflow-wrap" aria-label="مثال بصري لسير عمل آلي">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="workflow-card">
        <div className="workflow-head">
          <div><span className="live-dot" /> سير عمل نشط</div>
          <span>•••</span>
        </div>
        <div className="flow">
          <div className="flow-node">
            <span className="node-icon mail">M</span>
            <div><b>بريد جديد</b><small>Gmail trigger</small></div>
            <em>✓</em>
          </div>
          <i className="flow-line" />
          <div className="flow-node ai-node">
            <span className="node-icon ai">✦</span>
            <div><b>تحليل بالذكاء الاصطناعي</b><small>OpenAI classifies data</small></div>
            <em>✓</em>
          </div>
          <i className="flow-line" />
          <div className="flow-node">
            <span className="node-icon sheet">▦</span>
            <div><b>تحديث البيانات</b><small>Google Sheets</small></div>
            <em>✓</em>
          </div>
        </div>
        <div className="workflow-foot">
          <span>آخر تشغيل: الآن</span>
          <b><i /> تم التنفيذ بنجاح</b>
        </div>
      </div>
      <div className="floating-badge badge-time"><b>10+</b><span>ساعات<br />موفّرة أسبوعياً</span></div>
      <div className="floating-badge badge-auto"><span>⚡</span><b>Automated</b></div>
    </div>
  );
}
