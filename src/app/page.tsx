// app/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type PostForm = {
  title: string;
  content: string;
  price: string;
  location: string;
  accountIds: string[];
};

export interface IAccount {
  _id: string;
  site: string;
  username: string;
  password: string;
}

export default function Home() {
  const [accounts, setAccounts] = useState<IAccount[]>([]);
  const [result, setResult] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PostForm>();

  useEffect(() => {
    fetch("/api/accounts")
      .then((res) => res.json())
      .then((data) => setAccounts(data))
      .catch((err) => console.error("Failed to fetch accounts:", err));
  }, []);

  const onSubmit = async (data: PostForm) => {
    try {
      const res = await fetch("/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const apiResult = await res.json();
      if (apiResult.success) {
        setResult(apiResult.results);
        reset();
      } else {
        setResult([{ error: apiResult.error }]);
      }
    } catch (err) {
      setResult([{ error: "Lỗi kết nối server. Vui lòng thử lại." }]);
    }
  };

  return (
    <main className="p-8 max-w-xl mx-auto bg-gray-100 min-h-screen">
      <h1 className="text-xl font-bold mb-4">Đăng bài BĐS lên nhiều site</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-3 bg-white p-4 rounded shadow"
      >
        <input
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Tiêu đề"
          {...register("title", { required: "Tiêu đề không được bỏ trống" })}
        />
        {errors.title && (
          <p className="text-red-500 text-sm">{errors.title.message}</p>
        )}

        <textarea
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Nội dung"
          {...register("content", { required: "Nội dung không được bỏ trống" })}
        />
        {errors.content && (
          <p className="text-red-500 text-sm">{errors.content.message}</p>
        )}

        <input
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Giá"
          {...register("price", { required: "Giá không được bỏ trống" })}
        />
        {errors.price && (
          <p className="text-red-500 text-sm">{errors.price.message}</p>
        )}

        <input
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Địa điểm"
          {...register("location", {
            required: "Địa điểm không được bỏ trống",
          })}
        />
        {errors.location && (
          <p className="text-red-500 text-sm">{errors.location.message}</p>
        )}

        <select
          multiple
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
          {...register("accountIds", {
            required: "Chọn ít nhất một tài khoản để đăng",
          })}
        >
          {accounts.map((acc) => (
            <option key={acc._id} value={acc._id}>
              {acc.site} - {acc.username}
            </option>
          ))}
        </select>
        {errors.accountIds && (
          <p className="text-red-500 text-sm">
            {errors.accountIds.message as string}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 text-white rounded-md p-2 w-full hover:bg-blue-600 disabled:opacity-50"
        >
          {isSubmitting ? "Đang đăng..." : "Đăng bài lên các site đã chọn"}
        </button>
      </form>

      {result.length > 0 && (
        <div className="mt-4 space-y-2">
          {result.map((res: any, idx: number) => (
            <p
              key={idx}
              className={res.success ? "text-green-600" : "text-red-600"}
            >
              {res.success
                ? `✅ Đăng thành công cho tài khoản ${res.accountId}: ${res.url}`
                : `❌ Lỗi cho tài khoản ${res.accountId}: ${res.error}`}
            </p>
          ))}
        </div>
      )}
    </main>
  );
}
