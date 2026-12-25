"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type FormValues } from "@/schema/register.schema";
import FormError from "@/components/FormError";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
  });
  const onSubmit = async (data: FormValues) => {
    setSuccessMessage("");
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
        } else {
          setError("root", {
            type: "server",
            message: "Registration failed. Please try again.",
          });
        }

        return;
      }

      console.log("Registration successful:", result);
      reset();
      setSuccessMessage("Registration successful!");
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
        {isSubmitting ? "Registering..." : "Register"}
      </button>
      {successMessage && (
        <p role="status" className="text-sm text-green-600">
          {successMessage}
        </p>
      )}
      <p className="text-center text-sm">
        Already have an account?
        <Link href="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
