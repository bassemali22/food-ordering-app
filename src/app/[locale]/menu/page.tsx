import { getProductsByCategory } from "@/server/db/product";
import Menu from "@/components/menu";
import React from "react";

const MenuPage = async () => {
  const categorites = await getProductsByCategory();
  return (
    <main>
      {categorites.map((categorite) => (
        <section key={categorite.id}>
          <h1>{categorite.name}</h1>
          <Menu items={categorite.products} />
        </section>
      ))}
    </main>
  );
};

export default MenuPage;
