"use client"
import * as React from "react"
import { cn } from "@/lib/utils"

const TabsContext = React.createContext<{ value: string; onValueChange: (v: string) => void }>({ value: "", onValueChange: () => {} })

export function Tabs({ defaultValue, value, onValueChange, children, className }: any) {
  const [active, setActive] = React.useState(value || defaultValue)
  
  React.useEffect(() => {
    if (value !== undefined) setActive(value)
  }, [value])
  
  const handleValueChange = (v: string) => {
    setActive(v)
    if (onValueChange) onValueChange(v)
  }

  return <TabsContext.Provider value={{ value: active, onValueChange: handleValueChange }}><div className={cn("w-full", className)}>{children}</div></TabsContext.Provider>
}

export function TabsList({ className, ...props }: any) {
  return <div className={cn("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground", className)} {...props} />
}

export function TabsTrigger({ className, value, ...props }: any) {
  const { value: activeValue, onValueChange } = React.useContext(TabsContext)
  const isActive = activeValue === value
  return (
    <button
      onClick={() => onValueChange(value)}
      className={cn("inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", className)}
      data-state={isActive ? "active" : "inactive"}
      {...props}
    />
  )
}

export function TabsContent({ className, value, ...props }: any) {
  const { value: activeValue } = React.useContext(TabsContext)
  if (activeValue !== value) return null
  return <div className={cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)} {...props} />
}
