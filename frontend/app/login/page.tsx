"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/schema/login.schema";
import FormError from "@/components/FormError";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });
  const onSubmit = async (data: LoginFormValues) => {
    const response = await fetch("http://localhost:4000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    console.log(result);
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-20 flex max-w-sm flex-col gap-4"
    >
      <div>
        <input
          {...register("email")}
          placeholder="Email"
          className="w-full rounded border p-3"
        />
        <FormError message={errors.email?.message} />
      </div>

      <div>
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full rounded border p-3"
        />
        <FormError message={errors.password?.message} />
      </div>

      <button
        type="submit"
        className="cursor-pointer rounded bg-blue-600 p-3 text-white"
      >
        Login
      </button>
    </form>
  );
}
