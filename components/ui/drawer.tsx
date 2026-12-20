"use client"

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

const Drawer = DrawerPrimitive.Root
const DrawerTrigger = DrawerPrimitive.Trigger
const DrawerClose = DrawerPrimitive.Close

function DrawerContent({
  className,
  children,
  ...props
}: ComponentProps<typeof DrawerPrimitive.Popup>) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/35 transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
      <DrawerPrimitive.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
        <DrawerPrimitive.Popup
          className={cn(
            "relative w-full max-h-[calc(100dvh-2rem)] overflow-hidden rounded-t-3xl border border-[#e6eaf1] bg-white text-[#17202d] shadow-2xl outline-none transition-transform duration-300 data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full dark:border-[#343943] dark:bg-[#191c22] dark:text-[#eef0f4]",
            className
          )}
          {...props}
        >
          <div className="mx-auto mt-2 mb-1 flex h-7 w-16 cursor-grab items-center justify-center active:cursor-grabbing">
            <div className="h-1.5 w-12 rounded-full bg-[#d8dde5] dark:bg-[#454b56]" />
          </div>
          <DrawerPrimitive.Content
            data-base-ui-swipe-ignore=""
            className="min-w-0 max-h-[calc(100dvh-4rem)] overflow-hidden"
          >
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  )
}

function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-2 px-6 pt-6 text-center", className)}
      {...props}
    />
  )
}

function DrawerBody({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-6 py-5", className)} {...props} />
}

function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-3 px-6 pb-8", className)}
      {...props}
    />
  )
}

const DrawerTitle = DrawerPrimitive.Title
const DrawerDescription = DrawerPrimitive.Description

export {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
}
