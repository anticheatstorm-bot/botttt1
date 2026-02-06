export type Permission = string;

export interface PermissionContext {
  userId: string;
  roles: string[];
  permissions: Permission[];
}

export class PermissionChecker {
  constructor(private rolePermissions: Record<string, Permission[]>) {}

  hasPermission(context: PermissionContext, permission: Permission): boolean {
    if (context.permissions.includes(permission)) {
      return true;
    }
    return context.roles.some((role) =>
      (this.rolePermissions[role] ?? []).includes(permission),
    );
  }

  assertPermission(context: PermissionContext, permission: Permission): void {
    if (!this.hasPermission(context, permission)) {
      throw new Error(`Missing permission: ${permission}`);
    }
  }
}
