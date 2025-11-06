import React, { useState } from "react";
import { ArrowRight,Utensils, Salad ,Gem , Zap, ChefHat } from "lucide-react";
import chef1 from "../assets/chef1.jpg";
// import Slide from "./Slide";

// ✅ Tailwind helper (alias-free)
function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}

const CardFlip = ({
    title = " Delicious Dish",
    subtitle = "Launch your idea in record time",
    description = "  Savor the taste of perfection — freshly cooked and seasoned with love.",
    features = [
        "Homemade & Freshly Cooked Meals",
        "Delivered Right to Your Doorstep",
        "Customizable Daily Menu",
        "Affordable Subscription Plans",
    ],
}) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="group relative h-[360px] w-full max-w-[300px] [perspective:2000px]"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <div
                className={cn(
                    "relative h-full w-full",
                    "[transform-style:preserve-3d]",
                    "transition-all duration-700",
                    isFlipped
                        ? "[transform:rotateY(180deg)]"
                        : "[transform:rotateY(0deg)]"
                )}
            >
                {/* 🔹 Front Side */}
                <div
                    className={cn(
                        "absolute inset-0 h-full w-full",
                        "[transform:rotateY(0deg)] [backface-visibility:hidden]",
                        "overflow-hidden rounded-2xl relative",
                        "bg-cover bg-center",
                        "border border-slate-200 dark:border-zinc-800/50",
                        "shadow-lg dark:shadow-xl",
                        "transition-all duration-700",
                        "group-hover:shadow-xl dark:group-hover:shadow-2xl",
                        "group-hover:border-primary/20 dark:group-hover:border-primary/30",
                        isFlipped ? "opacity-0" : "opacity-100"
                    )}
                    style={{
                        backgroundImage: `url(${chef1})`,
                        filter: "brightness(0.75)",
                    }}
                >
                    {/* Animated rocket area */}
                    {/* <div className="absolute inset-0 flex items-center justify-center pt-20">
                        <div className="relative flex h-[100px] w-[200px] flex-col items-center justify-center gap-2">
                            {[...Array(6)].map((_, i) => (
                                <div
                                    key={i}
                                    className={cn(
                                        "h-3 w-full rounded-sm",
                                        "from-cyan-400/20 via-cyan-400/30 to-cyan-400/20 bg-gradient-to-r",
                                        "animate-[slideIn_2s_ease-in-out_infinite]",
                                        "opacity-0"
                                    )}
                                    style={{
                                        width: `${60 + Math.random() * 40}%`,
                                        animationDelay: `${i * 0.2}s`,
                                        marginLeft: `${Math.random() * 20}%`,
                                    }}
                                />
                            ))}

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div
                                    className={cn(
                                        "h-12 w-12 rounded-xl",
                                        "from-cyan-500 via-cyan-400 to-cyan-300 bg-gradient-to-br",
                                        "flex items-center justify-center",
                                        "shadow-cyan-400/30 shadow-lg",
                                        "animate-pulse",
                                        "transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"
                                    )}
                                >
                                  //  <Rocket className="h-6 w-6 text-white" />
                                     <ChefHat className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div> */}

                    {/* Title and subtitle */}
                    <div className="absolute right-0 bottom-0 left-0 p-5">
                        <div className="flex items-center justify-between gap-3">
                            <div className="space-y-1.5">
                                <h3 className="text-lg font-semibold md:text-3xl  tracking-tight font-outfit text-white  transition-all group-hover:translate-y-[-4px]">
                                    {title}
                                </h3>
                                <p className="text-sm font-outfit md:text-base text-white transition-all delay-[50ms] group-hover:translate-y-[-4px]">
                                    {subtitle}
                                </p>
                            </div>
                            <Zap className="text-cyan-500 h-5 w-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
                        </div>
                    </div>
                </div>

                {/* 🔹 Back Side */}
                <div
                    className={cn(
                        "absolute inset-0 h-full w-full",
                        "[transform:rotateY(180deg)] [backface-visibility:hidden]",
                        "rounded-2xl p-5",
                        "bg-gradient-to-br from-white via-slate-50 to-slate-100",
                        "dark:from-zinc-900 dark:via-zinc-900/95 dark:to-zinc-800",
                        "border border-slate-200 dark:border-zinc-800",
                        "shadow-lg dark:shadow-xl",
                        "flex flex-col justify-between",
                        "transition-all duration-700",
                        !isFlipped ? "opacity-0" : "opacity-100"
                    )}
                >
                    <div className="space-y-2">
                        <div className="mb-2 flex items-center gap-2">
                            <div className="bg-cyan-500 flex h-8 w-8 items-center justify-center rounded-lg">
                                <ChefHat className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                                {title}
                            </h3>
                        </div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            {description}
                        </p>
                    </div>

                    <div className="space-y-2.5 mt-3">
                        {features.map((feature, index) => {
                            const icons = [Utensils, ChefHat, Salad , Gem ];
                            const IconComponent = icons[index % icons.length];
                            return (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                                    style={{
                                        transform: isFlipped ? "translateX(0)" : "translateX(-10px)",
                                        opacity: isFlipped ? 1 : 0,
                                        transitionDelay: `${index * 100 + 200}ms`,
                                        transition: "all 0.4s ease",
                                    }}
                                >
                                    <div className="bg-cyan-100 dark:bg-cyan-800/40 flex h-5 w-5 items-center justify-center rounded-md">

                                        <IconComponent className="text-cyan-500 h-3 w-3" />
                                    </div>
                                    <span className="font-medium">{feature}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-5 border-t border-slate-200 pt-3 dark:border-zinc-800">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-gradient-to-r from-slate-100 to-slate-50 dark:from-zinc-800 dark:to-zinc-800 hover:scale-[1.02] transition-all">
                            <span className="text-sm font-semibold font-outfit text-zinc-900 dark:text-white">
                               Book Now
                            </span>
                            <ArrowRight className="text-cyan-500 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 🔹 Animation keyframes */}
            <style jsx>{`
        @keyframes slideIn {
          0% {
            transform: translateX(-100px);
            opacity: 0;
          }
          50% {
            transform: translateX(0);
            opacity: 0.8;
          }
          100% {
            transform: translateX(100px);
            opacity: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default CardFlip;
