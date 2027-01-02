import { useState, useEffect } from 'react';
import { fetchRepertoires } from './repertoireApi.ts';
import type { Repertoire } from './types';

export function RepertoireList() {
  const [repertoires, setRepertoires] = useState<Repertoire[]>([]);

  useEffect(() => {
    fetchRepertoires().then(setRepertoires);
  }, []);

  return (
    <div>
      <h2> My Repertoires </h2>
      <ol>
        {repertoires.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ol>
    </div>
  );
}
