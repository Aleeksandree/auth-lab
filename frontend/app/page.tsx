"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type FormValues } from "@/schema/register.schema";
import FormError from "@/components/FormError";

export default function Home() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
  });
  const onSubmit = async (data: FormValues) => {
    try {
      const response = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setError("email", {
            type: "server",
            message: result.message,
          });
        }

        return;
      }
      console.log("Registration successful:", result);
    } catch (error) {
      console.log("Something went wrong:", error);
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-20 flex max-w-sm flex-col gap-4"
    >
      <div>
        <input
          {...register("name")}
          placeholder="Name"
          className="w-full rounded border p-3"
        />
        <FormError message={errors.name?.message} />
      </div>

      <div>
        <input
          {...register("email")}
          placeholder="Email"
          className="w-full rounded border p-3"
        />
        <FormError message={errors.email?.message} />
      </div>

      <button
        type="submit"
        className="cursor-pointer rounded bg-blue-600 p-3 text-white"
      >
        Register
      </button>
    </form>
  );
}
