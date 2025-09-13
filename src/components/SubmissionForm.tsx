import React from "react";
import { useForm } from "react-hook-form";

export default function SubmissionForm() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    // 1. 从 LocalStorage 读取已有文章数据
    const storedArticles = localStorage.getItem("articles") || "[]";
    const articles = JSON.parse(storedArticles);
    // 2. 新增当前提交的表单数据
    articles.push(data);
    // 3. 存回 LocalStorage
    localStorage.setItem("articles", JSON.stringify(articles));
    // 4. 重置表单（可选，提升体验）
    reset();
    alert("提交成功！");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("title")} placeholder="Title" />
      <p>
        <input {...register("authors")} placeholder="Authors" />
      </p>
      <p>
        <input {...register("source")} placeholder="Source" />
      </p>
      <p>
        <input {...register("pubyear")} placeholder="Publication Year" />
      </p>
      <p>
        <input {...register("doi")} placeholder="DOI" />
      </p>
      <select {...register("linked_discussion")}>
        <option value="">Select SE practice...</option>
        <option value="TDD">TDD</option>
        <option value="Mob Programming">Mob Programming</option>
      </select>
      <input type="submit" />
    </form>
  );
}
