'use client';

import { useState } from 'react';
import { useRecords } from '@/components/RecordProvider';
import MovieActions from '@/components/MovieActions';

export default function ReviewEditor({ id }) {
  const { records, changeRecord } = useRecords();
  const record = records[id] || {};
  const [note, setNote] = useState(record.note || '');
  const [saved, setSaved] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    changeRecord(id, 'note', note.trim());
    setSaved(true);
  }

  return (
    <section className="review-panel">
      <h2>나의 감상 기록</h2>
      <MovieActions record={record} onChange={(field, value) => changeRecord(id, field, value)} />
      <form onSubmit={handleSubmit}>
        <label htmlFor="review">한 줄 감상</label>
        <textarea id="review" value={note} maxLength={100} placeholder="영화에서 느낀 점을 기록해 보세요." onChange={(e) => { setNote(e.target.value); setSaved(false); }} />
        <div className="review-bottom">
          <span className="muted">{note.length}/100자</span>
          <button type="submit" className="primary">감상 저장</button>
        </div>
        {saved && <p className="success">감상 기록이 저장되었습니다.</p>}
      </form>
    </section>
  );
}
