import React from "react";
import { ArticlesInterface } from "../../utils/types"; // 引入统一的 ArticlesInterface

interface SortableTableProps {
  headers: { key: keyof ArticlesInterface; label: string }[];
  data: ArticlesInterface[];
}

const SortableTable: React.FC<SortableTableProps> = ({ headers, data }) => {
  // 表格渲染逻辑（示例）
  return (
    <table>
      <thead>
        <tr>
          {headers.map(({ label }) => (
            <th key={label}>{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            {headers.map(({ key }) => (
              <td key={key}>{item[key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;
