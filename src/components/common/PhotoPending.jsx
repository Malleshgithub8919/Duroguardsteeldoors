export default function PhotoPending({ label, tone = 'light' }) {
  return (
    <div className={`photo-pending photo-pending--${tone}`}>
      <p className="photo-pending__eyebrow">Photography pending</p>
      <p className="photo-pending__label">{label}</p>
    </div>
  );
}
