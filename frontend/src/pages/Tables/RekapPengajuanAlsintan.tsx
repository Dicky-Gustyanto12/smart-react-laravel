import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne from "../../components/tables/BasicTables/BasicTableOne";

export default function RekapPengajuanAlsintan() {
  return (
    <>
      <PageMeta title="ALSINDATA" description="ALSINDATA" />
      <PageBreadcrumb pageTitle="Rekap Data Pengajuan Alsintan" />
      <div className="space-y-6">
        <ComponentCard title="Data Status Pengajuan Alsintan">
          <BasicTableOne />
        </ComponentCard>
      </div>
    </>
  );
}
