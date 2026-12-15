"use client";

import { useForm } from "react-hook-form";

type FormValues = {
  name: string;
  email: string;
};

export default function Home() {
  const { register, handleSubmit } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-20 flex max-w-sm flex-col gap-4"
    >
      <input
        {...register("name")}
        placeholder="Name"
        className="rounded border p-3"
      />

      <input
        {...register("email")}
        placeholder="Email"
        className="rounded border p-3"
      />

      <button
        type="submit"
        className="cursor-pointer rounded bg-blue-600 p-3 text-white"
      >
        Register
      </button>
    </form>
  );
}
