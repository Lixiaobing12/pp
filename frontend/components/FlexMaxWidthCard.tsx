import { cn } from "@/lib/utils";
import React, { forwardRef, Ref } from "react";

// 定义 Props 类型
type Props = {
  children: React.ReactNode;
  maxWidth?: string;
  className?: string;
  style?: React.CSSProperties;
};

// 使用 forwardRef 转发 ref
const MaxCard = forwardRef<HTMLDivElement, Props>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          `transition-all duration-300 ease-in-out`,
          `rounded-2xl max-w-[1024px] w-full m-auto p-4 lg:p-10`,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

// 设置 displayName，方便调试
MaxCard.displayName = "MaxCard";

export default MaxCard;
