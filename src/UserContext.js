import { createContext, useContext, useMemo, useState } from 'react';

const UserContext = createContext({
  name: '',
  centre: '',
  setUser: () => {},
});

/** Holds the name + service centre captured on the details screen. */
export function UserProvider({ children }) {
  const [user, setUser] = useState({ name: '', centre: '' });

  const value = useMemo(() => ({ ...user, setUser }), [user]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext);
}
