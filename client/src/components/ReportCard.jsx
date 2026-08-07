function ReportCard({ title, children }) {
  return (
    <section className="report-card">

      <h2>{title}</h2>

      <div className="report-content">
        {children}
      </div>

    </section>
  );
}

export default ReportCard;