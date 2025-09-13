import { NextPage } from "next";
import { useState, useEffect } from "react";
import SortableTable from "../../components/table/SortableTable";
import { ArticlesInterface } from "../../utils/types";

type ArticlesProps = {
  initialArticles: ArticlesInterface[];
};

const Articles: NextPage<ArticlesProps> = ({ initialArticles }) => {
  const [articles, setArticles] = useState(initialArticles);

  useEffect(() => {
    const storedArticles = localStorage.getItem("articles");
    if (storedArticles) {
      setArticles(JSON.parse(storedArticles));
    }
  }, []);

  const headers: { key: keyof ArticlesInterface; label: string }[] = [
    { key: "title", label: "Title" },
    { key: "authors", label: "Authors" },
    { key: "source", label: "Source" },
    { key: "pubyear", label: "Publication Year" },
    { key: "doi", label: "DOI" },
    { key: "linked_discussion", label: "Linked Discussion" },
  ];

  return (
    <div className="container">
      <h1>Articles Index Page</h1>
      <p>Page containing a table of articles:</p>
      <SortableTable headers={headers} data={articles} />
    </div>
  );
};

export const getStaticProps = async () => {
  // 这里是服务端运行的代码，返回初始数据
  const initialArticles = [
    {
      title: "Sample Title",
      authors: "Sample Author",
      source: "Sample Source",
      pubyear: "2023",
      doi: "sample-doi",
      linked_discussion: "TDD",
    },
  ];

  return {
    props: {
      initialArticles,
    },
  };
};

export default Articles;