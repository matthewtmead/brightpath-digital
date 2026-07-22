const { readUtmParams } = require('../public/main');

describe('readUtmParams', () => {
  test('reads utm_source, utm_medium, and utm_campaign from the query string', () => {
    const utm = readUtmParams('?utm_source=google&utm_medium=cpc&utm_campaign=spring_sale');
    expect(utm).toEqual({
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'spring_sale',
    });
  });

  test('returns an empty object when no UTM params are present', () => {
    expect(readUtmParams('?ref=footer')).toEqual({});
    expect(readUtmParams('')).toEqual({});
  });

  test('includes only the UTM params that are present', () => {
    expect(readUtmParams('?utm_source=newsletter')).toEqual({ utm_source: 'newsletter' });
  });
});
