import UploadData from "../components/UploadData";

function Upload({ setPage, setUploadedData }) {
  return (
    <UploadData
      setPage={setPage}
      setUploadedData={setUploadedData}
    />
  );
}

export default Upload;
