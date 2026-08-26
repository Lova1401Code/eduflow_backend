import { RequestUser } from '../guards/jwt-auth.guard';
import { UnauthorizedError } from '../domain/domain-error';

export const ADMIN_ROLES = ['super_admin', 'admin'];

export function isSuperAdmin(user: RequestUser): boolean {
  return user.role === 'super_admin';
}

export function isAdmin(user: RequestUser): boolean {
  return ADMIN_ROLES.includes(user.role);
}

export function isTeacher(user: RequestUser): boolean {
  return user.role === 'teacher';
}

export function isParent(user: RequestUser): boolean {
  return user.role === 'parent';
}

export function isStudent(user: RequestUser): boolean {
  return user.role === 'student';
}