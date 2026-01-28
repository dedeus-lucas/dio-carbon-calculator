/**
 * calculator.js
 * Pure calculation logic for CO2 emissions
 * No DOM manipulation or direct HTML element access
 */

const Calculator = {
  /**
   * Calculates total CO2 emissions for a journey
   * @param {number} distanceKm - Distance in kilometers
   * @param {string} transportMode - Transport mode (bicycle, car, bus, truck)
   * @returns {number} Total CO2 emissions in kg
   * @throws {Error} If invalid transport mode or invalid distance
   */
  calculateEmissions: function (distanceKm, transportMode) {
    // Validate inputs
    if (typeof distanceKm !== "number" || distanceKm < 0) {
      throw new Error("Distance must be a non-negative number");
    }

    if (!CONFIG.emissionFactorsKgCO2PerKm.hasOwnProperty(transportMode)) {
      throw new Error(`Invalid transport mode: ${transportMode}`);
    }

    // Get emission factor for the transport mode
    const emissionFactor = CONFIG.emissionFactorsKgCO2PerKm[transportMode];

    // Calculate total emissions
    const totalEmissions = distanceKm * emissionFactor;

    // Return rounded to 2 decimal places
    return Math.round(totalEmissions * 100) / 100;
  },

  /**
   * Converts kilograms to metric tons
   * @param {number} kg - Weight in kilograms
   * @returns {number} Weight in metric tons
   */
  kgToTons: function (kg) {
    if (typeof kg !== "number" || kg < 0) {
      throw new Error("Weight must be a non-negative number");
    }
    return Math.round((kg / CONFIG.conversions.kgToTons) * 10000) / 10000;
  },

  /**
   * Converts kilometers to miles
   * @param {number} km - Distance in kilometers
   * @returns {number} Distance in miles
   */
  kmToMiles: function (km) {
    if (typeof km !== "number" || km < 0) {
      throw new Error("Distance must be a non-negative number");
    }
    return Math.round(km * CONFIG.conversions.kmToMiles * 100) / 100;
  },

  /**
   * Compares emissions across multiple transport modes
   * @param {number} distanceKm - Distance in kilometers
   * @returns {Object} Comparison object with emissions for each mode
   */
  compareTransportModes: function (distanceKm) {
    const comparison = {};

    Object.keys(CONFIG.emissionFactorsKgCO2PerKm).forEach((mode) => {
      comparison[mode] = this.calculateEmissions(distanceKm, mode);
    });

    return comparison;
  },

  /**
   * Calculates equivalent carbon offset
   * Common equivalents:
   * - 1 tree absorbs ~20 kg CO2 per year
   * - 1 hectare of forest absorbs ~10 tons CO2 per year
   * @param {number} emissionsKg - Emissions in kilograms
   * @returns {Object} Offset data with tree equivalent
   */
  calculateCarbonOffset: function (emissionsKg) {
    const treesNeeded = Math.ceil(emissionsKg / 20);
    const tonsOfCO2 = this.kgToTons(emissionsKg);

    return {
      emissionsKg: emissionsKg,
      emissionsTons: tonsOfCO2,
      treesEquivalent: treesNeeded,
    };
  },
};
