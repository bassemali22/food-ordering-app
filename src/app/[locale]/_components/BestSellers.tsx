import MainHeading from "@/components/main-heading";
import Menu from "@/components/menu";
import { getBestSellers } from "@/server/db/product";

async function BestSellers() {
  const bestSeller = await getBestSellers();

  return (
    <section>
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading title="Ali" subTitle="Bassem" />
        </div>
        <Menu items={bestSeller} />
      </div>
    </section>
  );
}

export default BestSellers;
