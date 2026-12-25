"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/schema/login.schema";
import FormError from "@/components/FormError";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const [successMessage, setSuccessMessage] = useState("");

  const onSubmit = async (data: LoginFormValues) => {
    setSuccessMessage("");

    try {
      const response = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError("root", {
          type: "server",
          message: result.message || "Login failed",
        });

        return;
      }
      setSuccessMessage("Login successful!");
    } catch {
      setError("root", {
        type: "server",
        message: "Something went wrong. Please try again.",
      });
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit, () => {
        setSuccessMessage("");
      })}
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

      <FormError message={errors.root?.message} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="cursor-pointer rounded bg-blue-600 p-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>
      {successMessage && (
        <p role="status" className="text-sm text-green-600">
          {successMessage}
        </p>
      )}

      <p className="text-center text-sm">
        Don't have an account?{" "}
        <Link href="/" className="text-blue-600 hover:underline">
          Register
        </Link>
      </p>
    </form>
  );
}
