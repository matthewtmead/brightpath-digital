const { extractUtm } = require('../public/main');

describe('extractUtm', () => {
  test('captures utm_source, utm_medium, and utm_campaign from the URL', () => {
    const utm = extractUtm('?utm_source=newsletter&utm_medium=email&utm_campaign=spring-launch');
    expect(utm).toEqual({
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring-launch',
    });
  });

  test('ignores unrelated query params', () => {
    const utm = extractUtm('?utm_source=twitter&ref=footer&gclid=abc');
    expect(utm).toEqual({ utm_source: 'twitter' });
  });

  test('omits blank and missing params', () => {
    expect(extractUtm('?utm_source=&utm_medium=cpc')).toEqual({ utm_medium: 'cpc' });
    expect(extractUtm('')).toEqual({});
    expect(extractUtm(undefined)).toEqual({});
  });
});
