import { useState } from 'react';
import { RepertoireList } from './RepertoireList';
import { RepertoireEditor } from './RepertoireEditor';

export function App() {
  const [chosenId, setChosenId] = useState<number | null>(null);
  if (chosenId === null) {
    return <RepertoireList setChosenId={setChosenId} />;
  } else {
    return (
      <>
        <button onClick={() => setChosenId(null)}>Back to list</button>
        <RepertoireEditor repertoireId={chosenId} />
      </>
    );
  }
}
