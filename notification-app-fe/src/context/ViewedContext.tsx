import { createContext, useContext, useEffect, useState } from 'react';

const ViewedContext = createContext<any>(null);

export const useViewed = () => useContext(ViewedContext);

export function ViewedProvider({ children }: any) {
const [viewed, setViewed] = useState<Set<string>>(new Set());

useEffect(() => {
const saved = localStorage.getItem('viewed');

if (saved) {
  setViewed(new Set(JSON.parse(saved)));
}

}, []);

const markViewed = (id: string) => {
const updated = new Set(viewed).add(id);

setViewed(updated);

localStorage.setItem(
  'viewed',
  JSON.stringify([...updated])
);


};

return (
<ViewedContext.Provider value={{ viewed, markViewed }}>
{children}
</ViewedContext.Provider>
);
}
