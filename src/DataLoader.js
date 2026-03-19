function DataLoader({ render }) {
  const utilisateurs = ['David', 'Malak', 'Alice', 'Charlie'];

  return <div>{render(utilisateurs)}</div>;
}

export default DataLoader;