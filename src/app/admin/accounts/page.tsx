// app/admin/accounts/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type AccountForm = {
  site: string;
  username: string;
  password: string;
};

export interface IAccount {
  _id: string;
  site: string;
  username: string;
  password: string;
}

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<IAccount[]>([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AccountForm>();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/accounts");
        if (!res.ok) throw new Error("Failed to fetch accounts");
        const data = await res.json();
        setAccounts(data);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  const onSubmit = async (data: AccountForm) => {
    try {
      // Normalize site on client side for consistency
      data.site = data.site.replace(/^https?:\/\//, "").split("/")[0];

      const res = await fetch("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to create account");

      const newAcc = await res.json();
      setAccounts((prev) => [...prev, newAcc]);
      reset();
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra khi thêm tài khoản!");
    }
  };

  return (
    <main className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Quản lý tài khoản BĐS</h1>

      {/* Form thêm account */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-3 mb-6 bg-white p-4 rounded-xl shadow-md"
      >
        <input
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Website (ví dụ: batdongsan.com.vn hoặc URL đầy đủ)"
          {...register("site", { required: "Website không được bỏ trống" })}
        />
        {errors.site && (
          <p className="text-red-500 text-sm">{errors.site.message}</p>
        )}

        <input
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Username"
          {...register("username", {
            required: "Username không được bỏ trống",
          })}
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}

        <input
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password không được bỏ trống",
          })}
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-green-500 text-white rounded-md p-2 w-full hover:bg-green-600 disabled:opacity-50"
        >
          {isSubmitting ? "Đang thêm..." : "Thêm Account"}
        </button>
      </form>

      {/* List accounts */}
      <ul className="space-y-2">
        {accounts.map((acc) => (
          <li
            key={acc._id}
            className="border border-gray-200 p-3 rounded-lg bg-white shadow-sm"
          >
            <strong>{acc.site}</strong> - {acc.username}
          </li>
        ))}
      </ul>
    </main>
  );
}
