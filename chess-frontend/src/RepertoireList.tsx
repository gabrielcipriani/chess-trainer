import { useState, useEffect } from 'react';
import { fetchRepertoires } from './repertoireApi.ts';
import type { Repertoire } from './types';

export function RepertoireList({
  setChosenId,
}: {
  setChosenId: (id: number) => void;
}) {
  const [repertoires, setRepertoires] = useState<Repertoire[]>([]);

  useEffect(() => {
    fetchRepertoires().then(setRepertoires);
  }, []);

  return (
    <div>
      <h2> My Repertoires </h2>
      <ol>
        {repertoires.map((r) => (
          <li key={r.id}>
            <button onClick={() => setChosenId(r.id)}>{r.name}</button>
          </li>
        ))}
      </ol>
    </div>
  );
}
