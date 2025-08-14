// src/shared/ui/Button.tsx
const Button = ({ children = "Get Started"}: { children?: React.ReactNode }) => {
  return (
    <button className="btn-gradient px-8 py-3 text-lg">
      {children}
    </button>
  );
};

export default Button;
