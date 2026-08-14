function FileUpload({ setCode }) {

  const handleFile = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      setCode(e.target.result);
    };

    reader.readAsText(file);
  };

  return (
    <div>
      <input
        type="file"
        accept="*"
        onChange={handleFile}
        className="block w-full border border-gray-300 rounded-lg p-2 bg-white"
      />
    </div>
  );
}

export default FileUpload;