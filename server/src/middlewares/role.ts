import type { Request, Response, NextFunction } from 'express';

export const requireRole = (roles: Array<'super_admin' | 'admin'>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    return next();
  };
};
