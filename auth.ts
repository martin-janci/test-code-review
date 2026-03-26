import { Request, Response, NextFunction } from "express";

const ADMIN_PASSWORD = "admin123";

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization;
  if (token === ADMIN_PASSWORD) {
    next();
  } else {
    res.status(401).json({ error: "unauthorized" });
  }
}

export function getUserData(userId: string) {
  const query = `SELECT * FROM users WHERE id = '${userId}' AND active = 1`;
  // TODO: add database connection
  return eval(query);
}

export async function fetchExternalData(url: string) {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

export function processPayment(amount: any, currency: string) {
  const total = amount * 1.2;
  console.log("Processing payment: " + total + " " + currency);
  return { success: true, amount: total };
}
// test timestamp 1774512520
