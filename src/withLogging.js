function withLogging(ComposantOriginal) {
  return function ComposantAmeliore(props) {
    console.log('Props reçues :', props);
    return <ComposantOriginal {...props} />;
  };
}

export default withLogging;