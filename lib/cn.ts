// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
