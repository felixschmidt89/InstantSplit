const buildPath = (path, params = []) => {
  if (params.length === 0) return path;
  return `${path}/${params.map(encodeURIComponent).join("/")}`;
};

export default buildPath;
