import type { GainFormulaContainer } from "../types";
import createDecimal from "@core/utils/decimal";
import currencyConfig from "@game/currencies/config";
import {
  calculateCurrencyGain,
  calculateEffectOnCurrency,
} from "@game/currencies/utils/calculate";
import { getCachedCurrencyProp } from "@game/currencies/utils/get";
import cappergyConfig from "@game/features/cappergy/config";
import nuxarConfig from "@game/features/nuxar/config";
import { shardsConfig } from "@game/infiniteMode/features/shards/config";
import resetLayersConfig from "@game/resetLayers/config";
import {
  everPerformed,
  getResetLayerConfig,
} from "@game/resetLayers/utils/get";
import { canPerform } from "@game/resetLayers/utils/is";
import { hasUpgradeById } from "@game/upgrades/utils/has";
import Decimal from "break_eternity.js";
import formulas from "../data";
import { calculateGeneration } from "../utils/calculate";

const currencyGainFormulas: GainFormulaContainer = {
  points: {
    gain({ cachedPlayer }) {
      return cachedPlayer.runEffect
        .multiply(cachedPlayer.bestPointsOfRunEffect)
        .multiply(cachedPlayer.tierEffect)
        .multiply(cachedPlayer.bestVermytesPointsEffect);
    },
  },
  madeTierTimes: {
    gain: (mergedPlayer) => {
      const nullionEffect = hasUpgradeById(mergedPlayer, "dertoint_2")
        ? calculateEffectOnCurrency(
            mergedPlayer,
            "nullions",
            "madeNullithResets",
          )
        : 1;
      return createDecimal(1).multiply(nullionEffect);
    },
    passiveGain: (_, gain) => {
      return gain.multiply(resetLayersConfig.maxResetsPerSecond);
    },
  },
  ampliflux: {
    gain({ cachedPlayer }) {
      return cachedPlayer.amplivaultEffect;
    },
  },
  vermytes: {
    gain(mergedPlayer) {
      if (!canPerform(mergedPlayer, "vermyros")) return createDecimal(0);

      const { player, cachedPlayer } = mergedPlayer;
      if (!everPerformed(player, "vermyros")) return createDecimal(1);

      const { points } = player;
      const { goal } = getResetLayerConfig("vermyros");

      return Decimal.pow(2, points.dividedBy(goal).log("1e6").max(0)).multiply(
        cachedPlayer.tierVermyteEffect,
      );
    },
    passiveGain({ player }) {
      const multiplier = calculateGeneration([
        [hasUpgradeById(player, "vermyros_7"), 100],
        [hasUpgradeById(player, "vermyros_6"), 10],
        [hasUpgradeById(player, "vermyros_5"), 1],
        [hasUpgradeById(player, "vermyros_4"), 0.1],
      ]);
      return player.bestVermytes.multiply(multiplier);
    },
  },
  vermora: {
    gain({ cachedPlayer }) {
      return cachedPlayer.bestVermytesEffect.multiply(
        cachedPlayer.bestPointsOfRunVermoraEffect,
      );
    },
  },
  energyReactors() {
    return createDecimal(1);
  },
  energy() {
    return createDecimal(1);
  },
  cores: {
    gain({ player }) {
      const { energy } = player;
      const { coresAt } = currencyConfig;

      return energy.greaterThanOrEqualTo(coresAt)
        ? energy.dividedBy(coresAt)
        : createDecimal(0);
    },
    passiveGain({ player }, gain) {
      const multiplier = calculateGeneration([
        [hasUpgradeById(player, "nullith_6"), 100],
        [hasUpgradeById(player, "nullith_5"), 10],
        [hasUpgradeById(player, "nullith_4"), 1],
        [hasUpgradeById(player, "nullith_3"), 0.1],
      ]);

      return gain.multiply(multiplier);
    },
  },
  darkEnergy: {
    gain({ player }) {
      return Decimal.pow(
        2,
        player.points.dividedBy(1e250).max(0).plus(1).log(1e10),
      ).max(1);
    },
  },
  madeNullithResets: {
    gain() {
      return createDecimal(1);
    },
    passiveGain: (_, gain) => {
      return gain.multiply(resetLayersConfig.maxResetsPerSecond);
    },
  },
  nullions: {
    gain: ({ cachedPlayer }) => {
      return cachedPlayer.nullionInputConverted;
    },
    passiveGain: ({ player, cachedPlayer }) => {
      const nullithGain = getCachedCurrencyProp(
        cachedPlayer,
        "madeNullithResets",
        "passiveGain",
      );

      const ofNullithGeneration = calculateGeneration([
        [hasUpgradeById(player, "nullith_10"), 100],
        [hasUpgradeById(player, "nullith_9"), 10],
        [hasUpgradeById(player, "nullith_8"), 1],
        [hasUpgradeById(player, "nullith_7"), 0.1],
      ]).multiply(nullithGain);

      const { madeNullithResets } = player;

      const ofNulliths = calculateGeneration([
        [hasUpgradeById(player, "nullith_14"), 1],
        [hasUpgradeById(player, "nullith_13"), 0.1],
        [hasUpgradeById(player, "nullith_12"), 0.01],
        [hasUpgradeById(player, "nullith_11"), 0.001],
      ]).multiply(madeNullithResets);

      return ofNullithGeneration.plus(ofNulliths);
    },
  },
  dertoints: {
    gain(mergedPlayer) {
      const { player, cachedPlayer } = mergedPlayer;

      const nullionEffect = calculateEffectOnCurrency(
        mergedPlayer,
        "nullions",
        "madeNullithResets",
      );

      return createDecimal(0.01)
        .multiply(
          hasUpgradeById(player, "dertoint_1")
            ? cachedPlayer.firstDertointUpgradeEffect
            : 1,
        )
        .multiply(hasUpgradeById(player, "dertoint_3") ? nullionEffect : 1)
        .multiply(cachedPlayer.levelDertointEffect)
        .multiply(cachedPlayer.runDertointEffect);
    },
  },
  mallirtTotalDertoints: {
    gain: (mergedPlayer) => {
      const { player } = mergedPlayer;

      if (!canPerform(mergedPlayer, "mallirt")) return createDecimal(0);
      if (!everPerformed(player, "mallirt"))
        return getResetLayerConfig("mallirt").goal;

      return player.dertoints;
    },
    passiveGain: ({ player }, gain) => {
      const multiplier = calculateGeneration([
        [hasUpgradeById(player, "level_6"), 100],
        [hasUpgradeById(player, "level_5"), 10],
        [hasUpgradeById(player, "level_4"), 1],
        [hasUpgradeById(player, "level_3"), 0.1],
        [hasUpgradeById(player, "level_2"), 0.01],
      ]);

      return gain.multiply(multiplier);
    },
  },
  cappergy(mergedPlayer) {
    const { player } = mergedPlayer;

    const dertointGain = getCachedCurrencyProp(
      mergedPlayer,
      "dertoints",
      "gain",
    );

    const value = player.dertoints.plus(dertointGain);

    if (value.lessThan(cappergyConfig.startEarningAt)) return createDecimal(0);

    return Decimal.pow(
      3.5,
      value.dividedBy(cappergyConfig.startEarningAt).max(1).log10(),
    );
  },
  nux({ player: { nullions } }) {
    const { requirement } = nuxarConfig;

    if (nullions.lessThan(requirement)) return createDecimal(0);

    return nullions.dividedBy(requirement).pow(0.9);
  },
  score(mergedPlayer) {
    if (!canPerform(mergedPlayer, "level")) return createDecimal(0);

    const { player } = mergedPlayer;
    if (!everPerformed(player, "level")) return createDecimal(1);

    const { dertoints } = player;
    const { goal } = getResetLayerConfig("level");

    return Decimal.pow(2, dertoints.dividedBy(goal).log(100).max(0));
  },
  XP({ player }) {
    return player.score;
  },
  amplivoid: {
    gain({ player: { ampliflux }, cachedPlayer }) {
      return Decimal.pow(
        1.6,
        ampliflux.dividedBy("1e1075").max(1).log(1e10),
      ).multiply(cachedPlayer.amplivaultAmplivoidEffect);
    },
  },
  xagytes(mergedPlayer) {
    if (!canPerform(mergedPlayer, "xagyros")) return createDecimal(0);

    const { player } = mergedPlayer;
    if (!everPerformed(player, "xagyros")) return createDecimal(1);

    const { dertoints } = player;
    const { goal } = getResetLayerConfig("xagyros");

    return Decimal.pow(1.1, dertoints.dividedBy(goal).log10().max(0));
  },
  xagoraDertoints() {
    return formulas.xagora();
  },
  xagoraPoints() {
    return formulas.xagora();
  },
  xagoraNullithResets() {
    return formulas.xagora();
  },
  xagoraNux() {
    return formulas.xagora();
  },
  antiPoints(mergedPlayer) {
    const { player } = mergedPlayer;

    const pointGain = calculateCurrencyGain(mergedPlayer, "points");

    const value = player.points.plus(pointGain);

    return Decimal.pow(5, value.dividedBy("1e18").max(0).plus(1).log10());
  },
  beneflux() {
    return createDecimal(0.1);
  },
  shards: {
    gain: (mergedPlayer) => {
      const { player, cachedPlayer } = mergedPlayer;

      const bestRunEffect = cachedPlayer.infiniteMode.layers.reduce(
        (sum, layer) => sum.plus(layer.bestRunShardEffect),
        createDecimal(0),
      );

      const permanentUpgradeCount = player.infiniteMode.layers.reduce(
        (count, layer) =>
          count + layer.permanentUpgrades.filter(Boolean).length,
        0,
      );
      const permanentUpgradeEffect = Decimal.pow(
        shardsConfig.permanentUpgradeBoost,
        permanentUpgradeCount,
      );

      return bestRunEffect.multiply(permanentUpgradeEffect);
    },
  },
} as const satisfies GainFormulaContainer;

export default currencyGainFormulas;
