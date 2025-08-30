import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  console.error(err);
  if (res.headersSent) return;
  const status = err.status || err.code || 500;
  const msg = typeof err === "string" ? err : err.message || "Server error";
  res.status(Number.isInteger(status) ? status : 500).json({ error: msg });
}
