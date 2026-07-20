const { getUtmParams } = require('../public/main');

describe('getUtmParams', () => {
  test('reads utm params from the page URL query string', () => {
    const utm = getUtmParams('?utm_source=google&utm_medium=cpc&utm_campaign=spring_launch');
    expect(utm).toEqual({
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'spring_launch',
    });
  });

  test('includes only the params that are present', () => {
    expect(getUtmParams('?utm_source=news')).toEqual({ utm_source: 'news' });
  });

  test('ignores non-UTM params and returns {} when none present', () => {
    expect(getUtmParams('?ref=abc&gclid=123')).toEqual({});
    expect(getUtmParams('')).toEqual({});
    expect(getUtmParams()).toEqual({});
  });
});
