
import type { User } from './types';

/**
 * Higher-order function to check user roles.
 * In a real application, you would get the current user from the session.
 * For now, we'll pass the user object directly.
 *
 * @param roles - An array of roles that are allowed to access the resource.
 * @returns A function that takes a user and returns true if the user has one of the required roles.
 */
export const checkRole = (roles: Array<User['role']>) => {
  return async (user: User | null | undefined): Promise<boolean> => {
    if (!user) {
      // Not authenticated
      return false;
    }

    if (!roles.includes(user.role)) {
      // Access denied
      return false;
    }

    return true;
  };
};

/**
 * Example of how you might protect an API route or server action.
 *
 * import { checkRole } from '@/lib/auth';
 * import { mockUser } from '@/lib/mock-data'; // Or get user from session
 *
 * export async function protectedAdminAction() {
 *   const hasAccess = await checkRole(['admin'])(mockUser);
 *
 *   if (!hasAccess) {
 *     throw new Error('Access Denied: You do not have permission to perform this action.');
 *   }
 *
 *   // ... rest of the action logic
 * }
 */
