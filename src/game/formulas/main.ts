import type { CurrencyId } from "@game/currencies/types";
import type { DimensionId } from "@game/dimensions/ids";
import type { MergedPlayer } from "@game/player/merged/types";
import type { LayerNumber } from "@game/resetLayers/types";
import type Decimal from "break_eternity.js";
import createDecimal from "@core/utils/decimal";
import { hasKey, isObject, objectEntries } from "@core/utils/object";
import currencyConfig from "@game/currencies/data";
import { currencyEffectWorks } from "@game/currencies/utils/calculate";
import { getCurrencyEffectOn } from "@game/currencies/utils/get";
import { shouldDimensionWork } from "@game/dimensions/utils/check";
import { parseValueGetter } from "@game/player/utils";
import { flatRepeatableUpgrades } from "@game/repeatableUpgrades/data";
import { calculateRepeatableUpgradeEffect } from "@game/repeatableUpgrades/utils/calculate";
import { calculateSoftcappedGain } from "@game/softcappers/utils/calculate";
import layerFormulas from "./layers";

const mainFormulas = {
  getGlobalMultiplier() {
    return createDecimal(1);
  },
  getDimensionMultiplier(
    mergedPlayer: MergedPlayer,
    dimensionId: DimensionId | null | undefined,
  ) {
    if (dimensionId == null) return createDecimal(1);

    return createDecimal(+shouldDimensionWork(mergedPlayer, dimensionId));
  },
  getLayerMultiplier(
    mergedPlayer: MergedPlayer,
    dimensionId: DimensionId | null | undefined,
    layer: LayerNumber,
  ) {
    if (dimensionId == null || layer == null) return createDecimal(1);

    const dimension = layerFormulas[dimensionId];
    if (!dimension) {
      return createDecimal(1);
    }

    return dimension[layer - 1]?.(mergedPlayer) ?? createDecimal(1);
  },
  getCurrencyRepeatableUpgradeMultiplier(
    mergedPlayer: MergedPlayer,
    currencyId: CurrencyId,
  ) {
    let result = createDecimal(1);

    for (const [repeatableUpgradeId, repeatableUpgrade] of objectEntries(
      flatRepeatableUpgrades,
    )) {
      const { affects } = repeatableUpgrade;
      if (affects !== currencyId) continue;

      const multiplier = calculateRepeatableUpgradeEffect(
        mergedPlayer,
        repeatableUpgradeId,
      );

      result = result.multiply(multiplier);
    }

    return result;
  },
  getCurrencyMultiplier(
    mergedPlayer: MergedPlayer,
    currencyFrom: CurrencyId,
    effectOn?: CurrencyId,
  ) {
    if (!effectOn) return createDecimal(1);

    if (!currencyEffectWorks(mergedPlayer, currencyFrom, effectOn))
      return createDecimal(1);

    return getCurrencyEffectOn(mergedPlayer, currencyFrom, effectOn);
  },
  boostCurrencyByOthers(
    mergedPlayer: MergedPlayer,
    currencyId: CurrencyId,
    currencyValue: Decimal,
  ) {
    let cumulativeMul = createDecimal(1);
    let cumulativePow = createDecimal(1);
    let cumulativeAdd = createDecimal(0);

    for (const [id, currency] of objectEntries(currencyConfig)) {
      const { affects } = currency;
      if (!affects) continue;

      let { effectMode } = currency;

      const effectWorks = parseValueGetter(currency.effectWorks, mergedPlayer);
      if (!effectWorks) continue;

      const effectDataHasCurrency =
        hasKey(currencyId, affects) && affects[currencyId] !== undefined;
      if (effectDataHasCurrency) {
        const effectData = affects[currencyId];
        if (effectData) {
          const works = parseValueGetter(effectData.works, mergedPlayer);
          if (!works) continue;

          const { mode } = effectData;
          if (mode !== undefined) {
            effectMode = mode;
          }
        }
      }

      if (!isObject(affects) || effectDataHasCurrency) {
        const value = this.getCurrencyMultiplier(mergedPlayer, id, currencyId);
        if (effectMode === "multiply") {
          cumulativeMul = cumulativeMul.multiply(value);
        } else if (effectMode === "pow") {
          cumulativePow = cumulativePow.multiply(value);
        } else {
          cumulativeAdd = cumulativeAdd.add(value);
        }
      }
    }

    return currencyValue
      .multiply(cumulativeMul)
      .pow(cumulativePow)
      .add(cumulativeAdd);
  },
  getCurrencySoftcapped(
    mergedPlayer: MergedPlayer,
    currencyId: CurrencyId,
    currencyValue: Decimal,
  ) {
    return calculateSoftcappedGain(mergedPlayer, currencyId, currencyValue);
  },
  boostBeforeSoftcaps(
    mergedPlayer: MergedPlayer,
    currencyId: CurrencyId,
    currencyValue: Decimal,
    dimensionId: DimensionId | null | undefined,
    layer: LayerNumber,
  ) {
    const mainMultipliers = this.getGlobalMultiplier()
      .multiply(this.getDimensionMultiplier(mergedPlayer, dimensionId))
      .multiply(this.getLayerMultiplier(mergedPlayer, dimensionId, layer))
      .multiply(
        this.getCurrencyRepeatableUpgradeMultiplier(mergedPlayer, currencyId),
      );

    const boostedByMainMultipliers = currencyValue.multiply(mainMultipliers);
    const boostedByOtherCurrencies = this.boostCurrencyByOthers(
      mergedPlayer,
      currencyId,
      boostedByMainMultipliers,
    );

    return boostedByOtherCurrencies;
  },
  getMultiplier(
    mergedPlayer: MergedPlayer,
    currencyId: CurrencyId,
    currencyValue: Decimal,
    dimensionId: DimensionId | null | undefined,
    layer: LayerNumber,
  ) {
    const boostedValue = this.boostBeforeSoftcaps(
      mergedPlayer,
      currencyId,
      currencyValue,
      dimensionId,
      layer,
    );

    return this.getCurrencySoftcapped(mergedPlayer, currencyId, boostedValue);
  },
} as const;

export default mainFormulas;
