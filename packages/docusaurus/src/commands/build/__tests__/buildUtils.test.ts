import {describe, expect, it} from 'vitest';
import {isAutomaticBaseUrlLocalizationDisabled} from '../buildUtils';

describe('isAutomaticBaseUrlLocalizationDisabled', () => {
  it('disables automatic localization for one locale by default', () => {
    expect(
      isAutomaticBaseUrlLocalizationDisabled({locale: ['fr']}),
    ).toBe(true);
  });

  it('keeps locale paths when requested', () => {
    expect(
      isAutomaticBaseUrlLocalizationDisabled({
        locale: ['fr'],
        keepLocalePath: true,
      }),
    ).toBe(false);
  });
});
