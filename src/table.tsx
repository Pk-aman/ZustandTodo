import { useState, useEffect } from "react";

type ProductData = {
  color?: string;
  capacity?: string;
  "capacity GB"?: number;
  price?: number;
  generation?: string;
  year?: number;
  "CPU model"?: string;
  "Hard disk size"?: string;
  "Strap Colour"?: string;
  "Case Size"?: string;
  Color?: string;
  Description?: string;
  Capacity?: string;
  "Screen size"?: number;
  Generation?: string;
  Price?: string;
} | null;

type Product = {
  id: string;
  name: string;
  data: ProductData;
};

function generateProducts(n: number): Product[] {
  if (n < 1) return [];

  // Example templates for product objects
  const templates = [
    {
      name: "Google Pixel 6 Pro",
      data: { color: "Cloudy White", capacity: "128 GB" },
    },
    {
      name: "Apple iPhone 12 Mini, 256GB, Blue",
      data: null,
    },
    {
      name: "Apple iPhone 12 Pro Max",
      data: { color: "Cloudy White", "capacity GB": 512 },
    },
    {
      name: "Apple iPhone 11, 64GB",
      data: { price: 389.99, color: "Purple" },
    },
    {
      name: "Samsung Galaxy Z Fold2",
      data: { price: 689.99, color: "Brown" },
    },
    {
      name: "Apple AirPods",
      data: { generation: "3rd", price: 120 },
    },
    {
      name: "Apple MacBook Pro 16",
      data: {
        year: 2019,
        price: 1849.99,
        "CPU model": "Intel Core i9",
        "Hard disk size": "1 TB",
      },
    },
    {
      name: "Apple Watch Series 8",
      data: { "Strap Colour": "Elderberry", "Case Size": "41mm" },
    },
    {
      name: "Beats Studio3 Wireless",
      data: {
        Color: "Red",
        Description: "High-performance wireless noise cancelling headphones",
      },
    },
    {
      name: "Apple iPad Mini 5th Gen",
      data: { Capacity: "64 GB", "Screen size": 7.9 },
    },
    {
      name: "Apple iPad Mini 5th Gen",
      data: { Capacity: "254 GB", "Screen size": 7.9 },
    },
    {
      name: "Apple iPad Air",
      data: { Generation: "4th", Price: "419.99", Capacity: "64 GB" },
    },
    {
      name: "Apple iPad Air",
      data: { Generation: "4th", Price: "519.99", Capacity: "256 GB" },
    },
  ];

  // Now generate n products by cycling through the templates
  const products = [];
  for (let i = 0; i < n; i++) {
    const template = templates[i % templates.length];
    products.push({
      id: (i + 1).toString(),
      name:
        template.name +
        (n > templates.length
          ? ` #${Math.floor(i / templates.length) + 1}`
          : ""),
      data: template.data,
    });
  }

  return products;
}

// Example Usage:
console.log(generateProducts(200));

function Table() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(generateProducts(200));
  }, []);
  return (
    <>
      <h1>Table</h1>
      <table>
        <thead>
          <tr>
            <td>id</td>
            <td>Name</td>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Table;
