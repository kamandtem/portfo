// مسیر پایه برای GitHub Pages (مثلاً /kamand-studio)؛ روی لوکال خالی است.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE_PATH}${path}`;
