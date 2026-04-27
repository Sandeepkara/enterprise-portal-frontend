import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';
import { MODULE_CONFIG, type ModuleConfig, type Role } from '../utils/roleConfig';

export const useRole = () => {
  const user = useAppSelector((s) => s.auth.user);

  const role = user?.role ?? null;
  const subRole = user?.subRole ?? null;

  const allowedModules = useMemo<ModuleConfig[]>(() => {
    if (!role) return [];
    return MODULE_CONFIG.filter((m) => m.allowedRoles.includes(role));
  }, [role]);

  const canAccess = (allowedRoles: Role[]): boolean => {
    if (!role) return false;
    return allowedRoles.includes(role);
  };

  return { role, subRole, allowedModules, canAccess };
};
