// The segmenter is resolved once when the module is imported, so exercising the
// code path without Intl.Segmenter needs a fresh module instance. It lives in
// its own file to keep `rs.resetModules()` away from the cases in index.spec.ts.
test('should count code points when Intl.Segmenter is missing', async () => {
  const descriptor = Object.getOwnPropertyDescriptor(Intl, 'Segmenter');

  Object.defineProperty(Intl, 'Segmenter', {
    configurable: true,
    value: undefined,
  });
  rs.resetModules();

  try {
    const { splitString, getStringLength, cutString } =
      await import('../utils');

    expect(splitString('ab')).toEqual(['a', 'b']);
    expect(getStringLength('👩‍👩‍👧‍👦')).toEqual(7);
    expect(cutString('👩‍👩‍👧‍👦', 1)).toEqual('👩');
  } finally {
    if (descriptor) {
      Object.defineProperty(Intl, 'Segmenter', descriptor);
    }
    rs.resetModules();
  }
});
