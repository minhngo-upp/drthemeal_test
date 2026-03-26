"use client"
import * as React from "react"
import { cn } from "@/lib/utils"

export const Dialog = ({ children }: { children: React.ReactNode }) => <>{children}</>
export const DialogTrigger = ({ children, asChild }: any) => <div className="inline-block" onClick={() => alert("Mở modal (Prototype)")}>{children}</div>
// Hide content in prototype for simplicity since we don't implement full Radix
export const DialogContent = ({ children, className }: any) => <div className={cn("hidden", className)}>{children}</div>
export const DialogHeader = ({ children, className }: any) => <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)}>{children}</div>
export const DialogFooter = ({ children, className }: any) => <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)}>{children}</div>
export const DialogTitle = ({ children, className }: any) => <div className={cn("text-lg font-semibold leading-none tracking-tight", className)}>{children}</div>
export const DialogDescription = ({ children, className }: any) => <div className={cn("text-sm text-muted-foreground", className)}>{children}</div>
