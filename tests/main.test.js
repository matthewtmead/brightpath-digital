const { readUtmParams } = require('../public/main');

describe('readUtmParams', () => {
  test('extracts all utm params from a query string', () => {
    const utm = readUtmParams('?utm_source=newsletter&utm_medium=email&utm_campaign=spring');
    expect(utm).toEqual({
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring',
    });
  });

  test('includes only the utm params present in the URL', () => {
    expect(readUtmParams('?utm_source=twitter&ref=home')).toEqual({ utm_source: 'twitter' });
  });

  test('returns an empty object when no utm params are present', () => {
    expect(readUtmParams('')).toEqual({});
    expect(readUtmParams('?foo=bar')).toEqual({});
  });
});
