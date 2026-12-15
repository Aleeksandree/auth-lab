type FormErrorProps = {
  message?: string;
};

export default function FormError({ message }: FormErrorProps) {
  return (
    <div className="min-h-5">
      {message && <p className="text-sm text-red-500">{message}</p>}
    </div>
  );
}
