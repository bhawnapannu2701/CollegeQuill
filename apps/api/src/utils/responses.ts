import { Response } from "express";

export function ok<T>(res: Response, data: T) {
  res.json(data);
}

export function created<T>(res: Response, data: T) {
  res.status(201).json(data);
}

export function noContent(res: Response) {
  res.status(204).end();
}
