import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne from "../../components/tables/BasicTables/BasicTableOne";

export default function ListKriteria() {
  return (
    <>
      <PageMeta title="ALSINDATA" description="ALSINDATA" />
      <PageBreadcrumb pageTitle="List Kriteria" />
      <div className="space-y-6">
        <ComponentCard title="Kriteria yang digunakan dalam penilaian">
          <BasicTableOne />
        </ComponentCard>
      </div>
    </>
  );
}
