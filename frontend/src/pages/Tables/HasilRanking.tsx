import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne from "../../components/tables/BasicTables/BasicTableOne";

export default function HasilRanking() {
  return (
    <>
      <PageMeta title="ALSINDATA" description="ALSINDATA" />
      <PageBreadcrumb pageTitle="Hasil Ranking Poktan" />
      <div className="space-y-6">
        <ComponentCard title="Ranking Poktan yang Layak Mendapatkan Alsintan">
          <BasicTableOne />
        </ComponentCard>
      </div>
    </>
  );
}
