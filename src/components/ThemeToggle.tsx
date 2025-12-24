import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full bg-secondary border border-border/50 flex items-center p-1 cursor-pointer overflow-hidden"
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {/* Background gradient on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Toggle indicator */}
      <motion.div
        className="relative z-10 w-5 h-5 rounded-full bg-primary shadow-lg flex items-center justify-center"
        animate={{
          x: theme === 'dark' ? 0 : 26,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        <motion.div
          initial={false}
          animate={{ rotate: theme === 'dark' ? 0 : 180 }}
          transition={{ duration: 0.3 }}
        >
          {theme === 'dark' ? (
            <Moon size={12} className="text-primary-foreground" />
          ) : (
            <Sun size={12} className="text-primary-foreground" />
          )}
        </motion.div>
      </motion.div>

      {/* Icons in background */}
      <div className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
        <Moon size={10} className={`transition-opacity duration-300 ${theme === 'dark' ? 'opacity-0' : 'opacity-40'}`} />
        <Sun size={10} className={`transition-opacity duration-300 ${theme === 'light' ? 'opacity-0' : 'opacity-40'}`} />
      </div>
    </motion.button>
  );
};

export default ThemeToggle;
