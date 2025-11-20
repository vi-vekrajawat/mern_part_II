import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import axios from "axios";
import { useMemo } from "react";
function Products() {
  //   const { data, isLoading, error } = useQuery({
  //     queryKey: ["products"],
  //     queryFn: () =>
  //       axios.get("https://dummyjson.com/products").then((res) => res.data.products)
  //   });

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: () => axios.get("https://dummyjson.com/products").then((res) => res.data.products)
  })

  const columns = useMemo(
    () => [
      { header: "ID", accessorKey: "id" },
      { header: "Title", accessorKey: "title" },
      { header: "Category", accessorKey: "category" },
      { header: "Rating", accessorKey: "rating" },
      { header: "Stock", accessorKey: "stock" },
    ]
  )

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })
  if (isLoading) return <h1>Right now it is loading...</h1>;
  if (error) return <h1>There is something wrong!</h1>;
  return (
    <>

      <div style={{ padding: "20px" }}>
        <table border={1} cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          {table.getHeaderGroups().map((headergroup)=>(
            <tr>
              {headergroup.headers.map((header)=>(
                <th>
                  {flexRender(header.column.columnDef.header,header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
         <tbody>
          {table.getRowModel().rows.map((row)=>(
            <tr>
              {row.getVisibleCells().map((cell)=>(
                <td>
                  {flexRender(cell.column.columnDef.cell,cell.getContext())}
                </td>
              ))}
            </tr>          ))}
         </tbody>
          {/* <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr>
                {headerGroup.headers.map((header) => (
                  <th>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr>
                {row.getVisibleCells().map((cell) => (
                  <td>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody> */}
        </table>
      </div>
      {/* <h1>Hlo TanStack</h1>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Rating</th>
                        <th>Stock</th>

                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => {
                        return <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.title}</td>
                            <td>{item.category}</td>
                            <td>{item.rating}</td>
                            <td>{item.stock}</td>
                        </tr>
                    })}
                </tbody>
            </table> */}

    </>
  )
}

export default Products

// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";

// function Products() {
//   const { data, isLoading, error } = useQuery({
//     queryKey: ["products"],
//     queryFn: () =>
//       axios.get("https://dummyjson.com/products").then((res) => res.data.products)
//   });

//   const [page, setPage] = useState(1);
//   const itemsPerPage = 10;

//   if (isLoading) return <h1>Loading...</h1>;
//   if (error) return <h1>Error fetching data</h1>;

//   const start = (page - 1) * itemsPerPage;
//   const end = start + itemsPerPage;
//   const currentItems = data.slice(start, end);

//   return (
//     <>
//       <h1>Products List</h1>
//       <table border={1} cellPadding={8}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Title</th>
//             <th>Category</th>
//             <th>Rating</th>
//             <th>Stock</th>
//           </tr>
//         </thead>
//         <tbody>
//           {currentItems.map((item) => (
//             <tr key={item.id}>
//               <td>{item.id}</td>
//               <td>{item.title}</td>
//               <td>{item.category}</td>
//               <td>{item.rating}</td>
//               <td>{item.stock}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div style={{ marginTop: 20 }}>
//         <button
//           onClick={() => setPage((p) => Math.max(p - 1, 1))}
//           disabled={page === 1}
//         >
//           Previous
//         </button>
//         <span style={{ margin: "0 10px" }}>Page {page}</span>
//         <button
//           onClick={() => setPage((p) => (end < data.length ? p + 1 : p))}
//           disabled={end >= data.length}
//         >
//           Next
//         </button>
//       </div>
//     </>
//   );
// }

// export default Products;
