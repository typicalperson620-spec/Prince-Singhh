import { Request, Response, NextFunction } from 'express';
import { db } from '../db/index.ts';
import { settings } from '../db/schema.ts';
import { eq } from 'drizzle-orm';

export interface AuthRequest extends Request {
  user?: any;
}

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Unauthorized" });
  
  const token = authHeader.split(" ")[1];
  
  // Legacy password fallback for the frontend admin panel
  try {
    const adminPasswordRows = await db.select().from(settings).where(eq(settings.key, 'admin_password'));
    const adminPassword = adminPasswordRows[0];
    
    if (!adminPassword || token !== adminPassword.value) {
      return res.status(401).json({ error: "Invalid password" });
    }
    next();
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
