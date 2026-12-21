export default function MovieActions({ record = {}, onChange }) {
  return (
    <div className="actions">
      <button type="button" className={record.favorite ? 'button selected' : 'button'} onClick={() => onChange('favorite', !record.favorite)}>
        {record.favorite ? '★ 즐겨찾기 완료' : '☆ 즐겨찾기'}
      </button>
      <button type="button" className={record.watched ? 'button selected' : 'button'} onClick={() => onChange('watched', !record.watched)}>
        {record.watched ? '✓ 감상 완료' : '감상 완료 체크'}
      </button>
    </div>
  );
}
