import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'submit' | 'cancel';
  children: React.ReactNode;
}

export default function Button({ variant, children, ...props }: ButtonProps) {
  return (
    <button className={`${styles.main} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
}
