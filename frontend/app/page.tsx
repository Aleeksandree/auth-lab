"use client";

import { useForm } from "react-hook-form";
import FormError from "@/components/FormError";

type FormValues = {
  name: string;
  email: string;
};

export default function Home() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-20 flex max-w-sm flex-col gap-4"
    >
      <div>
        <input
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name is too short",
            },
          })}
          placeholder="Name"
          className="w-full rounded border p-3"
        />

        <FormError message={errors.name?.message} />
      </div>

      <div>
        <input
          {...register("email", {
            required: "Email is required",
          })}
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
