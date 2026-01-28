/**
 * config.js
 * Global configuration constants, emission factors, transport metadata, and UI setup helpers
 * Centralized configuration file for the CO₂ Emissions Calculator
 * No calculations or heavy DOM logic - only constants and lightweight setup functions
 */

const CONFIG = {
  /**
   * CO₂ Emission Factors by Transport Mode
   * Values in kilograms of CO₂ per kilometer (kg CO₂/km)
   * These are the authoritative values used for all emission calculations
   */
  emissionFactorsKgCO2PerKm: {
    bicycle: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.936,
  },

  /**
   * Transport Modes Metadata
   * Complete metadata for each transport mode including display info and UI styling
   */
  transportModes: {
    bicycle: {
      label: "Bicicleta",
      icon: "🚲",
      color: "#4CAF50", // Green - eco-friendly
    },
    car: {
      label: "Carro",
      icon: "🚗",
      color: "#FF9800", // Orange - moderate impact
    },
    bus: {
      label: "Ônibus",
      icon: "🚌",
      color: "#2196F3", // Blue - lower impact
    },
    truck: {
      label: "Caminhão",
      icon: "🚚",
      color: "#F44336", // Red - high impact
    },
  },

  /**
   * Carbon Credit Configuration
   * Constants for carbon offset and credit calculations
   */
  carbonCreditConfig: {
    kgCO2PerCredit: 1000,
    minPriceBRL: 50,
    maxPriceBRL: 150,
  },

  /**
   * Conversion Factors
   * Standard conversion values for distance and weight
   */
  conversions: {
    kgToTons: 1000,
    kmToMiles: 0.621371,
  },

  /**
   * Default Application Settings
   * Used when user hasn't explicitly set a preference
   */
  defaults: {
    transportMode: "car",
    useManualDistance: false,
  },

  /**
   * Populates the cities datalist with all available cities from the routes database
   * Retrieves unique, alphabetically sorted city names and creates option elements
   * @returns {void}
   */
  populateCitiesDataList: function () {
    try {
      // Get the datalist element
      const datalist = document.getElementById("cities-list");
      if (!datalist) {
        console.error("Datalist element with ID 'cities-list' not found");
        return;
      }

      // Clear existing options
      datalist.innerHTML = "";

      // Check if RoutesData is available
      if (typeof RoutesData === "undefined" || !RoutesData.getAllCities) {
        console.error("RoutesData module not loaded or getAllCities method unavailable");
        return;
      }

      // Get all unique, sorted cities
      const cities = RoutesData.getAllCities();

      // Create and append option elements
      cities.forEach((city) => {
        const option = document.createElement("option");
        option.value = city;
        datalist.appendChild(option);
      });

      console.log(`✅ Populated datalist with ${cities.length} cities`);
    } catch (error) {
      console.error("Error populating cities datalist:", error);
    }
  },

  /**
   * Sets up automatic distance field filling based on origin and destination selection
   * Attaches change listeners to origin and destination inputs
   * When both are filled and manual mode is not enabled, looks up distance from routes database
   * Updates UI feedback and distance input state accordingly
   * @returns {void}
   */
  setupAutoDistanceFill: function () {
    try {
      // Get DOM elements
      const originInput = document.getElementById("origin");
      const destinationInput = document.getElementById("destination");
      const distanceInput = document.getElementById("distance");
      const manualDistanceCheckbox = document.getElementById("manual-distance");

      // Validate elements exist
      if (!originInput || !destinationInput || !distanceInput) {
        console.error("Required form elements not found for auto distance fill setup");
        return;
      }

      // Check if RoutesData is available
      if (typeof RoutesData === "undefined" || !RoutesData.findDistance) {
        console.error("RoutesData module not loaded or findDistance method unavailable");
        return;
      }

      /**
       * Helper function to perform distance lookup and update UI
       */
      const performDistanceLookup = () => {
        // Skip if manual distance mode is enabled
        if (manualDistanceCheckbox && manualDistanceCheckbox.checked) {
          return;
        }

        const origin = originInput.value.trim();
        const destination = destinationInput.value.trim();

        // Only proceed if both fields are filled
        if (!origin || !destination) {
          distanceInput.value = "";
          distanceInput.classList.remove("form__input--success");
          distanceInput.classList.remove("form__input--error");
          return;
        }

        // Look up distance in routes database
        const distance = RoutesData.findDistance(origin, destination);

        if (distance !== null && distance > 0) {
          // Success: route found
          distanceInput.value = distance;
          distanceInput.readOnly = true;
          distanceInput.classList.remove("form__input--error");
          distanceInput.classList.add("form__input--success");

          // Update helper text
          const helpText = distanceInput.nextElementSibling;
          if (helpText && helpText.classList.contains("form__help")) {
            helpText.textContent = `✅ Distância encontrada: ${distance} km`;
            helpText.style.color = "var(--color-success)";
          }
        } else {
          // Failure: route not found
          distanceInput.value = "";
          distanceInput.readOnly = false;
          distanceInput.classList.remove("form__input--success");
          distanceInput.classList.add("form__input--error");

          // Update helper text
          const helpText = distanceInput.nextElementSibling;
          if (helpText && helpText.classList.contains("form__help")) {
            helpText.textContent = "⚠️ Rota não encontrada. Insira a distância manualmente (km)";
            helpText.style.color = "var(--color-warning)";
          }
        }
      };

      // Attach change listeners to origin and destination
      originInput.addEventListener("change", performDistanceLookup);
      destinationInput.addEventListener("change", performDistanceLookup);

      // Also trigger on blur for better UX
      originInput.addEventListener("blur", performDistanceLookup);
      destinationInput.addEventListener("blur", performDistanceLookup);

      console.log("✅ Auto distance fill setup completed");
    } catch (error) {
      console.error("Error setting up auto distance fill:", error);
    }
  },
};

/**
 * BACKWARD COMPATIBILITY ALIASES
 * These aliases maintain compatibility with existing code that uses the old Config object
 * New code should reference CONFIG directly
 */
const Config = {
  emissionFactors: CONFIG.emissionFactorsKgCO2PerKm,
  transportLabels: Object.fromEntries(
    Object.entries(CONFIG.transportModes).map(([key, val]) => [key, val.label])
  ),
  transportIcons: Object.fromEntries(
    Object.entries(CONFIG.transportModes).map(([key, val]) => [key, val.icon])
  ),
  conversions: CONFIG.conversions,
  defaults: CONFIG.defaults,
};
