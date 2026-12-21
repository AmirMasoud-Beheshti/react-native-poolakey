import { useEffect } from 'react';
import ReactNativePoolakey, { type Spec } from './NativeReactNativePoolakey';

let isConnected = false;
let connecting: Promise<void> | null = null;

const connect = (rsa: string): Promise<void> => {
  if (isConnected) return Promise.resolve();
  if (connecting) return connecting;
  connecting = ReactNativePoolakey.connectPayment(rsa)
    .then(() => {
      isConnected = true;
    })
    .catch((e: Error) => {
      isConnected = false;
      throw e;
    })
    .finally(() => {
      connecting = null;
    });
  return connecting;
};

const disconnect = () => {
  ReactNativePoolakey.disconnectPayment();
  isConnected = false;
  connecting = null;
};

type Poolakey = Omit<Spec, 'connectPayment' | 'disconnectPayment'> & {
  connect: (rsa: string) => Promise<void>;
  disconnect: () => void;
};

const poolakey: Poolakey = {
  connect: connect,
  disconnect: disconnect,
  // was getting Exception in Host function: "TurboModule method call with less arguments than expected so I had to forward params like this
  purchaseProduct: (productId, developerPayload, dynamicPriceToken) =>
    ReactNativePoolakey.purchaseProduct(
      productId,
      developerPayload,
      dynamicPriceToken
    ),
  subscribeProduct: (productId, devleoperPayload, dynamicPriceToken) =>
    ReactNativePoolakey.subscribeProduct(
      productId,
      devleoperPayload,
      dynamicPriceToken
    ),
  consumePurchase: (purchaseToken) =>
    ReactNativePoolakey.consumePurchase(purchaseToken),
  getPurchasedProducts: ReactNativePoolakey.getPurchasedProducts,
  getSubscribedProducts: ReactNativePoolakey.getSubscribedProducts,
  checkTrialSubscription: ReactNativePoolakey.checkTrialSubscription,
  getInAppSkuDetails: (productIds) =>
    ReactNativePoolakey.getInAppSkuDetails(productIds),
  getSubscriptionSkuDetails: (productIds) =>
    ReactNativePoolakey.getSubscriptionSkuDetails(productIds),
  queryPurchaseProduct: (productId) =>
    ReactNativePoolakey.queryPurchaseProduct(productId),
  querySubscribeProduct: (productId) =>
    ReactNativePoolakey.querySubscribeProduct(productId),
};

export function useBazaar(rsa: string) {
  useEffect(() => {
    poolakey.connect(rsa);
    return poolakey.disconnect;
  }, [rsa]);

  return poolakey;
}

export default poolakey;
