import ReactNativePoolakey from '../NativeReactNativePoolakey';
import poolakey from '../index';

jest.mock('../NativeReactNativePoolakey', () => ({
  __esModule: true,
  default: {
    connectPayment: jest.fn(),
    disconnectPayment: jest.fn(),
    purchaseProduct: jest.fn(),
    subscribeProduct: jest.fn(),
    consumePurchase: jest.fn(),
    getPurchasedProducts: jest.fn(),
    getSubscribedProducts: jest.fn(),
    queryPurchaseProduct: jest.fn(),
    querySubscribeProduct: jest.fn(),
    getInAppSkuDetails: jest.fn(),
    getSubscriptionSkuDetails: jest.fn(),
    checkTrialSubscription: jest.fn(() =>
      Promise.resolve({ isAvailable: true, trialPeriodDays: 7 })
    ),
  },
}));

type TrialCheck = { isAvailable: boolean; trialPeriodDays: number };

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;

const signatureMatches: Equal<
  ReturnType<(typeof poolakey)['checkTrialSubscription']>,
  Promise<TrialCheck>
> = true;

it('exposes checkTrialSubscription with no arguments', async () => {
  expect(signatureMatches).toBe(true);
  expect(poolakey.checkTrialSubscription).toBe(
    ReactNativePoolakey.checkTrialSubscription
  );
  expect(poolakey.checkTrialSubscription.length).toBe(0);

  await expect(poolakey.checkTrialSubscription()).resolves.toEqual({
    isAvailable: true,
    trialPeriodDays: 7,
  });
  expect(ReactNativePoolakey.checkTrialSubscription).toHaveBeenCalledTimes(1);
  expect(ReactNativePoolakey.checkTrialSubscription).toHaveBeenCalledWith();
});
