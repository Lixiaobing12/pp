'use client'
import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    // 创建一个 ref 来引用 input 元素
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
      const el = inputRef.current;
      if (el) {
        // 定义一个处理滚轮事件的函数
        const cb = (e: WheelEvent) => {
          e.preventDefault();
        };
        // 给 input 元素添加滚轮事件监听器
        el.addEventListener('wheel', cb);

        // 在组件卸载时移除事件监听器，避免内存泄漏
        return () => {
          el.removeEventListener('wheel', cb);
        };
      }
    }, []);

    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        ref={inputRef}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };