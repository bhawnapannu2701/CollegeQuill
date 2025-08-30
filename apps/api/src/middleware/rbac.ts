import { Request, Response, NextFunction } from "express";
// Simple role system. Order matters:
const order = ["student", "mod", "admin"] as const;
export type Role = (typeof order)[number];

export function resolveRole(req: Request, _res: Response, next: NextFunction) {
  // If your User model stores roles, you could load it here.
  // For now, keep role from req.auth or default to 'student'.
  const current = (req as any).auth?.role as Role | undefined;
  if (!(req as any).auth) (req as any).auth = {};
  (req as any).auth.role = current ?? "student";
  next();
}

export function requireRole(min: Role) {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = ((req as any).auth?.role ?? "student") as Role;
    if (order.indexOf(role) >= order.indexOf(min)) return next();
    return res.status(403).json({ error: "Forbidden" });
  };
}
