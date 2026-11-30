import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { ReactNode } from 'react';
import type { RootState } from '../app/store';

export default function Private({ children }: { children: ReactNode }) {
  const user = useSelector((s: RootState) => s.user.user);
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
}